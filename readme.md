# Fastify Authentication API

A backend authentication project built using **Node.js, Fastify, MongoDB and JWT**. This project is part of my journey to learn Fastify and understand how to build a structured authentication system using plugins, hooks, controllers, services and repositories.

## Tech Stack

- **Node.js** – JavaScript runtime
- **Fastify** – Backend web framework
- **MongoDB** – Database
- **@fastify/mongodb** – MongoDB integration
- **@fastify/jwt** – JWT authentication
- **@fastify/cookie** – Cookie handling
- **bcrypt** – Password hashing
- **dotenv** – Environment variable management

## Features

### Implemented

- User registration (Signup)
- User login
- Password hashing using bcrypt
- Password comparison during login
- JWT access-token generation
- HTTP-only cookie-based authentication
- Protected routes using Fastify hooks
- User profile retrieval
- User logout
- Request validation using JSON Schema
- Modular plugin architecture

### Planned

- Separate access and refresh tokens
- Refresh-token verification and rotation
- MongoDB-backed session management
- Refresh-token revocation
- Secure logout with session invalidation
- Improved authentication and authorization handling

## Project Structure

```text
src/
├── plugins/
│   ├── mongo.js
│   ├── jwt.js
│   └── auth.js
│
├── repository/
│   └── user.repository.js
│
├── routes/
│   ├── auth.routes.js
│   └── auth.controller.js
│
├── service/
│   └── auth.service.js
│
├── schemas/
│   ├── signup.schema.js
│   └── login.schema.js
│
├── utils/
│   └── password.js
│
├── app.js
└── server.js
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project

```bash
cd fastify-authentication
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/fastify_auth_db
JWT_SECRET=your-secret-key
```

Use a strong, randomly generated JWT secret. Never commit your `.env` file.

### 5. Start the server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## API Endpoints

Base URL: `/api/auth`

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/signup` | Register a new user | Public |
| POST | `/login` | Authenticate a user | Public |
| GET | `/me` | Retrieve logged-in user details | Required |
| POST | `/logout` | Log out the user | Public or session-dependent |

## Authentication Flow

1. The user registers with their name, email and password.
2. The password is hashed using bcrypt before being stored in MongoDB.
3. During login, the backend retrieves the user using their email.
4. bcrypt compares the submitted password with the stored password hash.
5. If credentials are valid, the backend generates a JWT access token.
6. The access token is sent to the client through an HTTP-only cookie.
7. Protected routes verify the token before executing their controllers.
8. Logout clears the authentication cookie.

## Project Architecture

The project follows a modular structure with separate responsibilities.

| Layer | Responsibility |
|---|---|
| Plugins | Register and configure Fastify functionality |
| Routes | Define API endpoints |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Repositories | Handle database operations |
| Schemas | Validate incoming request data |
| Utils | Provide reusable helper functions |

### Fastify Concepts Practiced

- Plugin registration and encapsulation
- `fastify-plugin`
- Fastify decorators
- Request lifecycle hooks
- Route-level `preHandler`
- JWT authentication
- Cookie handling
- JSON Schema validation
- Dependency injection through function parameters

## Testing

API endpoints are tested using **Postman**.

Example signup request:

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

Example login request:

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

## Learning Objective

The main objective of this project is to understand Fastify beyond basic route creation and build a maintainable backend authentication system.

Rather than putting all the logic inside route handlers, this project explores how Fastify plugins, decorators, hooks and a layered architecture work together in a real backend application.

---

**Status:** Learning project – actively developing and improving the authentication system.