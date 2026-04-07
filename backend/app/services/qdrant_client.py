# app/services/qdrant_client.py
from qdrant_client import QdrantClient, models as qmodels
from app.config import settings


_client = None


def get_qdrant():
    """
    Returns a singleton instance of the QdrantClient.
    """
    global _client
    if _client is None:
        _client = QdrantClient(url=settings.QDRANT_URL)
    return _client


def ensure_collection(vector_size: int, distance: str = "COSINE"):
    """
    Ensures the Qdrant collection exists and is configured correctly.
    **UPDATED**: Now also creates a payload index on the 'text' field to enable
    efficient keyword filtering for hybrid search.
    """
    client = get_qdrant()
    distance = distance.upper()

    collection_exists = client.collection_exists(settings.QDRANT_COLLECTION)

    if not collection_exists:
        print(f"Collection '{settings.QDRANT_COLLECTION}' not found. Creating new collection...")
        client.create_collection(
            collection_name=settings.QDRANT_COLLECTION,
            vectors_config=qmodels.VectorParams(
                size=vector_size,
                distance=qmodels.Distance[distance],
            ),
        )
        print("Collection created. Now creating payload index for 'text' field...")
        # Create an index on the 'text' payload field for efficient keyword search.
        # This is crucial for the performance of our advanced retriever.
        client.create_payload_index(
            collection_name=settings.QDRANT_COLLECTION,
            field_name="text",
            field_schema=qmodels.TextIndexParams(
                type="text",
                tokenizer=qmodels.TokenizerType.WORD,
                min_token_len=2,    # FIXED: Changed from min_gram
                max_token_len=20,   # FIXED: Changed from max_gram
                lowercase=True,
            )
        )
        print("Payload index created successfully.")
    
    return client
