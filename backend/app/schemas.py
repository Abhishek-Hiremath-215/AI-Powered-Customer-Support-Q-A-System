# app/schemas.py
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import List

# --- NEW: A simple schema to represent a message in the chat history ---
class ChatMessage(BaseModel):
    role: str
    content: str

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    created_at: datetime
    class Config:
        from_attributes = True

class SessionCreate(BaseModel):
    name: str
    email: EmailStr

class SessionOut(BaseModel):
    session_token: str
    user: UserOut

# --- UPDATED: MessageIn now includes chat_history ---
class MessageIn(BaseModel):
    session_token: str
    content: str
    chat_history: List[ChatMessage] = []

class MessageOut(BaseModel):
    id: int
    role: str
    content: str
    created_at: datetime
    class Config:
        from_attributes = True

class AdminLoginOut(BaseModel):
    access_token: str
    token_type: str = "bearer"

class FAQIn(BaseModel):
    question: str
    answer: str

class FAQOut(BaseModel):
    id: int
    question: str
    answer: str
    created_at: datetime
    updated_at: datetime
    class Config:
        from_attributes = True

class URLIn(BaseModel):
    url: str

class Source(BaseModel):
    source: str = Field(description="The origin of the document, e.g., file name or URL.")
    content: str = Field(description="The specific text chunk from the source that was used.")
    page_number: int | None = Field(None, description="Page number if the source is a PDF.")
    class Config:
        from_attributes = True

class RAGResponse(BaseModel):
    answer: str = Field(description="The final, synthesized answer from the language model.")
    sources: List[Source] = Field(description="A list of source documents that justify the answer.")

class DataSourceBase(BaseModel):
    type: str
    source: str

class DataSourceOut(DataSourceBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class PromptEnhanceIn(BaseModel):
    keywords: str

class PromptEnhanceOut(BaseModel):
    enhanced_prompt: str