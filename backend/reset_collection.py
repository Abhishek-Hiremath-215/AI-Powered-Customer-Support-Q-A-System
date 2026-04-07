# reset_collection.py
from qdrant_client import QdrantClient
from app.config import settings

# This script will delete your existing Qdrant collection
# so it can be recreated with the correct vector dimensions.


def reset_qdrant_collection():
    print("Connecting to Qdrant...")
    client = QdrantClient(url=settings.QDRANT_URL)
    collection_name = settings.QDRANT_COLLECTION

    print(f"Attempting to delete collection: '{collection_name}'")
    
    try:
        delete_result = client.delete_collection(collection_name=collection_name)
        if delete_result:
            print(f"✅ Collection '{collection_name}' deleted successfully.")
        else:
            print(f"⚠️ Collection '{collection_name}' might not have existed or could not be deleted.")
    except Exception as e:
        print(f"An error occurred: {e}")
        print(f"This might be okay if the collection didn't exist in the first place.")

if __name__ == "__main__":
    reset_qdrant_collection()