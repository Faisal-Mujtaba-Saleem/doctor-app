
import React, { useEffect, useState } from "react";

export default function UserView() {
  const [doctors, setDoctors] = useState([]);
  const [booking, setBooking] = useState({}); // to track open booking forms

  // Fetch doctors from backend
  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/doctors");
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error("Failed to fetch doctors:", err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Handle booking form change
  const handleChange = (doctorId, e) => {
    setBooking({
      ...booking,
      [doctorId]: { ...booking[doctorId], [e.target.name]: e.target.value },
    });
  };

  // Submit booking
  const handleBook = async (doctorId) => {
    const formData = booking[doctorId];
    if (!formData || !formData.patientName || !formData.patientEmail || !formData.date || !formData.time) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctor: doctorId,
          patientName: formData.patientName,
          patientEmail: formData.patientEmail,
          date: formData.date,
          time: formData.time,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Appointment booked successfully!");
        setBooking({ ...booking, [doctorId]: {} }); // reset form
      } else {
        alert(data.msg || "Failed to book appointment");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Doctors</h2>
      {doctors.length === 0 ? (
        <p>No doctors available</p>
      ) : (
        <ul>
          {doctors.map((doc) => (
            <li key={doc._id} className="mb-4 border p-4 rounded shadow">
              <p><strong>Name:</strong> {doc.name}</p>
              <p><strong>Specialization:</strong> {doc.specialization}</p>
              <p><strong>Available Days:</strong> {doc.availableDays.join(", ")}</p>
              <p><strong>Available Time:</strong> {doc.availableTime}</p>

              {/* Booking Form */}
              <div className="mt-2 p-2 border-t">
                <input
                  type="text"
                  name="patientName"
                  placeholder="Your Name"
                  className="border p-1 mr-2"
                  value={booking[doc._id]?.patientName || ""}
                  onChange={(e) => handleChange(doc._id, e)}
                />
                <input
                  type="email"
                  name="patientEmail"
                  placeholder="Your Email"
                  className="border p-1 mr-2"
                  value={booking[doc._id]?.patientEmail || ""}
                  onChange={(e) => handleChange(doc._id, e)}
                />
                <input
                  type="date"
                  name="date"
                  className="border p-1 mr-2"
                  value={booking[doc._id]?.date || ""}
                  onChange={(e) => handleChange(doc._id, e)}
                />
                <input
                  type="time"
                  name="time"
                  className="border p-1 mr-2"
                  value={booking[doc._id]?.time || ""}
                  onChange={(e) => handleChange(doc._id, e)}
                />
                <button
                  className="px-3 py-1 bg-blue-500 text-white rounded"
                  onClick={() => handleBook(doc._id)}
                >
                  Book
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
