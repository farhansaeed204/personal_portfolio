import logging
import os

from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

try:
    from . import agent as agent_module
    from .agent import MODELS, run_agent
except ImportError:
    import agent as agent_module
    from agent import MODELS, run_agent

logger = logging.getLogger("uvicorn.error")

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:4173",
    "https://personal-portfolio-m-farhan.vercel.app",
]

app = FastAPI(title="Portfolio Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]


class ChatResponse(BaseModel):
    reply: str


@app.post("/api/chat")
async def chat(req: ChatRequest) -> ChatResponse:
    history = [
        {"role": msg.role, "content": msg.content}
        for msg in req.messages
        if msg.role in ("user", "assistant") and msg.content.strip()
    ]
    if not history:
        history = [{"role": "user", "content": "Hello"}]
    try:
        reply = await run_agent(history)
    except Exception as exc:
        logger.exception("Chatbot agent failed")
        print(f"Chatbot agent failed: {type(exc).__name__}: {exc}", flush=True)
        reply = (
            "I'm having trouble reaching my AI service right now. "
            "Please try again in a few minutes, or email Farhan directly at "
            "m.farhan25555@gmail.com."
        )
    return ChatResponse(reply=reply)


@app.get("/api/health")
async def health() -> dict[str, object]:
    return {
        "status": "ok",
        "model": os.getenv("OPENROUTER_MODEL", "default"),
        "models": MODELS,
    }


@app.get("/api/diag")
async def diag() -> dict[str, object]:
    key = os.getenv("OPENROUTER_API_KEY", "")
    info: dict[str, object] = {
        "key_present": bool(key),
        "key_length": len(key),
        "env_model": os.getenv("OPENROUTER_MODEL"),
        "models": MODELS,
        "last_error": agent_module.LAST_ERROR,
    }
    if key:
        try:
            import httpx

            async with httpx.AsyncClient(timeout=15) as client:
                resp = await client.get(
                    "https://openrouter.ai/api/v1/models",
                    headers={"Authorization": f"Bearer {key}"},
                )
            info["openrouter_status"] = resp.status_code
            info["openrouter_note"] = "ok" if resp.status_code == 200 else resp.text[:200]
        except Exception as exc:  # noqa: BLE001 - diagnostic only
            info["openrouter_error"] = f"{type(exc).__name__}: {exc}"
    return info
