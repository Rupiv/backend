# ASAP Kerala LMS Backend

Complete backend server for ASAP Kerala Learning Management System with authentication, authorization, and all necessary APIs.

## Features

✅ **User Management**
- Student registration & login
- Admin & mentor account management
- Role-based access control (Student, Admin, Trainer, Mentor)
- User profile management
- Account status management

✅ **Courses & Learning**
- Course creation & management
- Student enrollment
- Course progress tracking
- Assignment creation & submission
- Assignment grading

✅ **Tests & Assessment**
- MCQ test creation
- Test submission & scoring
- Automated coin allocation
- Certificate issuance
- Leaderboard rankings
- Result tracking

✅ **Skill Coins & Gamification**
- Coin wallet system
- Coin transactions tracking
- Reward catalog management
- Reward redemption

✅ **Internships & Placements**
- Internship postings
- Placement opportunities
- Application management
- Status tracking

✅ **Community & Support**
- Forum discussion threads
- Doubt raising & resolution
- Mentor-student interaction
- Priority-based doubt assignment

✅ **Admin Dashboard**
- User management
- Attendance tracking
- Statistics & analytics
- Reward creation

---

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: Bcrypt

---

## Installation & Setup

### 1. Prerequisites
- Node.js v18+ 
- MongoDB (local or Atlas)
- npm or yarn

### 2. Clone & Install

```bash
cd backend
npm install
```

### 3. Environment Configuration

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/asap-kerala-lms
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/asap-kerala-lms

# JWT
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d

# Admin Credentials
ADMIN_EMAIL=admin@asapkerala.gov.in
ADMIN_PASSWORD=admin123

# CORS
CORS_ORIGIN=http://localhost:5173

# Optional: OpenAI
OPENAI_API_KEY=your_openai_key_here
```

### 4. Start the Server

**Development (with hot reload):**
```bash
npm run dev
```

**Production:**
```bash
npm run build
npm start
```

Server will run on `http://localhost:5000`

---

## API Endpoints

### Authentication

```
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # Login user
GET    /api/auth/profile       # Get user profile (protected)
PUT    /api/auth/profile       # Update user profile (protected)
```

### Courses

```
GET    /api/courses            # Get all active courses
POST   /api/courses            # Create course (admin)
GET    /api/courses/:id        # Get course by ID
PUT    /api/courses/:id        # Update course (admin)
DELETE /api/courses/:id        # Delete course (admin)
POST   /api/courses/:id/enroll # Enroll in course (student)
GET    /api/courses/student/enrollments # Get my enrollments (student)
```

### Assignments

```
POST   /api/admin/assignments                    # Create assignment (admin)
GET    /api/admin/assignments/course/:courseId   # Get course assignments
POST   /api/admin/assignments/submit             # Submit assignment (student)
GET    /api/admin/assignments/my-submissions     # Get my submissions (student)
POST   /api/admin/assignments/submissions/:id/grade # Grade submission (mentor)
```

### Tests & Results

```
GET    /api/tests              # Get tests by course
GET    /api/tests/:id          # Get test details
POST   /api/tests              # Create test (admin)
POST   /api/tests/:id/submit   # Submit test (student)
GET    /api/tests/student/results # Get my test results (student)
GET    /api/tests/leaderboard  # Get leaderboard
```

### Skill Coins & Rewards

```
GET    /api/coins/wallet                  # Get wallet balance (student)
POST   /api/coins/add                     # Add coins (admin)
POST   /api/coins/redeem                  # Redeem reward (student)
GET    /api/coins/transactions            # Get coin history (student)
GET    /api/coins/rewards                 # Get available rewards
GET    /api/coins/redemptions             # Get redemption history (student)
```

### Internships

```
GET    /api/opportunities/internships                    # List internships
POST   /api/opportunities/internships                    # Post internship (admin)
POST   /api/opportunities/internships/apply             # Apply for internship (student)
GET    /api/opportunities/internships/my-applications   # Get my applications (student)
```

### Placements

```
GET    /api/opportunities/placements                    # List placements
POST   /api/opportunities/placements                    # Post placement (admin)
POST   /api/opportunities/placements/apply             # Apply for placement (student)
GET    /api/opportunities/placements/my-applications   # Get my applications (student)
```

### Forum & Community

```
GET    /api/community/threads                      # Get forum threads
POST   /api/community/threads                      # Create thread (student)
GET    /api/community/threads/:id                  # Get thread details
POST   /api/community/threads/:threadId/reply      # Add reply (student)

POST   /api/community/doubts                       # Raise doubt (student)
GET    /api/community/doubts                       # Get my doubts (student)
POST   /api/community/doubts/:doubtId/reply        # Reply to doubt (mentor)
GET    /api/community/doubts/unresolved            # Get unresolved doubts (admin/mentor)
```

