# Smart Leads Dashboard

A production-grade full-stack MERN application for managing leads with advanced filtering, pagination, and role-based access control.

## 📋 Project Structure

```
Smart Leads Dashboard/
├── backend/              # Node.js + Express + TypeScript + MongoDB
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env
│   ├── .env.example
│   └── README.md
├── frontend/             # React + TypeScript + TailwindCSS (Coming soon)
│   ├── src/
│   ├── package.json
│   └── README.md
└── docker-compose.yml    # Docker orchestration
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- Docker (optional)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup (Coming Soon)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## 📦 Tech Stack

### Backend
- Node.js + Express.js
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Zod for validation

### Frontend (Coming Soon)
- React.js
- TypeScript
- TailwindCSS
- React Router
- Axios
- React Hook Form + Zod

## ✨ Features

### Phase 1 - Authentication ✅
- User registration
- User login
- JWT token management
- Password hashing
- Protected routes
- Role-based access control (Admin, Sales User)

### Phase 2 - Leads Management (In Progress)
- CRUD operations for leads
- Advanced filtering (Status, Source)
- Search functionality
- Pagination (10 per page)
- CSV export
- Role-based permissions

### Phase 3 - Frontend & Deployment
- React dashboard UI
- Responsive design
- Dark mode support
- Docker deployment
- Cloud deployment (Vercel, Render, MongoDB Atlas)

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Leads Endpoints (Coming)
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `POST /api/leads/export/csv` - Export to CSV

## 🔄 Git Workflow

Each feature set is committed separately:

1. **Phase 1**: Authentication system
2. **Phase 2**: Leads CRUD + Filtering
3. **Phase 3**: Pagination + CSV Export
4. **Phase 4**: Frontend UI
5. **Phase 5**: Docker + Deployment

Check commit history for detailed implementation progress.

## 🐳 Docker Setup (Coming)

```bash
docker-compose up
```

Starts:
- MongoDB on port 27017
- Backend API on port 5000
- Frontend app on port 3000

## 📖 Documentation

- [Backend README](./backend/README.md) - Backend setup and API docs
- [Frontend README](./frontend/README.md) - Frontend setup (coming soon)

## 🎯 Development Status

| Phase | Feature | Status |
|-------|---------|--------|
| 1 | Authentication | ✅ Complete |
| 2 | Leads CRUD | 🔄 In Progress |
| 2 | Filtering & Search | ⏳ Pending |
| 2 | Pagination | ⏳ Pending |
| 2 | CSV Export | ⏳ Pending |
| 3 | Frontend UI | ⏳ Pending |
| 4 | Docker Setup | ⏳ Pending |
| 5 | Deployment | ⏳ Pending |

## 💡 Next Steps

1. ✅ Git repo initialized
2. ✅ Backend project structure created
3. ✅ Authentication system implemented
4. 🔄 Install dependencies
5. 🔄 Test authentication endpoints
6. ⏳ Implement leads CRUD
7. ⏳ Add filtering and search
8. ⏳ Implement pagination
9. ⏳ Build frontend

## 📝 License

MIT

---

**Last Updated**: May 22, 2026
