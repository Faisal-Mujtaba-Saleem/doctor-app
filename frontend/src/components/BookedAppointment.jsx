import React from "react"

export default function ScheduledAppointments({ appointments }) {
  return (
    <>
      {/* List of Appointments */}
      {appointments.length === 0 ? (
        <p>No appointments booked yet</p>
      ) : (
        <ul>
          {appointments.map((appt) => (
            <li key={appt._id} className="border p-2 rounded mb-2">
              <p>
                <strong>Patient:</strong> {appt.patientName} (
                {appt.patientEmail})
              </p>
              <p>
                <strong>Doctor:</strong> {appt.doctor?.name} (
                {appt.doctor?.specialization})
              </p>
              <p>
                <strong>Date:</strong> {appt.date}
              </p>
              <p>
                <strong>Time:</strong> {appt.time}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
