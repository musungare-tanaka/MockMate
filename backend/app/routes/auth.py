import os

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User
from ..rate_limit import limit_auth
from ..schemas import LoginRequest, SignupRequest, UserProfile
from ..security import create_token
from ..services.auth import AccountAlreadyExistsError, authenticate_user, register_user

router = APIRouter()
COOKIE_NAME = "mockmate_session"
COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"


def set_session_cookie(response: Response, user: User) -> None:
    response.set_cookie(COOKIE_NAME, create_token(user.id), httponly=True, secure=COOKIE_SECURE, samesite="lax", max_age=86400, path="/")


@router.post("/auth/signup", response_model=UserProfile, status_code=status.HTTP_201_CREATED)
def signup(payload: SignupRequest, request: Request, response: Response, db: Session = Depends(get_db)) -> User:
    limit_auth(request, "signup")
    try:
        user = register_user(db, payload)
    except AccountAlreadyExistsError:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="An account with this email already exists")
    set_session_cookie(response, user)
    return user


@router.post("/auth/login", response_model=UserProfile)
def login(payload: LoginRequest, request: Request, response: Response, db: Session = Depends(get_db)) -> User:
    limit_auth(request, "login")
    user = authenticate_user(db, payload.email, payload.password)
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Email or password is incorrect")
    set_session_cookie(response, user)
    return user


@router.post("/auth/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout() -> Response:
    response = Response(status_code=status.HTTP_204_NO_CONTENT)
    response.delete_cookie(COOKIE_NAME, httponly=True, secure=COOKIE_SECURE, samesite="lax", path="/")
    return response

