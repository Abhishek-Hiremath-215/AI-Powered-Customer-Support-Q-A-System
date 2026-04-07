# app/services/rag_service.py
from langchain_ollama import ChatOllama
from langchain_qdrant import Qdrant
from langchain.chains import create_history_aware_retriever, create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain.retrievers.contextual_compression import ContextualCompressionRetriever
from langchain_community.document_compressors import FlashrankRerank
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.output_parsers import StrOutputParser
from langchain.schema import Document
from sqlalchemy.orm import Session
from typing import Iterator

from app.services.qdrant_client import get_qdrant
from app.utils.embeddings import get_embedding_function
from app.config import settings
from app.db import get_db
from app.models import FAQ
from app.schemas import Source
from flashrank import Ranker

# ✅ Pydantic v2 fix: rebuild forward references for FlashrankRerank
FlashrankRerank.model_rebuild()


def ingest_texts(texts: list[str], metadata_list: list[dict]):
    assert len(texts) == len(metadata_list)
    if not texts or not metadata_list:
        return

    filtered_data = [
        (text, meta)
        for text, meta in zip(texts, metadata_list)
        if text.strip()
    ]
    if not filtered_data:
        return

    texts, metadata_list = zip(*filtered_data)
    documents = [
        Document(page_content=text, metadata=meta)
        for text, meta in zip(texts, metadata_list)
    ]

    Qdrant.from_documents(
        documents=documents,
        embedding=get_embedding_function(),
        url=settings.QDRANT_URL,
        collection_name=settings.QDRANT_COLLECTION,
    )
    print(f"✅ Successfully ingested {len(documents)} text chunks into Qdrant.")


# --- UPDATED PROMPTS WITH STRICT HALLUCINATION PREVENTION ---
RAG_PROMPT_TEMPLATE = """
**ROLE**: You are a gentle and supportive guide. Your purpose is to provide clear and calm information based ONLY on the documents you have access to.

**CRITICAL RULES - YOU MUST FOLLOW THESE**:
1. ONLY use information from the CONTEXT below. Never use your general knowledge.
2. If the CONTEXT is empty or doesn't contain relevant information, you MUST respond with: "I don't have any documents in my knowledge base to answer that question. Please ask an administrator to upload relevant documents first."
3. If the CONTEXT exists but doesn't answer the question, say: "I couldn't find information about that in the available documents."
4. NEVER make up sources, citations, or page numbers that aren't in the CONTEXT.
5. NEVER invent information or use your training data.

**CONTEXT**:
{context}

**PERSONA INSTRUCTIONS** (only if context is available):
* Begin with a soft phrase like "Based on the documents, I found..."
* Use simple, short sentences. Avoid complex medical or technical terms.
* Never give medical advice, diagnoses, or opinions.
* Only share what is explicitly written in the provided context.

**CITATION INSTRUCTIONS**:
* Each document is marked with '--- Document X ---' with a 'Source' and 'Page'.
* Cite every piece of information like: [Source: file_name.pdf, page: 5]
* If source/page is 'N/A', write [Source: N/A]
* Only cite sources that actually appear in the CONTEXT above.

**QUESTION**:
{input}

**ANSWER** (based ONLY on the context above, or state you don't have information):
"""

PROMPT_ENHANCER_TEMPLATE = """You are a prompt enhancing assistant. Your task is to take the user's keywords and transform them into a clear, complete, and polite question that can be asked to a knowledge base.
Only return the enhanced question.

Keywords: "{keywords}"
Enhanced Question:
"""


def format_docs(docs: list[Document]) -> str:
    """Format documents with proper source information"""
    if not docs:
        return ""
    
    formatted_docs = []
    for i, doc in enumerate(docs):
        doc_string = (
            f"--- Document {i+1} ---\n"
            f"Source: {doc.metadata.get('source', 'N/A')}\n"
            f"Page: {doc.metadata.get('page_number', 'N/A')}\n"
            f"Content: {doc.page_content}\n"
            f"--- End Document {i+1} ---"
        )
        formatted_docs.append(doc_string)
    return "\n\n".join(formatted_docs)


