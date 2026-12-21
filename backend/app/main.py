import os
from uuid import UUID

from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .database import get_db
from .models import User
from .rate_limit import limit_auth
from .schemas import LoginRequest, SignupRequest, UserProfile
from .security import create_token, hash_password, read_token, verify_password

COOKIE_NAME = "mockmate_session"
COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")

app = FastAPI(title="MockMate API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=[FRONTEND_ORIGIN], allow_credentials=True, allow_methods=["GET", "POST", "OPTIONS"], allow_headers=["Content-Type"])


def get_current_user(request: Request, db: Session = Depends(get_db)) -> User:
    token = request.cookies.get(COOKIE_NAME)
    user_id = read_token(token) if token else None
    user = db.get(User, user_id) if user_id else None
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    return user


def set_session_cookie(response: Response, user: User) -> None:
    response.set_cookie(COOKIE_NAME, create_token(user.id), httponly=True, secure=COOKIE_SECURE, samesite="lax", max_age=86400, path="/")


@app.post("/auth/signup", response_model=UserProfile, status_code=status.HTTP_201_CREATED)
def signup(payload: SignupRequest, request: Request, response: Response, db: Session = Depends(get_db)):
    limit_auth(request, "signup")
    if db.scalar(select(User).where(User.email == payload.email)):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="An account with this email already exists")
    user = User(name=payload.name, surname=payload.surname, email=payload.email, password_hash=hash_password(payload.password), profession=payload.profession)
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="An account with this email already exists")
    db.refresh(user)
    set_session_cookie(response, user)
    return user


@app.post("/auth/login", response_model=UserProfile)
def login(payload: LoginRequest, request: Request, response: Response, db: Session = Depends(get_db)):
    limit_auth(request, "login")
    user = db.scalar(select(User).where(User.email == payload.email))
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Email or password is incorrect")
    set_session_cookie(response, user)
    return user


@app.post("/auth/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout():
    response = Response(status_code=status.HTTP_204_NO_CONTENT)
    response.delete_cookie(COOKIE_NAME, httponly=True, secure=COOKIE_SECURE, samesite="lax", path="/")
    return response


@app.get("/users/me", response_model=UserProfile)
def me(user: User = Depends(get_current_user)):
    return user


@app.get("/health")
def health():
    return {"status": "ok"}
