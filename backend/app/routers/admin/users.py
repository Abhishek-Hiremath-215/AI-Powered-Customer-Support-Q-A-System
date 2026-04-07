# app/routers/admin/users.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db import get_db
from app.auth import require_admin
from app.models import User, Session as ChatSession
from app.schemas import UserOut

router = APIRouter(prefix="/admin/users", tags=["admin"])

@router.get("", response_model=list[UserOut])
def list_users(_: str = Depends(require_admin), db: Session = Depends(get_db)):
    users = db.query(User).order_by(User.created_at.desc()).all()
    return [UserOut.model_validate(u) for u in users]

@router.get("/{user_id}/sessions")
def user_sessions(user_id: int, _: str = Depends(require_admin), db: Session = Depends(get_db)):
    sessions = db.query(ChatSession).filter(ChatSession.user_id == user_id).order_by(ChatSession.created_at.desc()).all()
    return [
        {
            "id": s.id,
            "session_token": s.session_token,
            "is_active": s.is_active,
            "created_at": s.created_at.isoformat(),
            "expires_at": s.expires_at.isoformat(),
        }
        for s in sessions
    ]
