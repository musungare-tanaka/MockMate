from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from ..models import User


def get_user_by_email(session: Session, email: str) -> User | None:
    """Return the user with this email, if one exists."""
    return session.scalar(select(User).where(User.email == email))


def get_user_by_id(session: Session, user_id: UUID) -> User | None:
    """Return the user with this ID, if one exists."""
    return session.get(User, user_id)


def add_user(session: Session, user: User) -> None:
    """Add a user to the current unit of work."""
    session.add(user)


def update_account(session: Session, user: User, updates: dict[str, object]) -> User:
    """Apply profile changes to a user and return the tracked user."""
    for field, value in updates.items():
        setattr(user, field, value)
    session.add(user)
    return user
