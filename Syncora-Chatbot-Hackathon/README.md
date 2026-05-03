# NeuroLearn

NeuroLearn is an AI-powered learning platform built for Pakistani students. It supports the PCTB curriculum, bilingual learning (Urdu/English), question generation, step-by-step solving, and PDF-based knowledge bases.

## Features

- Guided learning by topic (PCTB-aligned)
- Smart question generator (MCQs, short/long questions, difficulty control)
- Step-by-step problem solver
- Knowledge Base: upload PDFs and query them with AI
- Offline learning packs (downloadable HTML study packs)
- Research + writing assistance

## Tech Stack

- Frontend: Next.js (App Router) + TypeScript + Tailwind CSS
- Backend: FastAPI + Python
- AI: RAG (vector DB) + multiple LLM provider support (OpenAI-compatible / Groq, etc.)

## Getting Started (Local)

### Prerequisites

- Python 3.10+
- Node.js 18+

### Setup

1. Clone the repo
```bash
git clone <your-repo-url>
cd Syncora-Chatbot-Hackathon
```

2. Backend env
```bash
cp .env.example .env
```
Fill your keys in `.env`.

3. Install dependencies
```bash
pip install -r requirements.txt
cd web
npm install
```

4. Run (frontend + backend)
```bash
cd scripts
python start_web.py
```

By default:
- Frontend: `http://localhost:3000`
- Backend: `http://127.0.0.1:8001`

## API Docs

- Swagger UI: `http://127.0.0.1:8001/docs`
- ReDoc: `http://127.0.0.1:8001/redoc`

## Project Structure

```text
Syncora-Chatbot-Hackathon/
|-- src/                    # Backend code
|-- web/                    # Next.js frontend
|-- config/                 # YAML configuration
|-- scripts/                # Utility scripts (start_web.py, etc.)
`-- curriculum/             # Curriculum content (JSON)
```

