
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from test_complete_rag import ask_psychology_question

app = FastAPI(title="Human Psychology RAG API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)


@app.get("/")
def home():
    return {"message": "Human Psychology RAG API is running"}


@app.post("/chat")
def chat(request: ChatRequest):
    result = ask_psychology_question(request.question.strip())

    return {
        "answer": result["answer"],
        "sources": result.get("sources", []),
        "evidence": result.get("evidence", {}),
    }
