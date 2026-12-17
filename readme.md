# Fastify Authentication API

A learning project that implements cookie-based authentication with **Node.js, Fastify, MongoDB, and JWT**. It uses separate access and refresh tokens and separates HTTP handling, authentication logic, database access, validation, and Fastify plugin setup.

## Features

- User signup with bcrypt password hashing (12 rounds)
- Login with normalized email and password verification
- Access and refresh JWTs signed with separate secrets
- Tokens stored in HTTP-only cookies
- Protected user details endpoint
- Access-token renewal through a refresh-token endpoint
- Logout by clearing both authentication cookies
- JSON Schema validation for signup and login requests
- Unique MongoDB index on user email

## Stack

- Node.js (ES modules)
- Fastify 5
- MongoDB through `@fastify/mongodb`
- JWT through `@fastify/jwt`
- Cookie handling through `@fastify/cookie`
- bcrypt and dotenv

## Project structure

```text
src/
├── plugins/       # MongoDB, JWT/cookie, and authentication plugins
├── repository/    # MongoDB user queries
├── routes/        # Auth route registration and controllers
├── schemas/       # Signup and login request validation
├── service/       # Authentication business logic
├── utils/         # Password hashing helpers
└── app.js         # Fastify app construction
server.js          # Loads environment and starts the server
```

## Setup

Requirements: Node.js and a reachable MongoDB instance.

```bash
npm install
```

Copy `.env.example` to `.env` and set the values:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/fastify_auth_db
ACCESS_TOKEN_SECRET=replace-with-a-long-random-secret
REFRESH_TOKEN_SECRET=replace-with-a-different-long-random-secret
```

Use different, strong random values for the two token secrets. Keep `.env` out of version control. Start the development server with:

```bash
npm run dev
```

The API listens at `http://localhost:3000` by default. `npm start` runs through nodemon.

## API

Base path: `/api/auth`

| Method | Endpoint       | Description                                         | Auth required                  |
| ------ | -------------- | --------------------------------------------------- | ------------------------------ |
| POST   | `/signup`      | Create an account                                   | No                             |
| POST   | `/login`       | Verify credentials and set access/refresh cookies   | No                             |
| GET    | `/userDetails` | Return the authenticated user's profile             | Access cookie                  |
| POST   | `/refresh`     | Verify refresh cookie and issue a new access cookie | Refresh cookie                 |
| POST   | `/logout`      | Clear the access and refresh cookies                | No (clears cookies if present) |

### Token and cookie behavior

- Access JWT lifetime: **15 minutes**; access cookie path: `/`.
- Refresh JWT lifetime: **7 days**; refresh cookie path: `/api/auth`.
- Both cookies are HTTP-only and use `SameSite=Lax`. The `Secure` flag is enabled when `NODE_ENV=production`.
- After access expiry, `/userDetails` should return `401`. A client can then call `/api/auth/refresh`; if the refresh cookie is still valid, it receives a replacement access cookie and can retry `/userDetails`.
- `/refresh` does not rotate the refresh token. The refresh cookie remains valid until it expires or is cleared by logout. There is no server-side session store or token revocation yet.
- Cookie-based requests from a browser frontend on a different origin need credentials enabled in the browser and matching credentialed CORS configuration in the API.

### Example requests

Signup:

```http
POST /api/auth/signup
Content-Type: application/json
```

```json
{
  "name": "Nandu",
  "email": "nandu@example.com",
  "password": "your-password"
}
```

Login:

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "nandu@example.com",
  "password": "your-password"
}
```

When using Postman, keep cookies enabled so it stores the `Set-Cookie` values and sends the matching cookies to the protected and refresh endpoints.

## Authentication flow

1. Signup trims the name, normalizes the email, hashes the password, and stores the user.
2. Login compares the submitted password with the stored hash, then issues separate access and refresh JWTs.
3. The access token protects `/userDetails`; the auth hook verifies it before the controller runs.
4. If access expires, `/refresh` verifies the refresh cookie and issues a new access token.
5. Logout clears both cookies in the browser.

## Current limitations and next improvements

- Refresh tokens are stateless: logout clears the browser cookies but cannot revoke a copied token before its expiry. Add persisted sessions or hashed refresh-token records, rotation, and reuse detection for revocation.
- Add automated tests for signup/login, expired access with valid refresh, expired/invalid refresh, and logout cookie paths.
- Add rate limiting to login and signup, and consider a generic signup response for duplicate emails if account enumeration is a concern.
- Add centralized error handling for duplicate-key/database errors and validate required environment variables at startup.
- Add CSRF/origin protections appropriate to the frontend deployment. `SameSite=Lax` helps but should be reviewed for the deployment's cross-site requirements.
- Consider enforcing token purpose (`tokenUse`) in the access authentication hook, and check that a user still exists during refresh.
- Add authorization/roles only when the application needs them.

## Learning goals

This project explores Fastify plugins and encapsulation, decorators and hooks, route-level pre-handlers, JSON Schema validation, JWT and cookies, dependency injection, and a layered repository/service/controller structure.

**Status:** Learning project under active development.
