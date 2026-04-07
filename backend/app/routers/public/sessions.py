# app/routers/public/sessions.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import uuid4
from datetime import datetime, timedelta
from app.db import get_db
from app.models import User, Session as ChatSession
from app.schemas import SessionCreate, SessionOut, UserOut

router = APIRouter(prefix="/sessions", tags=["public"])

@router.post("", response_model=SessionOut)
def create_session(payload: SessionCreate, db: Session = Depends(get_db)):
    name = payload.name.strip()
    email = payload.email.lower()
    if not name:
        raise HTTPException(status_code=400, detail="Name required")

    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(name=name, email=email)
        db.add(user)
        db.commit()
        db.refresh(user)

    token = uuid4().hex
    session = ChatSession(
        user_id=user.id,
        session_token=token,
        is_active=True,
        created_at=datetime.utcnow(),
        expires_at=datetime.utcnow() + timedelta(days=7),
    )
    db.add(session)
    db.commit()

    return {"session_token": token, "user": UserOut.model_validate(user)}
