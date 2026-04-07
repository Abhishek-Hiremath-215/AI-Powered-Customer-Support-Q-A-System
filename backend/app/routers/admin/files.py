# app/routers/admin/files.py
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
import os
from uuid import uuid4
from typing import List
from langchain.schema import Document

from app.db import get_db
from app.auth import require_admin
from app.config import settings
from app.utils import file_loader, text_chunker
from app.services.rag_service import ingest_texts
from app import models, schemas

router = APIRouter(prefix="/admin/files", tags=["admin"])

@router.post("")
def upload_file(f: UploadFile = File(...), admin: models.Admin = Depends(require_admin), db: Session = Depends(get_db)):
    # Validate file type
    ext = os.path.splitext(f.filename)[1].lower()
    if ext not in [".pdf", ".txt", ".md"]:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {ext}. Supported: .pdf, .txt, .md")
    
    # Save uploaded file
    fname = f"{uuid4().hex}{ext}"
    dest = os.path.join(settings.UPLOAD_DIR, fname)
    
    try:
        with open(dest, "wb") as out:
            out.write(f.file.read())
        print(f"📁 File saved: {f.filename} -> {fname}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

    try:
        docs = file_loader.load(dest)
        if not docs:
            raise ValueError("No text content found in uploaded file")

        # --- THIS BLOCK IS NOW FIXED ---
        # It now correctly handles both Document objects and plain strings.
        chunks = []
        for doc in docs:
            content = ""
            page_number = None

            if isinstance(doc, Document):
                # Handle LangChain Document objects (likely from PDFs)
                content = doc.page_content
                page_number = doc.metadata.get('page') if doc.metadata else None
            elif isinstance(doc, str):
                # Handle plain strings (likely from .txt files)
                content = doc
            
            if content and content.strip():
                doc_chunks = text_chunker.chunk(content, 1000, 150)
                for chunk in doc_chunks:
                    # Store each chunk with its corresponding page number
                    chunks.append((chunk, page_number))
        
        if not chunks:
            raise ValueError("No text chunks generated from file")

        # Create metadata and ingest into vector DB
        texts_to_ingest = [c[0] for c in chunks]
        metas = [{"source_type": "file", "source": f.filename, "page_number": c[1]} for c in chunks]
        ingest_texts(texts_to_ingest, metas)

        # Save a record to the DataSource table
        db_source = models.DataSource(type="file", source=f.filename)
        db.add(db_source)
        db.commit()
        print(f"💾 File record '{f.filename}' saved to database")

    except Exception as e:
        # Clean up saved file if any part of processing fails
        if os.path.exists(dest):
            os.remove(dest)
        raise HTTPException(status_code=500, detail=f"Failed to process and ingest file: {str(e)}")

    return {
        "status": "ok", 
        "filename": f.filename,
        "chunks_processed": len(chunks)
    }

@router.get("", response_model=List[schemas.DataSourceOut])
def list_files(admin: models.Admin = Depends(require_admin), db: Session = Depends(get_db)):
    """
    Lists all the files that have been uploaded and ingested.
    """
    files = db.query(models.DataSource).filter(models.DataSource.type == "file").order_by(models.DataSource.created_at.desc()).all()
    return files