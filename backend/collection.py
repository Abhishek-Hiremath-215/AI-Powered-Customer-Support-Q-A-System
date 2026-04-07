import os
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams

# Load from environment variables
QDRANT_URL = os.getenv("QDRANT_URL", "http://localhost:6333")
QDRANT_COLLECTION = os.getenv("QDRANT_COLLECTION", "kb_documents")
QDRANT_EMBEDDING_DIM = int(os.getenv("QDRANT_EMBEDDING_DIM", 768))

# Connect to Qdrant
client = QdrantClient(url=QDRANT_URL)

# Create or recreate collection with correct vector size
client.recreate_collection(
    collection_name=QDRANT_COLLECTION,
    vectors_config=VectorParams(size=QDRANT_EMBEDDING_DIM, distance=Distance.COSINE)
)

print(f"✅ Collection '{QDRANT_COLLECTION}' created with dimension {QDRANT_EMBEDDING_DIM}")
