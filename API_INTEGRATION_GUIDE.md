# Doctor App - Real-time API Integration Guide

## Overview
This document details the complete API integration for the Doctor App, converting the DoctorsList page from static to fully dynamic with real-time backend connectivity.

---

## Database Models Updates

### 1. Doctor Model (`backend/src/models/Doctor.js`)
**Added Fields:**
- `bio` (String, default: ""): Doctor's biography
- `rating` (Number, default: 4.5, range: 0-5): Doctor's rating
- `profileImage` (String): URL to profile image (optional)

**Schema:**
```javascript
{
  name: String (required),
  specialization: String (required),
  availableDays: [String] (e.g., ["Mon", "Wed"]),
  availableTime: String (required, e.g., "10:00-14:00"),
  bio: String,
  rating: Number,
  profileImage: String,
  timestamps: true
}
```

### 2. Appointment Model (`backend/src/models/Appointment.js`)
**Added Fields:**
- `notes` (String, default: ""): Additional appointment notes
- `status` (String, enum: ["pending", "approved", "rejected"], default: "pending")
- `updatedAt` (Date): Track updates

**Schema:**
```javascript
{
  doctor: ObjectId (ref: Doctor, required),
  patientName: String (required),
  patientEmail: String (required),
  date: String (required),
  time: String (required),
  notes: String,
  status: String (enum),
  createdAt: Date,
  updatedAt: Date
}
```

---

## Backend API Endpoints

### Doctor Endpoints

#### 1. Create Doctor
```
POST /api/doctors
Content-Type: application/json

Request Body:
{
  "name": "Dr. John Doe",
  "specialization": "Cardiologist",
  "availableDays": ["Mon", "Wed", "Fri"],
  "availableTime": "09:00 - 13:00",
  "bio": "Experienced cardiologist...",
  "rating": 4.8
}

Response: 201 Created
{
  "_id": "ObjectId",
  "name": "Dr. John Doe",
  "specialization": "Cardiologist",
  "availableDays": ["Mon", "Wed", "Fri"],
  "availableTime": "09:00 - 13:00",
  "bio": "Experienced cardiologist...",
  "rating": 4.8,
  "createdAt": "2025-11-25T...",
  "updatedAt": "2025-11-25T..."
}
```

#### 2. Get All Doctors
```
GET /api/doctors

Response: 200 OK
[
  { doctor object 1 },
  { doctor object 2 },
  ...
]
```

#### 3. Get Doctor by ID
```
GET /api/doctors/:id

Response: 200 OK
{ doctor object }
```

#### 4. Update Doctor
```
PUT /api/doctors/:id
Content-Type: application/json

Request Body:
{
  "name": "Updated Name",
  "rating": 4.9,
  ...
}

Response: 200 OK
{ updated doctor object }
```

#### 5. Delete Doctor
```
DELETE /api/doctors/:id

Response: 200 OK
{ "msg": "Doctor deleted successfully" }
```

### Appointment Endpoints

#### 1. Create Appointment
```
POST /api/appointments
Content-Type: application/json

Request Body:
{
  "doctor": "doctor_id",
  "patientName": "John Smith",
  "patientEmail": "john@example.com",
  "date": "2025-12-01",
  "time": "10:30",
  "notes": "Annual checkup"
}

Response: 201 Created
{
  "_id": "ObjectId",
  "doctor": { doctor object },
  "patientName": "John Smith",
  "patientEmail": "john@example.com",
  "date": "2025-12-01",
  "time": "10:30",
  "notes": "Annual checkup",
  "status": "pending",
  "createdAt": "2025-11-25T...",
  "updatedAt": "2025-11-25T..."
}
```

#### 2. Get All Appointments
```
GET /api/appointments

Response: 200 OK
[ appointment objects... ]
```

#### 3. Get Appointments by Doctor
```
GET /api/appointments/doctor/:doctorId

Response: 200 OK
[ appointment objects for this doctor... ]
```

#### 4. Get Appointment by ID
```
GET /api/appointments/:id

Response: 200 OK
{ appointment object }
```

#### 5. Update Appointment Status
```
PUT /api/appointments/:id/status
Content-Type: application/json

Request Body:
{ "status": "approved" } // or "pending" or "rejected"

Response: 200 OK
{ updated appointment object }
```

#### 6. Update Full Appointment
```
PUT /api/appointments/:id
Content-Type: application/json

Request Body:
{
  "patientName": "Updated Name",
  "date": "2025-12-02",
  "time": "11:00",
  "notes": "Updated notes",
  "status": "approved"
}

Response: 200 OK
{ updated appointment object }
```

#### 7. Delete Appointment
```
DELETE /api/appointments/:id

Response: 200 OK
{ "msg": "Appointment deleted successfully" }
```

---

## Frontend Integration

### AppointmentContext Updates (`frontend/src/context/AppointmentContext.jsx`)

**New Features:**
- API endpoint integration with `http://localhost:5000/api`
- Loading and error state management
- Async CRUD operations
- All operations now persist to MongoDB

