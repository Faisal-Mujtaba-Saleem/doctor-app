# Doctor App - System Architecture

## 🏗️ Overall System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE (React)                     │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  DoctorsList Component (Pages)                             │ │
│  │  - Doctor Grid View                                        │ │
│  │  - Add/Edit Doctor Form                                    │ │
│  │  - Doctor Profile Modal                                    │ │
│  │  - Appointment Modal                                       │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↓                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  AppointmentContext (State Management)                     │ │
│  │  - fetch/add/update/delete appointments                    │ │
│  │  - Loading & error states                                  │ │
│  │  - Data syncing                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↓                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  HTTP Client (Fetch API)                                   │ │
│  │  - REST API calls to backend                               │ │
│  │  - JSON request/response                                   │ │
│  │  - Error handling                                          │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTP
           (http://localhost:5173)
┌─────────────────────────────────────────────────────────────────┐
│                    NETWORK LAYER (REST API)                     │
│                    ↓ /api/doctors                               │
│                    ↓ /api/appointments                          │
└─────────────────────────────────────────────────────────────────┘
                              ↕
           (http://localhost:5000)
┌─────────────────────────────────────────────────────────────────┐
│                    SERVER SIDE (Node.js/Express)                │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Routes                                                     │ │
│  │  ┌─────────────────┐  ┌──────────────────────┐            │ │
│  │  │  doctor.js      │  │  appointment.js      │            │ │
│  │  │ - POST /        │  │ - POST /             │            │ │
│  │  │ - GET /         │  │ - GET /              │            │ │
│  │  │ - GET /:id      │  │ - GET /:id           │            │ │
│  │  │ - PUT /:id      │  │ - GET /doctor/:docId │            │ │
│  │  │ - DELETE /:id   │  │ - PUT /:id           │            │ │
│  │  │                 │  │ - PUT /:id/status    │            │ │
│  │  │                 │  │ - DELETE /:id        │            │ │
│  │  └─────────────────┘  └──────────────────────┘            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↓                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Middleware                                                 │ │
│  │  - CORS handling                                            │ │
│  │  - JSON parsing                                             │ │
│  │  - Error handling                                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↓                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Models (Mongoose)                                          │ │
│  │  ┌─────────────────┐  ┌──────────────────────┐            │ │
│  │  │  Doctor Schema  │  │ Appointment Schema   │            │ │
│  │  │ - name          │  │ - doctor (ref)       │            │ │
│  │  │ - specialization│  │ - patientName        │            │ │
│  │  │ - availableDays │  │ - patientEmail       │            │ │
│  │  │ - availableTime │  │ - date               │            │ │
│  │  │ - bio           │  │ - time               │            │ │
│  │  │ - rating        │  │ - notes              │            │ │
│  │  │ - timestamps    │  │ - status             │            │ │
│  │  │                 │  │ - timestamps         │            │ │
│  │  └─────────────────┘  └──────────────────────┘            │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕
           (MongoDB Connection - mongodb://localhost:27017)
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER (MongoDB)                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  doctor-app database                                        │ │
│  │  ┌─────────────────────┐  ┌──────────────────────────┐    │ │
│  │  │ doctors collection  │  │ appointments collection  │    │ │
│  │  │ - _id (ObjectId)    │  │ - _id (ObjectId)         │    │ │
│  │  │ - name              │  │ - doctor (ref)           │    │ │
│  │  │ - specialization    │  │ - patientName            │    │ │
│  │  │ - availableDays     │  │ - patientEmail           │    │ │
│  │  │ - availableTime     │  │ - date                   │    │ │
│  │  │ - bio               │  │ - time                   │    │ │
│  │  │ - rating            │  │ - notes                  │    │ │
│  │  │ - createdAt         │  │ - status                 │    │ │
│  │  │ - updatedAt         │  │ - createdAt              │    │ │
│  │  │                     │  │ - updatedAt              │    │ │
│  │  └─────────────────────┘  └──────────────────────────┘    │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📡 Data Flow Diagrams

### 1. Create Doctor Flow

```
┌──────────────────┐
│  User fills form │
│  and clicks "Add"│
└────────┬─────────┘
         ↓
┌─────────────────────────────────┐
│ handleAddOrUpdate() triggered    │
│ - Validate form data            │
│ - Build doctor object           │
└────────┬────────────────────────┘
         ↓
┌─────────────────────────────────┐
│ POST /api/doctors               │
│ - Content-Type: application/json│
│ - Body: doctor data             │
└────────┬────────────────────────┘
         ↓
┌─────────────────────────────────┐
│ Backend (Express Router)         │
│ - Validate required fields      │
│ - Create Doctor model           │
│ - Save to MongoDB               │
└────────┬────────────────────────┘
         ↓
┌─────────────────────────────────┐
│ Response 201 Created            │
│ - Return doctor object with _id │
└────────┬────────────────────────┘
         ↓
┌─────────────────────────────────┐
│ Frontend State Update            │
│ - Add to doctors array          │
│ - Update UI                     │
│ - Show success message          │
└─────────────────────────────────┘
```

### 2. Make Appointment Flow

```
┌──────────────────────────────────┐
│ User clicks "Make Appointment"   │
│ button on doctor card            │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ openAppointment(doctor)          │
│ - Set appointmentDoctor state    │
│ - Show modal                     │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ User fills appointment form:     │
│ - Patient Name                   │
│ - Patient Email                  │
│ - Date                           │
│ - Time                           │
│ - Notes (optional)               │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ submitAppointment()              │
│ - Validate form                  │
│ - Call addAppointment()          │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ POST /api/appointments           │
│ - doctor: doctor._id             │
│ - patientName, email, date, time │
│ - notes                          │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ Backend Processing:              │
│ 1. Verify doctor exists          │
│ 2. Create Appointment            │
│ 3. Save to MongoDB               │
│ 4. Populate doctor details       │
│ 5. Return appointment            │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ Response 201 Created             │
│ - Appointment with populated data│
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ Frontend Update:                 │
│ - Update appointments array      │
│ - Close modal                    │
│ - Show success message           │
│ - Doctor profile updates         │
└──────────────────────────────────┘
```

### 3. View Doctor Profile Flow

```
┌───────────────────────────┐
│ User clicks "View Profile"│
│ on doctor card            │
└────────┬──────────────────┘
         ↓
┌───────────────────────────┐
│ setProfileDoctor(doc)     │
│ - Set selected doctor     │
│ - Show modal              │
└────────┬──────────────────┘
         ↓
┌───────────────────────────────────────────┐
│ Modal Content:                            │
│ - Doctor details (name, specialization)   │
│ - Bio and rating                          │
│ - Available days and times                │
│ - Appointments list:                      │
│   • Use getAppointmentsByDoctor()         │
│   • Filter from contextAppointments       │
│   • Show patient name, date, time, status │
└───────────────────────────────────────────┘
```

---

## 🔄 API Endpoint Map

```
Client Requests
     ↓
┌─────────────────────────────────────────────────────────┐
│                    DOCTOR ROUTES                        │
├─────────────────────────────────────────────────────────┤
│ POST   /api/doctors              → Create Doctor        │
│ GET    /api/doctors              → Get All Doctors      │
│ GET    /api/doctors/:id          → Get One Doctor       │
│ PUT    /api/doctors/:id          → Update Doctor        │
│ DELETE /api/doctors/:id          → Delete Doctor        │
└─────────────────────────────────────────────────────────┘
     ↓
┌─────────────────────────────────────────────────────────┐
│               APPOINTMENT ROUTES                        │
├─────────────────────────────────────────────────────────┤
│ POST   /api/appointments         → Create Appointment   │
│ GET    /api/appointments         → Get All Appointments │
│ GET    /api/appointments/:id     → Get One Appointment  │
│ GET    /api/appointments/doctor/:docId → By Doctor      │
│ PUT    /api/appointments/:id     → Update Appointment   │
│ PUT    /api/appointments/:id/status → Update Status     │
│ DELETE /api/appointments/:id     → Delete Appointment   │
└─────────────────────────────────────────────────────────┘
     ↓
  Database
```

---

## 🧩 Component Interaction

```
┌──────────────────────────────────────────────┐
│        DoctorsList Component                 │
│                                              │
│  ┌─────────────────────────────────────┐   │
│  │ useEffect (on mount)                │   │
│  │ - fetchDoctors()                    │   │
│  │ - fetchAppointments()               │   │
│  └─────────────────────────────────────┘   │
│                                              │
│  ┌─────────────────────────────────────┐   │
│  │ Renders:                            │   │
│  │ - Add/Edit Form                     │   │
│  │ - Doctor Cards Grid                 │   │
│  │ - Profile Modal                     │   │
│  │ - Appointment Modal                 │   │
│  └─────────────────────────────────────┘   │
│                                              │
│  ┌─────────────────────────────────────┐   │
│  │ Uses Context:                       │   │
│  │ - appointments                      │   │
│  │ - addAppointment()                  │   │
│  │ - fetchAppointments()               │   │
│  │ - getAppointmentsByDoctor()         │   │
│  └─────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
         ↓              ↓              ↓
      ┌──────────────────────────────┐
      │  AppointmentContext          │
      │  (via useContext hook)       │
      │                              │
      │  Methods:                    │
      │  - fetchAppointments()       │
      │  - addAppointment()          │
      │  - updateAppointmentStatus() │
      │  - deleteAppointment()       │
      │  - getAppointmentsByDoctor() │
      └──────────────────────────────┘
         ↓              ↓              ↓
      Backend API
```

---

## 📊 State Management

### DoctorsList Local State
```javascript
doctors[]              // From API
loading               // Page loading state
error                 // Error messages
form                  // Doctor form data
isEditing            // Edit mode flag
formLoading          // Form submission loading
profileDoctor        // Selected doctor for profile
appointmentDoctor    // Selected for appointment
appointmentForm      // Appointment form data
appointmentLoading   // Appointment creation loading
```

### AppointmentContext State
```javascript
appointments[]       // From API
loading             // Context loading state
error               // Context error messages
```

---

## 🔐 Relationships

```
Doctor (1) ──────→ (Many) Appointments
  _id              doctor (foreign key)
  name             patientName
  specialization   patientEmail
  rating           date
  bio              time
  availableDays    notes
  availableTime    status
```

---

## ⚙️ Error Handling Flow

```
API Call
   ↓
┌─────────────────────────┐
│ Try-Catch Block         │
└────────┬────────────────┘
         ↓ (Error)
┌──────────────────────────────────┐
│ Check Error Type:                │
│ - Network error                  │
│ - 400 Bad Request                │
│ - 404 Not Found                  │
│ - 500 Server Error               │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ Set Error State:                 │
│ - setError(message)              │
│ - console.error(err)             │
└────────┬─────────────────────────┘
         ↓
┌──────────────────────────────────┐
│ User Feedback:                   │
│ - Error message display          │
│ - Alert dialog                   │
│ - Toast notification (optional)  │
└──────────────────────────────────┘
```

---

## 🚀 Deployment Architecture (Future)

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Vercel/Netlify)              │
│                   React SPA Deployed                    │
└─────────────────────────────────────────────────────────┘
              ↕ HTTPS
┌─────────────────────────────────────────────────────────┐
│              BACKEND (Heroku/Render/Railway)            │
│           Node.js/Express API Deployed                 │
└─────────────────────────────────────────────────────────┘
              ↕ Encrypted Connection
┌─────────────────────────────────────────────────────────┐
│           DATABASE (MongoDB Atlas - Cloud)              │
│           Managed MongoDB Service                       │
└─────────────────────────────────────────────────────────┘
```

---

This architecture provides:
✅ Clear separation of concerns
✅ Scalable data models
✅ RESTful API design
✅ Proper error handling
✅ Real-time data persistence
✅ Responsive user interface
