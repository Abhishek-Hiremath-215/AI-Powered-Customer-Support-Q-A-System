# app/routers/admin/chats.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db import get_db
from app.auth import require_admin
from app.models import Message
from app.schemas import MessageOut

router = APIRouter(prefix="/admin/sessions", tags=["admin"])

@router.get("/{session_id}/messages", response_model=list[MessageOut])
def session_messages(session_id: int, _: str = Depends(require_admin), db: Session = Depends(get_db)):
    msgs = db.query(Message).filter(Message.session_id == session_id).order_by(Message.created_at.asc()).all()
    return [MessageOut.model_validate(m) for m in msgs]