**Available Methods:**
```javascript
{
  appointments,           // Current appointments array
  loading,               // Boolean: loading state
  error,                 // String: error message or null
  fetchAppointments(),   // Async: fetch all appointments
  fetchAppointmentsByDoctor(doctorId), // Async: fetch by doctor
  addAppointment(data),  // Async: create new appointment
  updateAppointmentStatus(id, status), // Async: update status
  deleteAppointment(id), // Async: delete appointment
  getAppointmentsByDoctor(doctorId) // Local helper: filter appointments
}
```

### DoctorsList Component Updates (`frontend/src/pages/DoctorsList.jsx`)

**Key Changes:**
1. **Removed static data** - Now fetches from `/api/doctors`
2. **Added API integration:**
   - Create: POST to `/api/doctors`
   - Update: PUT to `/api/doctors/:id`
   - Delete: DELETE to `/api/doctors/:id`
   - Read: GET from `/api/doctors`

3. **Added state management:**
   - `loading`: Page loading state
   - `error`: Error display
   - `formLoading`: Form submission state
   - `appointmentLoading`: Appointment creation state

4. **Enhanced features:**
   - Patient email field in appointment form
   - Loading indicators on buttons
   - Error handling with user feedback
   - Empty state messaging
   - Real-time data sync with backend

**New Form Fields:**
- Patient Email (required for appointments)

---

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB database running
- Backend server running on `http://localhost:5000`
- Frontend development server running on `http://localhost:5173`

### Backend Setup

1. **Install dependencies:**
```bash
cd backend
npm install
```

2. **Create `.env` file:**
```
MONGO_URI=mongodb://localhost:27017/doctor-app
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

3. **Start the server:**
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Start development server:**
```bash
npm run dev
```

The app will run on `http://localhost:5173`

---

## Testing the Integration

### 1. Test Doctor CRUD

**Create Doctor:**
```bash
curl -X POST http://localhost:5000/api/doctors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Sarah Wilson",
    "specialization": "Neurologist",
    "availableDays": ["Mon", "Tue", "Wed"],
    "availableTime": "08:00 - 12:00",
    "bio": "Specialist in neurological disorders",
    "rating": 4.7
  }'
```

**Get All Doctors:**
```bash
curl http://localhost:5000/api/doctors
```

### 2. Test Appointment CRUD

**Create Appointment:**
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "doctor": "<doctor_id_from_above>",
    "patientName": "Jane Doe",
    "patientEmail": "jane@example.com",
    "date": "2025-12-05",
    "time": "10:00",
    "notes": "Initial consultation"
  }'
```

**Get All Appointments:**
```bash
curl http://localhost:5000/api/appointments
```

### 3. Test Frontend Integration

1. Navigate to the Doctors List page
2. Add a new doctor using the form
3. Edit an existing doctor
4. Make an appointment with a doctor
5. Check that data persists after page refresh
6. View doctor profile and see appointments

---

## Error Handling

### Common Errors and Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| Connection refused on port 5000 | Backend not running | Start backend: `npm start` |
| CORS error | Frontend-backend mismatch | Ensure CORS configured: `http://localhost:5173` |
| MongoDB connection error | Database not running | Start MongoDB service |
| 404 Not Found | Invalid doctor/appointment ID | Verify IDs exist in database |
| Validation error | Missing required fields | Check API request format |

---

## Performance Notes

- Doctors list sorted by creation date (newest first)
- Appointments loaded with doctor details populated
- Optimized fetch operations with proper error handling
- Loading states prevent multiple concurrent requests

---

## Future Enhancements

1. **Authentication:** Add JWT token verification
2. **Pagination:** Implement pagination for large datasets
3. **Search & Filter:** Add search/filter capabilities
4. **Real-time Updates:** Implement WebSocket for live updates
5. **Image Uploads:** Support doctor profile images
6. **Scheduling:** Advanced appointment scheduling
7. **Notifications:** Email/SMS notifications for appointments

---

## Troubleshooting

### Frontend not connecting to backend
- Check if backend is running on port 5000
- Verify CORS origin is correct
- Check browser console for detailed errors

### Data not persisting
- Ensure MongoDB is running
- Check `.env` file has correct `MONGO_URI`
- Check backend console for database errors

### API returns 500 errors
- Check backend console logs
- Verify request body matches schema
- Check database connection

---

## File Structure Summary

```
backend/
├── src/
│   ├── models/
│   │   ├── Doctor.js (updated)
│   │   └── Appointment.js (updated)
│   ├── routes/
│   │   ├── doctor.js (enhanced)
│   │   └── appointment.js (enhanced)
│   └── index.js

frontend/
└── src/
    ├── context/
    │   └── AppointmentContext.jsx (updated)
    └── pages/
        └── DoctorsList.jsx (converted to dynamic)
```

---

## Support

For issues or questions, check:
1. Backend logs: Terminal where backend is running
2. Frontend logs: Browser Developer Console
3. Database logs: MongoDB console
4. Network tab: Check API requests/responses
