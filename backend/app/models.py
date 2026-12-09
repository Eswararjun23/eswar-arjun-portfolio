from datetime import datetime
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Health check response for Render and uptime monitoring."""

    status: str = "ok"
    service: str = "eswar-portfolio-api"
    timestamp: datetime


class SocialLinks(BaseModel):
    """External profile and contact links."""

    github: str
    linkedin: str
    email: str


class ProfileInfo(BaseModel):
    """Core portfolio owner profile metadata."""

    name: str
    handle: str
    role: str
    tagline: str
    bio: str
    location: str
    avatar_url: str
    logo_url: str
    available_for_work: bool = True
    social: SocialLinks


class SkillItem(BaseModel):
    """Individual skill entry grouped by category."""

    name: str
    category: str
    level: str


class ProjectItem(BaseModel):
    """Portfolio project combining curated details with live GitHub metadata."""

    id: str
    name: str
    title: str
    description: str
    highlights: list[str]
    tags: list[str]
    category: str
    github_url: str | None = None
    live_url: str | None = None
    featured: bool = True
    stars: int = 0
    forks: int = 0
    language: str | None = None
    updated_at: str | None = None


class PortfolioResponse(BaseModel):
    """Aggregated portfolio payload returned to the React frontend."""

    profile: ProfileInfo
    skills: list[SkillItem]
    projects: list[ProjectItem]
    github_synced: bool = False


class ContactRequest(BaseModel):
    """Validated contact form submission."""

    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=160, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    subject: str = Field(min_length=2, max_length=160)
    message: str = Field(min_length=10, max_length=2000)


class ContactResponse(BaseModel):
    """Confirmation returned after accepting a contact message."""

    success: bool
    message: str
    received_at: datetime
