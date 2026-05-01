# Quick Reference & Common Commands

## 🚀 Installation & Running

### One-Time Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env with MongoDB URI (local or Atlas)
```

### Start Development Server
```bash
npm run dev
# Server runs on http://localhost:5000
```

### Build for Production
```bash
npm run build
npm start
```

### Linting & Formatting
```bash
npm run lint        # Check code style
npm run format      # Auto-format code
```

---

## 🧪 Testing API Endpoints

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Register Student
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@student.asap",
    "password": "password123",
    "phone": "9895001001",
    "college": "CET Trivandrum",
    "role": "student"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@student.asap",
    "password": "password123"
  }'
```

Save the returned token:
```bash
export TOKEN="eyJhbGciOiJIUzI1NiIs..."
```

### 4. Get Profile (Requires Token)
```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/auth/profile
```

### 5. Get All Courses
```bash
curl http://localhost:5000/api/courses
```

### 6. Get Course by ID
```bash
curl http://localhost:5000/api/courses/{courseId}
```

### 7. Enroll in Course
```bash
curl -X POST http://localhost:5000/api/courses/{courseId}/enroll \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "courseId": "{courseId}"
  }'
```

### 8. Get My Enrollments
```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/courses/student/enrollments
```

### 9. Create Course (Admin)
```bash
export ADMIN_TOKEN="admin_token_here"

curl -X POST http://localhost:5000/api/courses \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Frontend Engineering",
    "description": "Learn React, TypeScript, and Tailwind",
    "sector": "IT",
    "mode": "Online",
    "duration": "8 weeks",
    "fee": 5000,
    "nsqfLevel": 5
  }'
```

### 10. Get Skill Coin Wallet
```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/coins/wallet
```

### 11. Get All Forum Threads
```bash
curl http://localhost:5000/api/community/threads
```

### 12. Create Forum Thread
```bash
curl -X POST http://localhost:5000/api/community/threads \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React projects for placement",
    "content": "Can anyone suggest good React projects?",
    "category": "React Frontend"
  }'
```

### 13. Get Internships
```bash
curl http://localhost:5000/api/opportunities/internships
```

### 14. Get Placements
```bash
curl http://localhost:5000/api/opportunities/placements
```

### 15. Get Admin Stats
```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" \
  http://localhost:5000/api/admin/stats
```

---

## 🔑 Environment Variables Reference

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/asap-kerala-lms
# OR
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/asap-kerala-lms

# JWT
JWT_SECRET=your_random_secret_key_min_32_chars
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# Admin Default
ADMIN_EMAIL=admin@asapkerala.gov.in
ADMIN_PASSWORD=admin123
```

---

## 🗄️ MongoDB Setup

### Local MongoDB
```bash
# Windows with MongoDB Community
mongod

# Verify connection
mongo mongodb://localhost:27017/asap-kerala-lms
```

### MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Add to .env:
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/asap-kerala-lms?retryWrites=true&w=majority
```

---

## 📊 Collection Indexes

The application automatically creates these indexes:

```javascript
// User
email (unique)
role
status

// Course
title (unique)
sector
status

// Enrollment
studentId + courseId (unique)
status

// Test
courseId
subject
status

// TestResult
testId + studentId (unique)
passed
studentId

// CoinTransaction
studentId
type
createdAt

// SkillCoin
studentId (unique)

// ForumThread
category
createdBy
status

// Doubt
studentId
courseId
status
priority

// Internship/Placement
status

// Attendance
studentId + courseId + date (unique)
```

---

## 🔒 Authentication Flow

### Registration
```
POST /api/auth/register
→ Hash password with bcrypt
→ Create user in MongoDB
→ Create skill coin wallet
→ Generate JWT token
→ Return token + user data
```

### Login
```
POST /api/auth/login
→ Find user by email
→ Compare password with bcrypt
→ Generate JWT token
→ Return token + user data
```

### Protected Routes
```
Request with Authorization: Bearer {token}
→ Middleware extracts token
→ Verifies JWT signature
→ Extracts user data
→ Attaches to request.user
→ Continues to controller
```

---

## 📋 Role Permissions

### Student
- Register & Login
- View courses, enroll
- Submit tests & assignments
- View results
- Manage skill coins
- Create forum threads
- Raise doubts
- Apply for internships/placements
- View internship/placement applications

### Admin
- Full user management
- Create courses, tests, assignments
- Create internships, placements
- Manage rewards
- Mark attendance
- View statistics
- Update user status

### Trainer/Mentor
- Grade assignments
- Reply to doubts
- View unresolved doubts
- Track student progress

---

## 🐛 Common Issues & Solutions

### Issue: Cannot connect to MongoDB
```bash
# Solution: Start MongoDB
mongod

# OR check connection string in .env
MONGODB_URI=mongodb://localhost:27017/asap-kerala-lms
```

### Issue: Port 5000 already in use
```bash
# Solution: Change port in .env
PORT=5001
npm run dev
```

### Issue: Invalid token error
```bash
# Solution: 
# 1. Make sure token is in Authorization header
# 2. Use Bearer format: "Bearer {token}"
# 3. Token might be expired, login again
```

### Issue: CORS error in frontend
```bash
# Solution: Check CORS_ORIGIN in backend .env
CORS_ORIGIN=http://localhost:5173

# And check frontend is calling correct URL
VITE_API_BASE_URL=http://localhost:5000/api
```

### Issue: Module not found errors
```bash
# Solution: Reinstall dependencies
rm -rf node_modules
npm install
```

---

## 🚀 Production Deployment

### Before Deploying:
1. Change `NODE_ENV=production` in .env
2. Change `JWT_SECRET` to strong random string
3. Change `ADMIN_PASSWORD` 
4. Use MongoDB Atlas instead of local MongoDB
5. Set `CORS_ORIGIN` to frontend domain
6. Enable HTTPS/SSL

### Deploy to Heroku:
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create asap-kerala-lms-backend

# Add MongoDB Atlas URL
heroku config:set MONGODB_URI=mongodb+srv://...

# Deploy
git push heroku main
```

### Deploy to AWS/Azure/GCP:
1. Use appropriate deployment service
2. Set environment variables
3. Ensure MongoDB is accessible
4. Enable appropriate security groups
5. Monitor logs

---

## 📚 Useful Resources

- MongoDB Documentation: https://docs.mongodb.com/
- Express.js: https://expressjs.com/
- JWT: https://jwt.io/
- Mongoose: https://mongoosejs.com/
- TypeScript: https://www.typescriptlang.org/

---

## 💡 Tips

✅ Always include Content-Type header for POST/PUT requests
✅ Save token from login to localStorage in frontend
✅ Include token in Authorization header for protected routes
✅ Check server logs for detailed error messages
✅ Use MongoDB Compass to visualize database
✅ Test APIs with Postman before connecting frontend
✅ Keep sensitive data in .env file
✅ Never commit .env file to git

---

## ✨ You're All Set!

Your backend is ready to use. Start with:
```bash
npm install
npm run dev
```

Then test with the curl examples above!
