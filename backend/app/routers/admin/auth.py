# app/routers/admin/auth.py
from fastapi import APIRouter, Depends, HTTPException, Form
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Admin
from app.auth import verify_password, create_access_token
from app.schemas import AdminLoginOut

router = APIRouter(prefix="/admin", tags=["admin"])

@router.post("/login", response_model=AdminLoginOut)
def admin_login(
    username: str = Form(...),  # email
    password: str = Form(...),
    db: Session = Depends(get_db),
):
    email = username.lower()
    admin = db.query(Admin).filter(Admin.email == email).first()
    if not admin or not verify_password(password, admin.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(str(admin.id))
    return {"access_token": token, "token_type": "bearer"}
