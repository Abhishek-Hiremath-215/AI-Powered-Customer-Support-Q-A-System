# app/routers/admin/urls.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db import get_db
from app.auth import require_admin
from app.utils import url_loader, text_chunker
from app.services.rag_service import ingest_texts
from app import models, schemas

router = APIRouter(prefix="/admin/urls", tags=["admin"])

@router.post("")
def add_url(payload: schemas.URLIn, admin: models.Admin = Depends(require_admin), db: Session = Depends(get_db)):
    try:
        # Load content from URL. This returns a list of strings.
        docs = url_loader.load(payload.url)
        if not docs:
            raise ValueError("No text content found at URL")

        # Chunk the extracted text
        chunks = []
        # --- THIS LOOP IS NOW FIXED ---
        # We iterate directly over `doc` as a string, not `doc.page_content`.
        for doc in docs:
            if doc.strip():
                chunks.extend(text_chunker.chunk(doc, 1000, 150))
        
        if not chunks:
            raise ValueError("No text chunks generated from URL")

        # Create metadata and ingest into vector DB
        metas = [{"source_type": "url", "source": payload.url} for _ in chunks]
        ingest_texts(chunks, metas)

        # Save a record to the new DataSource table
        db_source = models.DataSource(type="url", source=payload.url)
        db.add(db_source)
        db.commit()
        print(f"💾 URL record '{payload.url}' saved to database")

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process and ingest URL: {str(e)}")

    return {
        "status": "ok",
        "url": payload.url,
        "chunks_processed": len(chunks)
    }

@router.get("", response_model=List[schemas.DataSourceOut])
def list_urls(admin: models.Admin = Depends(require_admin), db: Session = Depends(get_db)):
    """
    Lists all the URLs that have been ingested.
    """
    urls = db.query(models.DataSource).filter(models.DataSource.type == "url").order_by(models.DataSource.created_at.desc()).all()
    return urls