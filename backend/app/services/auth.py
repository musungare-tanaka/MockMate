from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..models import User
from ..repositories.users import add_user, get_user_by_email
from ..schemas import SignupRequest
from ..security import hash_password, verify_password


class AccountAlreadyExistsError(Exception):
    """Raised when an account already uses the requested email."""


def register_user(session: Session, payload: SignupRequest) -> User:
    """Create and persist an account, rolling back on a duplicate email."""
    if get_user_by_email(session, payload.email):
        raise AccountAlreadyExistsError

    user = User(
        name=payload.name,
        surname=payload.surname,
        email=payload.email,
        password_hash=hash_password(payload.password),
        profession=payload.profession,
    )
    add_user(session, user)
    try:
        session.commit()
    except IntegrityError as error:
        session.rollback()
        raise AccountAlreadyExistsError from error
    session.refresh(user)
    return user


def authenticate_user(session: Session, email: str, password: str) -> User | None:
    """Return the matching user when the supplied credentials are valid."""
    user = get_user_by_email(session, email)
    if user is None or not verify_password(password, user.password_hash):
        return None
    return user
