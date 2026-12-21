# MockMate — Phase 1: Accounts and Dashboard

## Goal

Let a user create an account, log in, view their dashboard, stay signed in after a page refresh, and log out.

Phase 1 adds account functionality to the existing MockMate React frontend. Keep the current landing page and its visual identity, and add the signup, login, and protected dashboard screens alongside it.

## Existing frontend

The project already contains a Vite and React landing page in `src/main.jsx` with styling in `src/styles.css`. It currently presents product information and a waitlist form; it does not yet implement account flows.

- Preserve the existing landing page, responsive layout, shared logo, typography, and teal/cream palette.
- Add routes for `/signup`, `/login`, and `/dashboard`; keep the landing page at `/`.
- Replace or supplement waitlist calls to action with clear links to sign up and log in, while retaining the landing page content.
- Reuse the existing styles where practical and give auth and dashboard screens matching styles.
- Use a client-side router (for example, React Router) or an equivalent route solution, and configure Vite/deployment fallback so direct visits to these paths load the app.
- Send API requests with credentials enabled so the browser includes the authentication cookie.

## Stack

- Frontend: existing React and Vite app
- Backend: Python, FastAPI, Pydantic
- Database: PostgreSQL, SQLAlchemy, Alembic
- Tests: pytest

## Out of scope

Interviews, scoring, AI calls, voice, email verification, password reset, and social login.

## Signup fields

| Field | Rules |
| --- | --- |
| name | Required, 1–50 characters |
| surname | Required, 1–50 characters |
| email | Required, valid email, unique, stored lowercase |
| password | Required, 8–128 characters |
| profession | Required, free text, 2–100 characters |

Validate on both client and server. Show field-level validation messages and a clear duplicate-email message in the UI.

## Data model: `users`

| Column | Definition |
| --- | --- |
| `id` | UUID primary key |
| `name` | Required string, max 50 characters |
| `surname` | Required string, max 50 characters |
| `email` | Required, unique, lowercase string |
| `password_hash` | Required Argon2 password hash |
| `profession` | Required string, 2–100 characters |
| `created_at` | Required timestamp |
| `updated_at` | Required timestamp |

Never expose `password_hash` in API responses.

## API

| Method | Path | Result |
| --- | --- | --- |
| `POST` | `/auth/signup` | `201`, creates account and signs the user in; `409` if email exists |
| `POST` | `/auth/login` | `200`; `401` for incorrect credentials |
| `POST` | `/auth/logout` | `204`, clears the auth cookie |
| `GET` | `/users/me` | `200` with the current user's profile; `401` if not signed in |

The profile response includes the user's `id`, `name`, `surname`, `email`, and `profession` (and timestamps if useful). It never includes the password or password hash.

## Security and configuration

- Hash passwords with Argon2 using `pwdlib`.
- Store the JWT in an HttpOnly cookie with `SameSite=Lax`, a 24-hour expiry, and `Secure` enabled in production.
- Configure CORS to allow only the frontend origin and credentials. In development, set the allowed origin through environment configuration.
- Rate limit signup and login.
- Read database credentials, JWT secrets, allowed frontend origin, and other secrets from environment variables. Do not commit secrets.
- Serve frontend and API from the same site or proxy API calls through the frontend origin so the cookie is sent correctly.

## Screens and behavior

### Landing page (`/`)

Keep the existing MockMate landing page. Provide navigation to signup and login so visitors can reach the account flows.

### Signup (`/signup`)

- Fields: name, surname, email, password, profession.
- Show inline validation errors and a link to login.
- On success, accept the auth cookie and send the user to `/dashboard`.
- If the email already exists, show a clear error without losing the entered non-password fields.

### Login (`/login`)

- Fields: email and password.
- Show a clear error for invalid credentials and a link to signup.
- On success, send the user to `/dashboard`.

### Dashboard (`/dashboard`, protected)

- Load the signed-in profile from `GET /users/me`.
- Show a greeting using the user's name and a profile card with full name, email, and profession.
- Show a disabled **Start mock interview** button marked **Coming soon**.
- Show an empty **Past interviews** section.
- Provide logout. After logout, send the user to `/login`.
- If the user is not authenticated, redirect to `/login`.
- On refresh, check the session using `/users/me`; keep authenticated users on the dashboard and redirect unauthenticated users to login.

## Build order

1. Set up the backend, database connection, SQLAlchemy model, and first Alembic migration.
2. Implement signup, login, logout, and `/users/me`, including cookie authentication and validation.
3. Add backend tests for signup, duplicate email, login failure, and `/users/me`.
4. Extend the existing React app with routes, signup/login forms, protected dashboard, and API integration while preserving the landing page.
5. Verify the end-to-end account flow, direct route loading, and session persistence after refresh.

## Done when

- A new user can sign up and lands on the dashboard.
- A duplicate email shows a clear error.
- A user can log in and log out.
- Refreshing keeps a signed-in user logged in.
- Logged-out visitors to `/dashboard` are sent to `/login`.
- The existing landing page remains available at `/` and links to the account screens.
- Tests cover signup, duplicate email, login failure, and `/users/me`.
