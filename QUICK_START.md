# Doctor App - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js v14+ installed
- MongoDB running locally or connection string available
- Git (optional)

### Step 1: Backend Setup (Terminal 1)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env and update values
cp .env.example .env

# Start MongoDB (if running locally)
# mongod

# Start backend server
npm start
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

### Step 2: Frontend Setup (Terminal 2)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Expected output:
```
  VITE v... dev server running at:
  ➜  Local:   http://localhost:5173/
```

### Step 3: Access Application

Open your browser and navigate to:
```
http://localhost:5173
```

Navigate to the **Doctors List** page to start testing!

---

## ✅ Testing the Integration

### Create a Doctor

1. Fill the form at the top with:
   - Name: "Dr. John Doe"
   - Specialization: "Cardiologist"
   - Days: "Mon,Wed,Fri"
   - Time: "09:00 - 13:00"
   - Rating: "4.8"
   - Bio: "Experienced cardiologist..."

2. Click **"Add Doctor"**
3. Doctor appears in grid below

### Make an Appointment

1. Click **"Make Appointment"** on any doctor card
2. Fill in:
   - Patient Name
   - Patient Email
   - Date
   - Time
   - Notes (optional)
3. Click **"Confirm"**

### Edit Doctor

1. Click **"Edit"** on any doctor card
2. Modify the form
3. Click **"Update Doctor"**

### Delete Doctor

1. Click **"Delete"** on any doctor card
2. Confirm deletion

---

## 📊 Data Persistence

All data is now stored in MongoDB:
- Doctors data persists across sessions
- Appointments linked to doctors
- Automatic timestamps for tracking

---

## 🐛 Troubleshooting

### Backend not starting?
```bash
# Check if port 5000 is in use
# Kill the process or use different port in .env
```

### MongoDB connection error?
```bash
# Ensure MongoDB is running
mongod

# Or check MONGO_URI in .env
```

### CORS errors?
- Frontend should run on `http://localhost:5173`
- Backend on `http://localhost:5000`
- Already configured in both files

### Data not showing?
1. Check browser DevTools → Network tab
2. Check backend console for errors
3. Ensure MongoDB database has data

---

## 📁 Project Structure

```
Doctor-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── main.jsx
│   └── package.json
└── API_INTEGRATION_GUIDE.md
```

---

## 📚 API Endpoints Summary

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create doctor
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `GET /api/appointments/doctor/:doctorId` - Get by doctor
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `PUT /api/appointments/:id/status` - Update status
- `DELETE /api/appointments/:id` - Delete appointment

---

## 🎯 Next Steps

1. ✅ Test all CRUD operations
2. ✅ Try different API endpoints with Postman/curl
3. ✅ Check browser DevTools for network requests
4. ✅ Review backend logs for API calls
5. ✅ Deploy to production when ready

---

## 📝 Notes

- All timestamps are UTC
- Ratings are 0-5 scale
- Appointment status: pending, approved, rejected
- Patient email is required for appointments
- Doctor fields: name, specialization, availableDays, availableTime, bio, rating

---

## ❓ Need Help?

Check these files:
- `API_INTEGRATION_GUIDE.md` - Detailed API documentation
- Backend console - Error messages
- Browser console (F12) - Frontend errors
- Network tab - HTTP requests/responses

Enjoy! 🎉
