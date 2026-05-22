# Smart Leads Dashboard - Backend

Production-grade backend API for Smart Leads Dashboard built with Node.js, Express, TypeScript, and MongoDB.

## Features (Phase 1 - Authentication)

✅ JWT-based authentication
✅ User registration and login
✅ Password hashing with bcrypt
✅ Protected routes with auth middleware
✅ Role-based access control (Admin, Sales User)
✅ Centralized error handling
✅ Zod validation
✅ TypeScript strict mode
✅ Environment variables management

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
├── .env.example             # Environment template
├── package.json
└── tsconfig.json
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone and navigate to backend**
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

Edit `.env` with your values:
```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/smart_leads
JWT_SECRET=your_32_char_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Build for production**:
```bash
npm run build
```

**Start production**:
```bash
npm start
```

**With docker**:
```bash
docker-compose up
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Health Check

- `GET /health` - Server health status

## Authentication Flow

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "sales_user"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sales_user",
      "isActive": true,
      "createdAt": "2024-...",
      "updatedAt": "2024-..."
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Protected Route Example
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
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

## Next Features (Coming)

Phase 2:
- ✏️ Leads CRUD operations
- ✏️ Advanced filtering and search
- ✏️ Pagination
- ✏️ CSV export

Phase 3:
- ✏️ Dashboard UI (Frontend)
- ✏️ Frontend authentication
- ✏️ Leads management interface
- ✏️ Docker orchestration

## Development Notes

- All async controllers wrapped with `asyncHandler`
- Validation done before business logic
- Errors automatically caught and passed to error handler
- JWT tokens expire in 7 days
- Passwords hashed with 10 salt rounds
- Database connection required before server starts

## Troubleshooting

**MongoDB connection failed**
- Check MONGODB_URI in .env
- Ensure MongoDB is running
- Verify network access if using Atlas

**Port already in use**
- Change PORT in .env
- Or kill existing process: `lsof -i :5000`

**JWT token invalid**
- Ensure JWT_SECRET matches on backend
- Token format: `Bearer <token>`
- Tokens expire after 7 days

## Next Steps

After authentication is working:
1. Create leads service and controller
2. Implement leads routes
3. Add advanced filtering logic
4. Implement pagination
5. Add CSV export feature
6. Build frontend integration

---

**Status**: Phase 1 - Authentication ✅
