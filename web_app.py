
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

# Import your existing RAG application
import app as rag_engine

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"


# Index documents when the web server starts
@asynccontextmanager
async def lifespan(application: FastAPI):

    print("\nStarting RAG web application...")

    rag_engine.index_documents()

    print("RAG chatbot is ready!")

    yield


# Initialize FastAPI (disable native telemetry due to opentelemetry-api 1.46 get_logger mismatch)
app = FastAPI(
    title="Simple RAG Chatbot",
    description="A document-based AI chatbot",
    lifespan=lifespan,
    telemetry={"tracing": False, "metrics": False, "logs": False},
)

# Serve frontend files
app.mount(
    "/static",
    StaticFiles(directory=str(STATIC_DIR)),
    name="static"
)


# Request format
class ChatRequest(BaseModel):

    question: str = Field(
        min_length=1,
        max_length=1000
    )


# Home page
@app.get("/")
def home():

    return FileResponse(
        STATIC_DIR / "index.html"
    )


# Chat API
@app.post("/chat")
def chat(request: ChatRequest):

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=422,
            detail="Please enter a question."
        )

    try:

        # Step 1: Retrieve relevant documents
        retrieved_chunks = rag_engine.retrieve(question)

        if not retrieved_chunks:

            return {
                "answer": (
                    "I could not find this information "
                    "in the provided documents."
                ),
                "sources": []
            }

        # Step 2: Generate answer using Groq
        answer = rag_engine.generate_answer(
            question,
            retrieved_chunks
        )

        # Step 3: Prepare source information
        sources = [
            {
                "source": item["source"],
                "chunk": item["chunk"]
            }
            for item in retrieved_chunks
        ]

        return {
            "answer": answer,
            "sources": sources
        }

    except Exception as error:

        print("Chat error:", error)

        raise HTTPException(
            status_code=502,
            detail=(
                "The AI assistant could not generate "
                "a response. Check the server terminal."
            )
        )
