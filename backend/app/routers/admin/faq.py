# app/routers/admin/faq.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List
from app.db import get_db
from app.auth import require_admin
from app.models import FAQ
from app.schemas import FAQIn, FAQOut

router = APIRouter(prefix="/admin/faq", tags=["admin"])

# ✅ NEW: GET endpoint to retrieve all FAQs
@router.get("", response_model=List[FAQOut])
def get_all_faqs(_: str = Depends(require_admin), db: Session = Depends(get_db)):
    """Get all FAQ/Q&A pairs"""
    faqs = db.query(FAQ).order_by(FAQ.created_at.desc()).all()
    return [FAQOut.model_validate(faq) for faq in faqs]

@router.post("", response_model=FAQOut)
def create_faq(payload: FAQIn, _: str = Depends(require_admin), db: Session = Depends(get_db)):
    faq = FAQ(question=payload.question, answer=payload.answer)
    db.add(faq); db.commit(); db.refresh(faq)
    return FAQOut.model_validate(faq)

@router.put("/{faq_id}", response_model=FAQOut)
def update_faq(faq_id: int, payload: FAQIn, _: str = Depends(require_admin), db: Session = Depends(get_db)):
    faq = db.get(FAQ, faq_id)
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    faq.question = payload.question
    faq.answer = payload.answer
    faq.updated_at = datetime.utcnow()
    db.commit(); db.refresh(faq)
    return FAQOut.model_validate(faq)

@router.delete("/{faq_id}")
def delete_faq(faq_id: int, _: str = Depends(require_admin), db: Session = Depends(get_db)):
    faq = db.get(FAQ, faq_id)
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    db.delete(faq); db.commit()
    return {"status": "ok"}
