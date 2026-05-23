# Smart Leads Dashboard - Backend

Production-grade backend API for Smart Leads Dashboard built with Node.js, Express, TypeScript, and MongoDB.

## Features

### Authentication
- ✅ JWT-based authentication
- ✅ User registration and login
- ✅ Password hashing with bcrypt
- ✅ Protected routes with auth middleware
- ✅ Role-based access control (Admin, Sales User)

### Leads Management
- ✅ Leads CRUD operations
- ✅ Advanced filters and search
- ✅ Pagination
- ✅ CSV export
- ✅ RBAC enforcement for lead ownership

### Reliability
- ✅ Centralized error handling
- ✅ Zod validation
- ✅ TypeScript strict mode
- ✅ Environment variables management
- ✅ Docker support for backend and MongoDB

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **Environment**: dotenv

## Project Structure

```
backend/
├── src/
│   ├── config/              # Configuration files
│   ├── controllers/         # Request handlers
│   ├── interfaces/          # TypeScript interfaces
│   ├── middleware/          # Express middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── utils/               # Utility functions
│   ├── validators/          # Zod schemas
│   ├── app.ts               # Express app setup
│   └── server.ts            # Server entry point
├── Dockerfile
├── .dockerignore
├── .env.example
├── package.json
└── tsconfig.json
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Docker Desktop (optional, for containerized deployment)
- npm or yarn

### Local Installation

1. **Navigate to backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

4. **Edit `.env`**
```env
MONGODB_URI=mongodb://localhost:27017/smart_leads
JWT_SECRET=your_32_char_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
DEFAULT_PAGE_LIMIT=10
```

5. **Run the server**
```bash
npm run dev
```

### Docker Run

From the project root:
```bash
docker compose up --build
```

This starts:
- `backend` on `http://localhost:5000`
- `mongodb` on `localhost:27017`

## API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Leads
- `GET /api/leads`
- `POST /api/leads`
- `GET /api/leads/:id`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`
- `POST /api/leads/export/csv`

### Filters and Pagination
Query parameters for `GET /api/leads`:
- `status=new | contacted | qualified | lost`
- `source=website | instagram | referral`
- `search=<name or email text>`
- `sortBy=latest | oldest`
- `page=1`
- `limit=10`

Example:
```bash
curl -X GET "http://localhost:5000/api/leads?status=qualified&source=instagram&search=rahul&sortBy=latest&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### CSV Export
```bash
curl -X POST http://localhost:5000/api/leads/export/csv \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "qualified",
    "source": "instagram",
    "search": "rahul"
  }'
```

## Error Handling

All errors return a consistent format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

Status codes:
- `200` - Success
- `201` - Created
- `400` - Validation error
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found
- `500` - Server error

## Development Notes

- All async controllers wrapped with `asyncHandler`
- Validation occurs before business logic
- Errors automatically pass to the centralized handler
- JWT tokens expire in 7 days
- Passwords are hashed with 10 salt rounds
- Database connection is required before the server starts
- Sales users can only access leads assigned to them
- Admin users can manage all leads

## Troubleshooting

**MongoDB connection failed**
- Check `MONGODB_URI` in `.env`
- Ensure MongoDB is running or Docker is up
- Verify network access if using Atlas

**Port already in use**
- Change `PORT` in `.env`
- Or stop the existing process

**JWT token invalid**
- Ensure `JWT_SECRET` matches the running backend
- Token format must be `Bearer <token>`

## Roadmap

- Frontend dashboard implementation
- Frontend auth and protected routes
- End-to-end Docker setup with frontend
- Deployment documentation

---

**Status**: Phase 4 - Backend hardening and operational readiness ✅
