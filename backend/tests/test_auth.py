import os

os.environ["JWT_SECRET"] = "test-secret-used-only-in-tests-32-bytes"

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.rate_limit import _attempts

engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


@pytest.fixture(autouse=True)
def database():
    Base.metadata.create_all(engine)
    _attempts.clear()
    yield
    Base.metadata.drop_all(engine)


@pytest.fixture
def client():
    def override_db():
        db = TestingSession()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def account_payload(email="sam@example.com"):
    return {"name": "Sam", "surname": "Taylor", "email": email, "password": "secure-pass-123", "profession": "Software developer"}


def test_signup_creates_user_and_logs_them_in(client):
    response = client.post("/auth/signup", json=account_payload())
    assert response.status_code == 201
    assert response.json()["email"] == "sam@example.com"
    assert "password_hash" not in response.json()
    assert "mockmate_session" in response.cookies
    assert client.get("/users/me").status_code == 200


def test_duplicate_email_returns_409_and_normalizes_case(client):
    assert client.post("/auth/signup", json=account_payload("SAM@EXAMPLE.COM")).status_code == 201
    response = client.post("/auth/signup", json=account_payload("sam@example.com"))
    assert response.status_code == 409
    assert "already exists" in response.json()["detail"]


def test_login_failure_returns_401(client):
    client.post("/auth/signup", json=account_payload())
    response = client.post("/auth/login", json={"email": "sam@example.com", "password": "wrong-password"})
    assert response.status_code == 401


def test_me_requires_authentication(client):
    assert client.get("/users/me").status_code == 401
    client.post("/auth/signup", json=account_payload())
    assert client.get("/users/me").json()["profession"] == "Software developer"


def test_logout_clears_cookie(client):
    client.post("/auth/signup", json=account_payload())
    response = client.post("/auth/logout")
    assert response.status_code == 204
    assert client.get("/users/me").status_code == 401
