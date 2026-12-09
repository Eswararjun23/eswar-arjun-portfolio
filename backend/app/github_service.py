import time
from typing import Any

import httpx

from app.data import CURATED_PROJECTS, GITHUB_USERNAME
from app.models import ProjectItem

_CACHE_TTL_SECONDS = 300
_cache: dict[str, Any] = {"timestamp": 0.0, "repos": None}


async def fetch_enriched_projects(client: httpx.AsyncClient) -> tuple[list[ProjectItem], bool]:
    """Fetch live GitHub repo stats and merge them with curated project metadata."""
    now = time.monotonic()
    cached_repos = _cache["repos"]
    if cached_repos is not None and (now - _cache["timestamp"]) < _CACHE_TTL_SECONDS:
        return _merge_projects(cached_repos), True

    url = f"https://api.github.com/users/{GITHUB_USERNAME}/repos?per_page=100&sort=updated"
    try:
        response = await client.get(
            url,
            headers={"Accept": "application/vnd.github+json"},
            timeout=5.0,
        )
        response.raise_for_status()
        repos_data = response.json()
        if isinstance(repos_data, list):
            _cache["repos"] = repos_data
            _cache["timestamp"] = now
            return _merge_projects(repos_data), True
    except (httpx.HTTPError, ValueError):
        if cached_repos is not None:
            return _merge_projects(cached_repos), True

    return [project.model_copy() for project in CURATED_PROJECTS], False


def _merge_projects(repos_data: list[dict[str, Any]]) -> list[ProjectItem]:
    """Merge GitHub API repository metrics into curated project entries."""
    by_name = {
        str(repo.get("name", "")).lower(): repo
        for repo in repos_data
        if isinstance(repo, dict)
    }

    enriched: list[ProjectItem] = []
    for project in CURATED_PROJECTS:
        item = project.model_copy()
        repo = by_name.get(project.name.lower())
        if repo:
            item.stars = int(repo.get("stargazers_count") or 0)
            item.forks = int(repo.get("forks_count") or 0)
            item.language = repo.get("language") or item.language
            item.updated_at = repo.get("pushed_at") or repo.get("updated_at")
            if not item.github_url and repo.get("html_url"):
                item.github_url = str(repo["html_url"])
        enriched.append(item)

    return enriched
