# MockMate API

## Local setup

1. Create a PostgreSQL database and user (or use an existing PostgreSQL instance).
2. From `backend/`, create and activate a virtual environment, install `requirements.txt`, then copy `.env.example` to `.env` and set `DATABASE_URL` and a unique `JWT_SECRET`.
3. Run the initial schema migration with `alembic upgrade head`.
4. Start the API with `uvicorn app.main:app --reload`.
5. From the project root, start the React app with `npm run dev`. Vite proxies `/api` calls to `http://127.0.0.1:8000` by default. Set `API_PROXY_TARGET` if the API runs elsewhere.

The frontend and API share the Vite origin in development, allowing the HttpOnly session cookie to work without cross-origin configuration. For a separately hosted frontend, set `FRONTEND_ORIGIN` to its exact origin and configure the deployment proxy/site routing accordingly.

## Tests

From `backend/`, run `pytest`. The test suite uses an in-memory SQLite database and does not need a running PostgreSQL server.

`COOKIE_SECURE` defaults to `false` for local HTTP development. Set it to `true` when serving the API over HTTPS in production. The included rate limit is process-local; use a shared limiter when deploying multiple workers or instances.
