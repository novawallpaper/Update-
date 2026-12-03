import os
from pathlib import Path

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Load the project-level .env file during local development.
load_dotenv(Path(__file__).resolve().parents[1] / ".env")

app = FastAPI(title="TAZVIRA AI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this before production deployment.
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=12000)


@app.get("/")
async def root():
    return {"name": "TAZVIRA AI", "status": "starter", "message": "API is running"}


@app.get("/health")
async def health():
    return {"ok": True}


@app.post("/chat")
async def chat(payload: ChatRequest):
    api_key = os.getenv("AI_API_KEY")
    base_url = os.getenv("AI_BASE_URL")
    model = os.getenv("AI_MODEL")

    if not api_key or not base_url or not model:
        raise HTTPException(
            status_code=503,
            detail="AI provider is not configured yet. Add credentials to the server environment.",
        )

    url = base_url.rstrip("/") + "/chat/completions"
    headers = {"Authorization": f"Bearer {api_key}"}
    body = {
        "model": model,
        "messages": [{"role": "user", "content": payload.message}],
    }

    try:
        async with httpx.AsyncClient(timeout=60) as client:
            response = await client.post(url, headers=headers, json=body)
            response.raise_for_status()
            data = response.json()
        answer = data["choices"][0]["message"]["content"]
        return {"answer": answer}
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=502, detail="AI provider returned an error.") from exc
    except (httpx.HTTPError, KeyError, IndexError, ValueError) as exc:
        raise HTTPException(status_code=502, detail="Could not get a valid response from the AI provider.") from exc
