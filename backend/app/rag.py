# app/rag.py
from app.services.rag_service import AgenticRAGService
from app.schemas import RAGResponse

# --- SINGLETON PATTERN ---
# We initialize the RAG service once and reuse it across requests.
# This is crucial for performance as it avoids reloading models on every call.
_rag_service_instance = None

def get_rag_service():
    """
    Returns the singleton instance of the AgenticRAGService.
    """
    global _rag_service_instance
    if _rag_service_instance is None:
        print("🚀 Initializing AgenticRAGService...")
        _rag_service_instance = AgenticRAGService()
        print("✅ AgenticRAGService initialized.")
    return _rag_service_instance

def get_agentic_response(query: str) -> RAGResponse:
    """
    The main entry point for getting a response from the RAG agent.
    It takes a user query, invokes the RAG service, and returns a
    structured response with the answer and its sources.

    Args:
        query (str): The user's question.

    Returns:
        RAGResponse: A Pydantic model containing the answer and sources.
    """
    rag_service = get_rag_service()
    result = rag_service.invoke(query)
    
    # Ensure the output conforms to our RAGResponse schema
    return RAGResponse(**result)