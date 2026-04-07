from fastapi import APIRouter, Depends, Body, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from app.db import get_db, SessionLocal as DBSessionLocal
from app.deps import get_active_session
from app.models import Message, Session as ChatSession
# --- UPDATED: Import the new ChatMessage schema ---
from app.schemas import MessageIn, PromptEnhanceIn, PromptEnhanceOut, ChatMessage
from app import rag
import asyncio
import threading
from queue import Queue

router = APIRouter(prefix="/messages", tags=["public"])

@router.post("")
async def send_message(
    payload: MessageIn = Body(...),
    db: Session = Depends(get_db),
):
    session: ChatSession = get_active_session(payload.session_token, db)
    session_id_for_thread = session.id

    m_user = Message(session_id=session_id_for_thread, role="user", content=payload.content)
    db.add(m_user)
    db.commit()

    async def stream_generator():
        response_queue = Queue()
        
        def run_rag_stream():
            full_response = ""
            try:
                # --- FIX: Pass the chat_history to the stream method ---
                history_for_rag = [msg.model_dump() for msg in payload.chat_history]
                for chunk in rag.get_rag_service().stream(payload.content, history_for_rag):
                    response_queue.put(chunk)
                    full_response += chunk
            finally:
                if full_response:
                    with DBSessionLocal() as db_session_for_thread:
                        m_bot = Message(session_id=session_id_for_thread, role="assistant", content=full_response)
                        db_session_for_thread.add(m_bot)
                        db_session_for_thread.commit()
                        print("✅ AI response saved to database.")
                
                response_queue.put(None)
        
        thread = threading.Thread(target=run_rag_stream)
        thread.start()

        while True:
            chunk = await asyncio.to_thread(response_queue.get)
            if chunk is None:
                break
            yield chunk
            await asyncio.sleep(0.01)

    return StreamingResponse(stream_generator(), media_type="text/event-stream")

@router.get("/{session_token}", response_model=list[ChatMessage])
def get_session_messages(
    session_token: str,
    db: Session = Depends(get_db),
):
    session: ChatSession = get_active_session(session_token, db)
    messages = db.query(Message).filter(Message.session_id == session.id).order_by(Message.created_at.asc()).all()
    return [ChatMessage(role=m.role, content=m.content) for m in messages]


@router.post("/enhance-prompt", response_model=PromptEnhanceOut)
def enhance_prompt_endpoint(
    payload: PromptEnhanceIn,
):
    if not payload.keywords or not payload.keywords.strip():
        raise HTTPException(status_code=400, detail="Keywords cannot be empty")
        
    enhanced_text = rag.get_rag_service().enhance_prompt(payload.keywords)
    return PromptEnhanceOut(enhanced_prompt=enhanced_text)