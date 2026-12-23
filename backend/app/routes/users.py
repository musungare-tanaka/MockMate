from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User
from ..repositories.users import get_user_by_id
from ..schemas import UserProfile
from ..security import read_token
from .auth import COOKIE_NAME

router = APIRouter()


def get_current_user(request: Request, db: Session = Depends(get_db)) -> User:
    token = request.cookies.get(COOKIE_NAME)
    user_id = read_token(token) if token else None
    user = get_user_by_id(db, user_id) if user_id else None
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    return user


@router.get("/users/me", response_model=UserProfile)
def me(user: User = Depends(get_current_user)) -> User:
    return user
