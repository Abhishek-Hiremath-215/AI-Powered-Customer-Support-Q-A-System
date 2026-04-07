# app/utils/embeddings.py
# --- NEW: Import from the new langchain-ollama package ---
from langchain_ollama import OllamaEmbeddings
from app.config import settings

def get_embedding_function():
    """
    Initializes and returns the LangChain OllamaEmbeddings object.
    """
    return OllamaEmbeddings(
        model=settings.OLLAMA_EMBED_MODEL,
        base_url=settings.OLLAMA_BASE_URL
    )

def embedding_dim() -> int:
    """
    Returns the pre-defined dimension of the embedding model from your settings.
    """
    return settings.QDRANT_EMBEDDING_DIM