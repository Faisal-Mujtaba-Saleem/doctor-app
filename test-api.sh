#!/bin/bash
# Doctor App API Testing - cURL Examples
# Usage: Run these commands in terminal to test API endpoints

echo "======================================"
echo "Doctor App API Testing Script"
echo "======================================"
echo ""

# API Base URL
API_URL="http://localhost:5000/api"

echo "🔧 DOCTOR ENDPOINTS"
echo "======================================"
echo ""

# 1. Create a doctor
echo "1️⃣ CREATE DOCTOR"
echo "POST /api/doctors"
curl -X POST "$API_URL/doctors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Sarah Wilson",
    "specialization": "Neurologist",
    "availableDays": ["Mon", "Tue", "Wed"],
    "availableTime": "08:00 - 12:00",
    "bio": "Specialist in neurological disorders",
    "rating": 4.9
  }' | jq '.'
echo ""
echo ""

# 2. Get all doctors
echo "2️⃣ GET ALL DOCTORS"
echo "GET /api/doctors"
curl -X GET "$API_URL/doctors" | jq '.'
echo ""
echo ""

# Store first doctor ID for later use (requires jq)
DOCTOR_ID=$(curl -s -X GET "$API_URL/doctors" | jq -r '.[0]._id')
echo "Using Doctor ID: $DOCTOR_ID"
echo ""
echo ""

# 3. Get doctor by ID
echo "3️⃣ GET DOCTOR BY ID"
echo "GET /api/doctors/:id"
curl -X GET "$API_URL/doctors/$DOCTOR_ID" | jq '.'
echo ""
echo ""

# 4. Update doctor
echo "4️⃣ UPDATE DOCTOR"
echo "PUT /api/doctors/:id"
curl -X PUT "$API_URL/doctors/$DOCTOR_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5.0,
    "bio": "Updated bio for doctor"
  }' | jq '.'
echo ""
echo ""

echo "🏥 APPOINTMENT ENDPOINTS"
echo "======================================"
echo ""

# 5. Create an appointment
echo "5️⃣ CREATE APPOINTMENT"
echo "POST /api/appointments"
curl -X POST "$API_URL/appointments" \
  -H "Content-Type: application/json" \
  -d "{
    \"doctor\": \"$DOCTOR_ID\",
    \"patientName\": \"John Smith\",
    \"patientEmail\": \"john.smith@example.com\",
    \"date\": \"2025-12-10\",
    \"time\": \"10:00\",
    \"notes\": \"Annual health checkup\"
  }" | jq '.'
echo ""
echo ""

# 6. Get all appointments
echo "6️⃣ GET ALL APPOINTMENTS"
echo "GET /api/appointments"
curl -X GET "$API_URL/appointments" | jq '.'
echo ""
echo ""

# Store first appointment ID for later use
APPOINTMENT_ID=$(curl -s -X GET "$API_URL/appointments" | jq -r '.[0]._id')
echo "Using Appointment ID: $APPOINTMENT_ID"
echo ""
echo ""

# 7. Get appointments by doctor
echo "7️⃣ GET APPOINTMENTS BY DOCTOR"
echo "GET /api/appointments/doctor/:doctorId"
curl -X GET "$API_URL/appointments/doctor/$DOCTOR_ID" | jq '.'
echo ""
echo ""

# 8. Get appointment by ID
echo "8️⃣ GET APPOINTMENT BY ID"
echo "GET /api/appointments/:id"
curl -X GET "$API_URL/appointments/$APPOINTMENT_ID" | jq '.'
echo ""
echo ""

# 9. Update appointment status
echo "9️⃣ UPDATE APPOINTMENT STATUS"
echo "PUT /api/appointments/:id/status"
curl -X PUT "$API_URL/appointments/$APPOINTMENT_ID/status" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "approved"
  }' | jq '.'
echo ""
echo ""

# 10. Update full appointment
echo "🔟 UPDATE FULL APPOINTMENT"
echo "PUT /api/appointments/:id"
curl -X PUT "$API_URL/appointments/$APPOINTMENT_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Jane Doe",
    "date": "2025-12-11",
    "time": "14:00",
    "notes": "Updated: Follow-up appointment"
  }' | jq '.'
echo ""
echo ""

echo "❌ DELETE OPERATIONS (Uncomment to test)"
echo "======================================"
echo ""
echo "# To test deletion, uncomment these commands:"
echo ""
echo "# Delete appointment:"
echo "# curl -X DELETE \"$API_URL/appointments/$APPOINTMENT_ID\""
echo ""
echo "# Delete doctor:"
echo "# curl -X DELETE \"$API_URL/doctors/$DOCTOR_ID\""
echo ""
echo ""

echo "======================================"
echo "✅ API Testing Complete!"
echo "======================================"
echo ""
echo "💡 Tips:"
echo "- Install jq for better JSON formatting: apt-get install jq"
echo "- Use Postman for GUI-based testing"
echo "- Check backend console for detailed logs"
echo "- All responses include timestamps"
echo ""
