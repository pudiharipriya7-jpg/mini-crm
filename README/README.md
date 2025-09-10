# Mini CRM - Dev Innovations Labs Assignment (Example)

## Backend
Folder: backend

1. Copy `.env.example` to `.env` and fill in `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:
   cd backend
   npm install
3. Start server (dev):
   npm run dev
   Server runs on http://localhost:5000

API base: http://localhost:5000/api
Endpoints:
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- POST /api/customers (auth)
- GET /api/customers?page=1&limit=10&search=
- GET /api/customers/:id
- PUT /api/customers/:id
- DELETE /api/customers/:id
- POST /api/customers/:id/leads
- PUT /api/customers/:id/leads/:leadId
- DELETE /api/customers/:id/leads/:leadId

## Frontend
Folder: frontend

1. Configure API base (optional): create `.env` with REACT_APP_API_BASE=http://localhost:5000/api
2. Install:
   cd frontend
   npm install
3. Start:
   npm start
   App runs on http://localhost:3000

## Notes
- This is a minimal functional implementation. Add role-based access, validation libraries, tests, and deploy to get bonus points.
