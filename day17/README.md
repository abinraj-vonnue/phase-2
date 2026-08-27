## TicketFlow API

TicketFlow api is an Express API for managing support tickets, user, customer and ticket assignments.
It includes JWT authentication , role-based authorization , validation , security protections and swagger api docs.

## Architecture

The application follows a simple layered architecture:

```text
Routes
  ↓
Controllers
  ↓
Services
  ↓
Repositories
  ↓
Prisma
  ↓
PostgreSQL
```

Businesss logic lives in services . Controller stays thin .Repositories isolate prisma data access.

## Tech Stack

- Node.js 22+
- Typescript
- Express
- Prisma ORM
- Postgresql 16
- Zod
- JWT authentication
- bcrypt password hashing

## Prerequisites

- Node.js 22+
- npm

## Setup

```bash
git clone https://github.com/abinraj-vonnue/phase-2/tree/feat/day19
cd day17

npm install

cp .env.example .env

npm run db:migrate
npm run db:seed

npm run dev
```

The API starts on `http://localhost:8080`.

Swagger documentation is available at `http://localhost:8080/api/docs`.

## Environment Variables

Copy the example file before starting:

```bash
cp .env.example .env
```

Example values:

```env
NODE_ENV=development
PORT=8080
DATABASE_URL="postgresql://ticket_user:ticket_password@localhost:5432/ticket_management"
JWT_SECRET="change-me-in-development"
JWT_EXPIRES_IN="1h"
```

## Test Credentials

The seed creates these development accounts:

- `alice@example.com` / `Alice123` / `CUSTOMER`
- `bob@example.com` / `Bob12345!` / `CUSTOMER`
- `sarah@example.com` / `Sarah123` / `AGENT`
- `david@example.com` / `David123` / `AGENT`

## API Endpoints

### Health

- `GET /health`

### Authentication

- `POST /auth/users/register`
- `POST /auth/users/login`
- `POST /auth/customers/register`
- `POST /auth/customers/login`
- `GET /auth/me`

## Usage Example

Login to receive a JWT and use it as a Bearer token for protected endpoints.

- Login and extract token:

```bash
curl -s -X POST http://localhost:8080/api/auth/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"sarah@example.com","password":"Sarah123"}' \
  | jq -r '.data.token'
```

- Call a protected endpoint with the token:

```bash
TOKEN="<paste-token-here>"
curl -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/users
```

The server expects the `Authorization` header in the form `Bearer <token>` for routes protected by authentication middleware.

### Users

- `GET /api/users`

### Customers

- `GET /api/customers`

### Tickets

- `POST /api/tickets`
- `GET /api/tickets?page=1&limit=20`
- `GET /api/tickets/:id`
- `PATCH /api/tickets/:id`
- `DELETE /api/tickets/:id`
- `PATCH /api/tickets/:id/status`
- `PATCH /api/tickets/:id/assign`

## Authorization Model

### ADMIN

- Can view all tickets
- Can create tickets
- Can update any tickets
- Can assign tickets
- Can change ticket status
- Can delete tickets

### AGENTS

- Can view tickets
- Can create tickets
- Can update tickets assigned to them
- Can assign tickets to themeselves

### Customers

- Can create tickets
- can view tickets they created

### Database

Prisma schema lives in `prisma/schema.prisma`

Useful Commands :

```bash
npm run db:migrate
npm run db:seed
npm run db:reset
npm run db:studio
```

The initial migration is committed in `prisma/migrations`

## Project Structure

```bash
.
├── docs
│   └── security-review.md
├── package.json
├── prisma
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── prisma.config.ts
├── README.md
├── src
│   ├── app.ts
│   ├── config
│   │   ├── env.ts
│   │   └── swagger.ts
│   ├── db
│   │   └── prisma.ts
│   ├── middleware
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── rate-limit.middleware.ts
│   │   ├── request-id.middleware.ts
│   │   └── validation.middleware.ts
│   ├── modules
│   │   ├── auth
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.repository.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.schemas.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.swagger.ts
│   │   ├── customers
│   │   │   ├── customer.controller.ts
│   │   │   ├── customer.repository.ts
│   │   │   ├── customer.routes.ts
│   │   │   ├── customer.schema.ts
│   │   │   ├── customer.services.ts
│   │   │   └── customer.swagger.ts
│   │   ├── tickets
│   │   │   ├── ticket.controller.ts
│   │   │   ├── ticket.repository.ts
│   │   │   ├── ticket.routes.ts
│   │   │   ├── ticket.schema.ts
│   │   │   ├── ticket.service.ts
│   │   │   └── ticket.swagger.ts
│   │   └── users
│   │       ├── user.controller.ts
│   │       ├── user.repository.ts
│   │       ├── user.routes.ts
│   │       ├── user.service.ts
│   │       └── users.swagger.ts
│   ├── server.ts
│   ├── types
│   │   └── auth.ts
│   └── utils
│       ├── errors.ts
│       ├── jwt.ts
│       └── permission.ts
└── tsconfig.json
```