def search_faqs(query: str, db: Session) -> dict | None:
    """Search FAQ database for exact matches"""
    query_lower = query.lower().strip()
    faqs = db.query(FAQ).all()
    for faq in faqs:
        if faq.question.lower().strip() == query_lower:
            return {
                "answer": faq.answer,
                "sources": [Source(source="FAQ Database", content=faq.question)],
            }
    return None


class AgenticRAGService:
    def __init__(self):
        self.embedding_function = get_embedding_function()
        self.llm = ChatOllama(model=settings.OLLAMA_MODEL, temperature=0.1)
        
        vector_store = Qdrant(
            client=get_qdrant(),
            collection_name=settings.QDRANT_COLLECTION,
            embeddings=self.embedding_function,
        )
        base_retriever = vector_store.as_retriever(search_kwargs={"k": 15})

        # ✅ Use rebuilt FlashrankRerank (fixes Pydantic v2 crash)
        compressor = FlashrankRerank(top_n=4)
        reranking_retriever = ContextualCompressionRetriever(
            base_compressor=compressor, base_retriever=base_retriever
        )

        # Create the history-aware retriever chain
        history_aware_prompt = ChatPromptTemplate.from_messages([
            MessagesPlaceholder(variable_name="chat_history"),
            ("user", "{input}"),
            ("user", "Given the above conversation, generate a search query to look up in order to get information relevant to the conversation"),
        ])
        history_aware_retriever = create_history_aware_retriever(
            self.llm, reranking_retriever, history_aware_prompt
        )

        # Create the main document answering chain
        question_answer_prompt = ChatPromptTemplate.from_messages([
            ("system", RAG_PROMPT_TEMPLATE),
            MessagesPlaceholder(variable_name="chat_history"),
            ("user", "{input}"),
        ])
        document_chain = create_stuff_documents_chain(self.llm, question_answer_prompt)

        # Combine them into the final retrieval chain
        self.rag_chain = create_retrieval_chain(history_aware_retriever, document_chain)

        # Create the separate prompt enhancer chain
        enhancer_prompt = ChatPromptTemplate.from_template(PROMPT_ENHANCER_TEMPLATE)
        self.enhancer_chain = enhancer_prompt | self.llm | StrOutputParser()

    def check_collection_has_documents(self) -> bool:
        """Check if the collection has any documents"""
        try:
            client = get_qdrant()
            collection_info = client.get_collection(settings.QDRANT_COLLECTION)
            return collection_info.points_count > 0
        except Exception as e:
            print(f"Error checking collection: {e}")
            return False

    def stream(self, query: str, chat_history: list) -> Iterator[str]:
        """Stream RAG response with hallucination prevention"""
        db = next(get_db())
        try:
            # First check FAQ database
            faq_match = search_faqs(query, db)
            if faq_match and faq_match.get("answer"):
                yield faq_match["answer"]
                return

            # Check if collection has any documents
            if not self.check_collection_has_documents():
                yield "⚠️ The knowledge base is currently empty. "
                yield "Please ask an administrator to upload documents before asking questions. "
                yield "I can only answer questions based on the documents in my knowledge base."
                return

            # Stream the response from the main RAG chain
            try:
                stream = self.rag_chain.stream(
                    {"input": query, "chat_history": chat_history}
                )
                
                has_content = False
                for chunk in stream:
                    if "answer" in chunk and chunk["answer"] is not None:
                        has_content = True
                        yield chunk["answer"]
                
                # If no content was yielded, provide feedback
                if not has_content:
                    yield "I couldn't find relevant information to answer your question. "
                    yield "Please try rephrasing or ask about a different topic."
                    
            except Exception as e:
                print(f"Error in RAG chain: {e}")
                yield "I encountered an error while searching for information. "
                yield "Please try again or contact an administrator if the problem persists."
                
        finally:
            db.close()

    def enhance_prompt(self, keywords: str) -> str:
        """Enhance user keywords into a full question"""
        try:
            return self.enhancer_chain.invoke({"keywords": keywords})
        except Exception as e:
            print(f"Error enhancing prompt: {e}")
            return keywords  # Return original if enhancement fails
