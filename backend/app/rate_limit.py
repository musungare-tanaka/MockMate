import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request, status

# Small single-process guard for the initial deployment. Use a shared limiter (for example,
# Redis or an API gateway) when running multiple workers/instances.
_attempts: dict[tuple[str, str], deque[float]] = defaultdict(deque)


def limit_auth(request: Request, action: str, maximum: int = 10, window_seconds: int = 60) -> None:
    now = time.monotonic()
    key = (request.client.host if request.client else "unknown", action)
    attempts = _attempts[key]
    while attempts and now - attempts[0] > window_seconds:
        attempts.popleft()
    if len(attempts) >= maximum:
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Too many attempts. Try again shortly.")
    attempts.append(now)
