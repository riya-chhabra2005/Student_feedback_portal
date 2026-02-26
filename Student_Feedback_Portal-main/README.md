# Student Feedback Portal

A full-stack web application for managing student feedback with role-based access control.

## Features
- Admin can view all feedbacks
- Teachers can view their subject feedbacks with statistics
- Students can submit feedback to teachers

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, Tailwind CSS
- **Authentication**: JWT

## Installation

### Backend Setup
```bash
cd backend
npm install
# Create .env file with your MongoDB URI
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Environment Variables
Create a `.env` file in the backend folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-feedback-portal
JWT_SECRET=your-secret-key
```

## License
MIT