### Admin

```
GET    /api/admin/users                      # Get all users
PUT    /api/admin/users/:userId/status       # Update user status
POST   /api/admin/rewards                    # Create reward
PUT    /api/admin/rewards/:rewardId          # Update reward
POST   /api/admin/attendance                 # Mark attendance
GET    /api/admin/attendance                 # Get attendance report
GET    /api/admin/stats                      # Get dashboard stats
```

---

## Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

**Example request:**
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..." \
     http://localhost:5000/api/auth/profile
```

---

## Database Models

### User
- id, name, email, password (hashed), phone, role, status, college, specialization, profileImage

### Course
- id, title, description, sector, mode, duration, fee, mentors, createdBy, nsqfLevel, status

### Enrollment
- id, studentId, courseId, status, enrolledAt, progress, completedAt

### Test
- id, courseId, title, subject, duration, totalMarks, passingMarks, questions[], createdBy

### TestResult
- id, testId, studentId, score, correctAnswers, passed, coinsEarned, certificateIssued

### SkillCoin
- id, studentId, balance

### CoinTransaction
- id, studentId, amount, type (earn/redeem), activity, source, balanceAfter

### Assignment
- id, courseId, title, description, maxMarks, dueDate, createdBy, status

### AssignmentSubmission
- id, assignmentId, studentId, fileUrl, marks, feedback, status

### Internship / Placement
- id, companyName, position, description, salary/stipend, location, requirements, status

### InternshipApplication / PlacementApplication
- id, internshipId/placementId, studentId, status, appliedAt

### ForumThread
- id, title, content, category, createdBy, replies[], viewCount, replyCount, status

### Doubt
- id, studentId, courseId, topic, question, priority, assignedTo, reply, status

### Certificate
- id, studentId, courseId, certificateId, issuedAt, verificationCode

### Reward
- id, title, description, costInCoins, type, value, quantity, status

### Attendance
- id, studentId, courseId, date, status (present/absent/late)

---

## Default Admin Credentials

```
Email: admin@asapkerala.gov.in
Password: admin123
```

⚠️ **Change these in production!**

---

## Development

### Run Tests
```bash
npm test
```

### Format Code
```bash
npm run format
```

### Lint Code
```bash
npm run lint
```

---

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts         # MongoDB connection
│   ├── controllers/            # Business logic
│   │   ├── authController.ts
│   │   ├── courseController.ts
│   │   ├── testController.ts
│   │   ├── skillCoinController.ts
│   │   ├── assignmentController.ts
│   │   ├── placementController.ts
│   │   ├── forumController.ts
│   │   └── adminController.ts
│   ├── middleware/             # Express middleware
│   │   ├── auth.ts             # JWT verification
│   │   └── errorHandler.ts     # Error handling
│   ├── models/                 # Mongoose schemas
│   │   ├── User.ts
│   │   ├── Course.ts
│   │   ├── Enrollment.ts
│   │   ├── Test.ts
│   │   ├── TestResult.ts
│   │   ├── SkillCoin.ts
│   │   ├── Assignment.ts
│   │   ├── Placement.ts
│   │   ├── Forum.ts
│   │   ├── Reward.ts
│   │   └── index.ts
│   ├── routes/                 # API routes
│   │   ├── auth.ts
│   │   ├── courses.ts
│   │   ├── tests.ts
│   │   ├── skillCoins.ts
│   │   ├── placements.ts
│   │   ├── forum.ts
│   │   └── admin.ts
│   ├── utils/
│   │   └── helpers.ts          # Utility functions
│   └── index.ts                # Main server file
├── .env.example                # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

---

## Common Issues & Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`mongod`)
- Check `MONGODB_URI` in `.env`
- For MongoDB Atlas, add your IP to whitelist

### JWT Errors
- Token expired: Login again
- Invalid token: Check Bearer token format
- Missing token: Add Authorization header

### CORS Errors
- Verify `CORS_ORIGIN` in `.env` matches frontend URL
- Check headers in requests

---

## Security Best Practices

1. ✅ Change JWT_SECRET in production
2. ✅ Use strong ADMIN_PASSWORD
3. ✅ Enable MongoDB authentication
4. ✅ Use HTTPS in production
5. ✅ Set proper CORS_ORIGIN
6. ✅ Implement rate limiting
7. ✅ Add input validation
8. ✅ Keep dependencies updated

---

## Frontend Integration

Frontend expects these environment variables:

```javascript
VITE_API_BASE_URL=http://localhost:5000/api
```

Example API call from frontend:

```typescript
const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
const data = await response.json();
localStorage.setItem('token', data.token);
```

---

## Support

For issues or feature requests, please create an issue in the repository.

---

## License

MIT License - Feel free to use this project
