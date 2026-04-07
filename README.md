# SmartSupport AI: High-Performance Agentic RAG System

**SmartSupport AI** is a professional-grade, agentic RAG (Retrieval-Augmented Generation) customer support system. It combines a sophisticated, high-performance React frontend with a robust FastAPI backend to deliver secure, context-aware AI interactions using local LLMs and vector databases.

---

## 💎 Project Highlights

- **Elite Light UI Overhaul**: A premium, "Indigo & Slate" aesthetic featuring glassmorphism, fluid micro-animations, and a professional "Executive Control" dashboard.
- **Agentic RAG Engine**: Powered by LangChain and Ollama, utilizing Qdrant for high-dimensional vector search and document retrieval.
- **Privacy-First Architecture**: Designed for local deployment using open-source models, ensuring sensitive business data never leaves your infrastructure.
- **Neural Intelligence Feed**: A real-time administrative interface to monitor active user sessions, neural output streams, and system performance.
- **Data Ingestion Pipeline**: Support for multi-format document indexing (PDF, Text) and automated URL crawling for knowledge base synchronization.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS 4.0 + Specialized Vanilla CSS (Glassmorphism & Gradients)
- **Routing**: React Router 7
- **Icons/UI**: Custom animated SVG icons and Outfit typography.

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **Database**: PostgreSQL (SQLAlchemy ORM)
- **Vector Store**: Qdrant (Local Docker or Cloud)
- **AI Orchestration**: LangChain + LangGraph
- **LLM**: Ollama (Llama 3 / Mistral)
- **Embeddings**: Sentence-Transformers (Local CPU/GPU)

---

## 🚀 Getting Started

### 1. Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **Ollama** installed and running locally.
- **PostgreSQL** instance.
- **Qdrant** (Docker recommended: `docker run -p 6333:6333 qdrant/qdrant`).

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/scripts/activate  # Or venv\Scripts\activate on Windows
pip install -r requirements.txt
```
- Create a `.env` file in `backend/` using the provided samples.
- Seed the admin user:
```bash
python seed_admin.py --email admin@example.com --password yourpassword
```
- Start the server:
```bash
python -m uvicorn app.main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
- Create a `.env` file in `frontend/` with `VITE_API_BASE=http://localhost:8000`.
- Start the development server:
```bash
npm run dev
```

---

## 🧠 Neural Layer Documentation
The SmartSupport AI inference engine is optimized for low-latency RAG operations.
- **Context Window**: Dynamically managed based on token density.
- **Streaming Internal**: Utilizes asynchronous generators for real-time UI updates.
- **Vector Convergence**: Optimized `COSINE` similarity thresholds for cross-domain retrieval.

---

## 📋 System Architecture

```mermaid
graph TD
    User((User)) -->|Rest/Streaming| FE[React Frontend]
    FE -->|API Calls| BE[FastAPI Backend]
    BE -->|SQL Queries| DB[(PostgreSQL)]
    BE -->|Vector Search| VDB[(Qdrant)]
    BE -->|Inference| AI[LangChain + Ollama]
    Admin((Admin)) -->|Management| FE
```

---

## 🛡️ Security & Privacy
- **Local LLMs**: No external API keys (OpenAI/Claude) required.
- **JWT Authorization**: Secure admin access with stateful session management.
- **Data Sovereignty**: Complete control over your documents and vector embeddings.

---

## 📄 License
This project is for demonstration and production-grade implementation. All rights reserved.

---

**Developed for the AI-Powered Customer Support Ecosystem.**
