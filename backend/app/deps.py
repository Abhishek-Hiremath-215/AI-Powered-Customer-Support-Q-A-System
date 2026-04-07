from fastapi import HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.models import Session as ChatSession

# ✅ Plain helper (no Depends here)
def get_active_session(session_token: str, db: Session) -> ChatSession:
    s = (
        db.query(ChatSession)
        .filter(
            ChatSession.session_token == session_token,
            ChatSession.is_active == True,
        )
        .first()
    )
    if not s or s.expires_at < datetime.utcnow():
        raise HTTPException(status_code=401, detail="Session expired")
    return s
