from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.db import Base, engine
from app.services.qdrant_client import ensure_collection
from app.utils.embeddings import embedding_dim

from app.routers.public import sessions as public_sessions
from app.routers.public import messages as public_messages
from app.routers.admin import auth as admin_auth
from app.routers.admin import users as admin_users
from app.routers.admin import chats as admin_chats
from app.routers.admin import faq as admin_faq
from app.routers.admin import files as admin_files
from app.routers.admin import urls as admin_urls


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan event handler for startup and shutdown tasks.
    """
    # Startup
    print("🚀 Starting application...")
    
    # Ensure database tables exist
    Base.metadata.create_all(bind=engine)
    print("✓ Database tables ready")
    
    # Ensure Qdrant collection exists
    try:
        print(f"Initializing Qdrant collection '{settings.QDRANT_COLLECTION}'...")
        ensure_collection(
            vector_size=embedding_dim(),
            distance="COSINE"
        )
        print(f"✓ Qdrant collection '{settings.QDRANT_COLLECTION}' ready")
    except Exception as e:
        print(f"✗ Error initializing Qdrant collection: {e}")
        raise
    
    print("✓ Application startup complete\n")
    
    yield
    
    # Shutdown
    print("\n🛑 Shutting down application...")


app = FastAPI(title=settings.APP_NAME, lifespan=lifespan)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(public_sessions.router)
app.include_router(public_messages.router)
app.include_router(admin_auth.router)
app.include_router(admin_users.router)
app.include_router(admin_chats.router)
app.include_router(admin_faq.router)
app.include_router(admin_files.router)
app.include_router(admin_urls.router)
