# app/config.py
from pydantic_settings import BaseSettings
import os

class Settings(BaseSettings):
    APP_NAME: str = "SmartSupport AI"
    FRONTEND_ORIGIN: str = "http://localhost:5173"

    # Database
    DB_URL: str

    # Auth
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_HOURS: int = 8
    JWT_ALGO: str = "HS256"

    # Uploads
    UPLOAD_DIR: str = "./uploads"

    # Qdrant
    QDRANT_URL: str = "http://localhost:6333"
    QDRANT_API_KEY: str | None = None
    QDRANT_COLLECTION: str = "kb_documents"
    QDRANT_EMBEDDING_DIM: int = 768

    # Ollama
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "llama3.1:8b-instruct-q4_K_M"
    OLLAMA_EMBED_MODEL: str = "nomic-embed-text"

    class Config:
        env_file = ".env"

settings = Settings()

# Ensure uploads folder exists
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)