import os
from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import Annotated

import httpx
from fastapi import APIRouter, Depends, FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.data import PROFILE, SKILLS
from app.github_service import fetch_enriched_projects
from app.models import (
    ContactRequest,
    ContactResponse,
    HealthResponse,
    PortfolioResponse,
)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Manage shared async HTTP client and in-memory contact log across app lifespan."""
    app.state.http_client = httpx.AsyncClient()
    app.state.contact_messages = []
    try:
        yield
    finally:
        await app.state.http_client.aclose()


def get_http_client(request: Request) -> httpx.AsyncClient:
    """Provide the shared lifespan-managed HTTPX async client."""
    return request.app.state.http_client


HttpClientDep = Annotated[httpx.AsyncClient, Depends(get_http_client)]

api_router = APIRouter(prefix="/api", tags=["portfolio"])


@api_router.get("/health")
async def health_check() -> HealthResponse:
    """Liveness check endpoint used by Render health checks."""
    return HealthResponse(
        status="ok",
        service="eswar-portfolio-api",
        timestamp=datetime.now(timezone.utc),
    )


@api_router.get("/portfolio")
async def get_portfolio(client: HttpClientDep) -> PortfolioResponse:
    """Return profile, skills, and GitHub-enriched portfolio projects."""
    projects, github_synced = await fetch_enriched_projects(client)
    return PortfolioResponse(
        profile=PROFILE,
        skills=SKILLS,
        projects=projects,
        github_synced=github_synced,
    )


@api_router.post("/contact", status_code=201)
async def submit_contact(payload: ContactRequest, request: Request) -> ContactResponse:
    """Validate and record a contact form submission."""
    received_at = datetime.now(timezone.utc)
    request.app.state.contact_messages.append(
        {
            "name": payload.name,
            "email": payload.email,
            "subject": payload.subject,
            "message": payload.message,
            "received_at": received_at.isoformat(),
        }
    )
    return ContactResponse(
        success=True,
        message=f"Thanks {payload.name}! Your message has been received.",
        received_at=received_at,
    )


def _get_allowed_origins() -> list[str]:
    raw = os.getenv("ALLOWED_ORIGINS", "")
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    defaults = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ]
    return list(dict.fromkeys([*defaults, *origins]))


app = FastAPI(
    title="Eswar Arjun Portfolio API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_get_allowed_origins(),
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

app.include_router(api_router)


@app.get("/")
async def root() -> dict[str, str]:
    """Root info endpoint."""
    return {"service": "eswar-portfolio-api", "docs": "/docs", "health": "/api/health"}
