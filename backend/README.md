# HealthMate Backend API

A complete backend API for the HealthMate web application built with Node.js, Express, and MongoDB.

## Features

- 🔐 User Authentication (JWT-based)
- 📄 Medical Report Management
- 🤖 AI Integration (Gemini API ready)
- 🔒 Secure Password Hashing
- 📁 File Upload Support
- 🌐 CORS Enabled

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Multer** - File uploads
- **CORS** - Cross-origin requests

## Installation

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Setup**
   - Copy `.env.example` to `.env`
   - Update the environment variables:
     ```
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/healthmate
     JWT_SECRET=your_super_secret_jwt_key_here
     FRONTEND_URL=http://localhost:3000
     ```

3. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Default connection: `mongodb://localhost:27017`

4. **Run the Server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Reports
- `POST /api/reports/upload` - Upload medical report
- `GET /api/reports/all` - Get all user reports (protected)
- `GET /api/reports/:id` - Get single report (protected)

### AI Analysis
- `POST /api/ai/analyze` - Analyze report with AI (protected)

## Testing the API

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. User Registration
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. User Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 4. Upload Report (with token)
```bash
curl -X POST http://localhost:5000/api/reports/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "report=@/path/to/your/report.pdf" \
  -F "title=Blood Test Report" \
  -F "description=Annual blood test results"
```

## File Structure

```
backend/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── config/
│   └── db.js             # Database connection
├── models/
│   ├── User.js           # User model
│   └── Report.js         # Report model
├── controllers/
│   ├── authController.js # Authentication logic
│   └── reportController.js # Report management
├── routes/
│   ├── authRoutes.js     # Authentication routes
│   └── reportRoutes.js   # Report routes
├── middleware/
│   └── authMiddleware.js # JWT authentication
└── uploads/              # Uploaded files (auto-created)
```

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected routes
- ✅ File type validation
- ✅ File size limits
- ✅ CORS configuration

## Development

- The server runs on `http://localhost:5000`
- API base URL: `http://localhost:5000/api`
- Uploads are stored in `backend/uploads/`
- Use `npm run dev` for development with auto-restart

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure proper MongoDB connection string
4. Set up file storage (consider cloud storage)
5. Configure CORS for your frontend domain

