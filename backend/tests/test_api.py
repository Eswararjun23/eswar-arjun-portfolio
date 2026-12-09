from fastapi.testclient import TestClient

from app.main import app


def test_health_endpoint() -> None:
    with TestClient(app) as client:
        response = client.get("/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert data["service"] == "eswar-portfolio-api"


def test_portfolio_endpoint() -> None:
    with TestClient(app) as client:
        response = client.get("/api/portfolio")
        assert response.status_code == 200
        data = response.json()
        assert data["profile"]["name"] == "Eswar Arjun"
        assert data["profile"]["social"]["github"] == "https://github.com/Eswararjun23"
        assert len(data["skills"]) >= 10
        assert len(data["projects"]) >= 6


def test_contact_endpoint_valid() -> None:
    with TestClient(app) as client:
        response = client.post(
            "/api/contact",
            json={
                "name": "Test Visitor",
                "email": "visitor@example.com",
                "subject": "Project Inquiry",
                "message": "Hello Eswar, I would love to collaborate on a web app!",
            },
        )
        assert response.status_code == 201
        data = response.json()
        assert data["success"] is True
        assert "Test Visitor" in data["message"]


def test_contact_endpoint_invalid_email() -> None:
    with TestClient(app) as client:
        response = client.post(
            "/api/contact",
            json={
                "name": "Test",
                "email": "not-an-email",
                "subject": "Hi",
                "message": "Short msg that is long enough",
            },
        )
        assert response.status_code == 422
