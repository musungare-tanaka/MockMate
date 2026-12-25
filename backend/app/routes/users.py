from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User
from ..repositories.users import get_user_by_id, update_account
from ..schemas import UpdateAccountRequest, UserProfile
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


@router.patch("/users/me", response_model=UserProfile)
def update_me(
    updates: UpdateAccountRequest,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
) -> User:
    update_account(db, user, updates.model_dump())
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="An account with this email already exists.") from exc
    db.refresh(user)
    return user
