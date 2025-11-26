import React, { useState, useContext, useEffect } from "react"
import { AppointmentContext } from "../context/AppointmentContext.jsx"

const API_URL = "http://localhost:5000/api"

// Helper for fetch options using httpOnly cookie authentication
const getFetchOptions = (method = 'GET', body = undefined) => {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include'
  }
  if (body !== undefined) opts.body = JSON.stringify(body)
  return opts
}

export default function DoctorsList() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { appointments: contextAppointments, addAppointment, getAppointmentsByDoctor, fetchAppointments } = useContext(AppointmentContext)

  // Form state for add/edit doctor
  const emptyForm = { id: null, name: "", specialization: "", availableDays: "", availableTime: "", bio: "", rating: "" }
  const [form, setForm] = useState(emptyForm)
  const [isEditing, setIsEditing] = useState(false)
  const [formLoading, setFormLoading] = useState(false)

  // Modal state
  const [profileDoctor, setProfileDoctor] = useState(null)
  const [appointmentDoctor, setAppointmentDoctor] = useState(null)
  const [appointmentForm, setAppointmentForm] = useState({ patientName: "", patientEmail: "", date: "", time: "", notes: "" })
  const [appointmentLoading, setAppointmentLoading] = useState(false)

  // Fetch doctors on mount
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(`${API_URL}/doctors`)
        if (!res.ok) throw new Error("Failed to fetch doctors")
        const data = await res.json()
        setDoctors(data)
        // Also fetch appointments
        await fetchAppointments()
      } catch (err) {
        setError(err.message)
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchDoctors()
  }, [fetchAppointments])

  // Helpers
  const initials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")

  const colorFrom = (text) => {
    let hash = 0
    for (let i = 0; i < text.length; i++) hash = text.charCodeAt(i) + ((hash << 5) - hash)
    const hue = Math.abs(hash) % 360
    return `hsl(${hue} 68% 55%)`
  }

  // CRUD - Create & Update
  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAddOrUpdate = async (e) => {
    e.preventDefault()
    
    const doctorData = {
      name: form.name.trim(),
      specialization: form.specialization.trim(),
      availableDays: form.availableDays.split(",").map((s) => s.trim()).filter(Boolean),
      availableTime: form.availableTime.trim(),
      bio: form.bio.trim() || "",
      rating: form.rating ? parseFloat(form.rating) : 4.5,
    }

    try {
      setFormLoading(true)
      if (isEditing) {
        // Update existing doctor
        const res = await fetch(`${API_URL}/doctors/${form.id}`, getFetchOptions('PUT', doctorData))
        if (!res.ok) throw new Error("Failed to update doctor")
        const updated = await res.json()
        setDoctors((prev) => prev.map((d) => (d._id === form.id ? updated : d)))
        alert("Doctor updated successfully!")
      } else {
        // Create new doctor
        const res = await fetch(`${API_URL}/doctors`, getFetchOptions('POST', doctorData))
        if (!res.ok) throw new Error("Failed to create doctor")
        const newDoctor = await res.json()
        setDoctors((prev) => [newDoctor, ...prev])
        alert("Doctor created successfully!")
      }
      setForm(emptyForm)
      setIsEditing(false)
    } catch (err) {
      alert("Error: " + err.message)
      console.error(err)
    } finally {
      setFormLoading(false)
    }
  }

  const handleEdit = (doc) => {
    setForm({
      id: doc._id,
      name: doc.name,
      specialization: doc.specialization,
      availableDays: doc.availableDays.join(", "),
      availableTime: doc.availableTime,
      bio: doc.bio,
      rating: doc.rating
    })
    setIsEditing(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete doctor "${name}"?`)) return

    try {
      setLoading(true)
      const res = await fetch(`${API_URL}/doctors/${id}`, getFetchOptions('DELETE'))
      if (!res.ok) throw new Error("Failed to delete doctor")
      setDoctors((prev) => prev.filter((d) => d._id !== id))
      alert("Doctor deleted successfully!")
    } catch (err) {
      alert("Error: " + err.message)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Appointment handlers
  const openAppointment = (doc) => {
    setAppointmentDoctor(doc)
    setAppointmentForm({ patientName: "", patientEmail: "", date: "", time: "", notes: "" })
  }

  const submitAppointment = async (e) => {
    e.preventDefault()
    if (!appointmentDoctor) return

    try {
      setAppointmentLoading(true)
      await addAppointment({
        doctor: appointmentDoctor._id,
        patientName: appointmentForm.patientName,
        patientEmail: appointmentForm.patientEmail,
        date: appointmentForm.date,
        time: appointmentForm.time,
        notes: appointmentForm.notes,
      })
      setAppointmentDoctor(null)
      alert("Appointment created successfully! Check the Appointments page.")
    } catch (err) {
      alert("Error: " + err.message)
      console.error(err)
    } finally {
      setAppointmentLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
          <p className="mt-2 text-slate-600">Loading doctors...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
          <p>Error: {error}</p>
          <button onClick={() => window.location.reload()} className="mt-2 text-red-600 underline">
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800">Doctors List</h2>
        <p className="text-sm text-slate-500">Fully integrated with real-time API</p>
      </div>

      {/* Add / Edit Form */}
      <form onSubmit={handleAddOrUpdate} className="bg-white shadow-md rounded-lg p-5 mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          name="name"
          placeholder="Doctor name"
          value={form.name}
          onChange={handleFormChange}
          required
          disabled={formLoading}
          className="border rounded p-2 w-full disabled:bg-gray-100"
        />
        <input
          name="specialization"
          placeholder="Specialization"
          value={form.specialization}
          onChange={handleFormChange}
          required
          disabled={formLoading}
          className="border rounded p-2 w-full disabled:bg-gray-100"
        />
        <input
          name="availableDays"
          placeholder="Days (Mon,Tue)"
          value={form.availableDays}
          onChange={handleFormChange}
          disabled={formLoading}
          className="border rounded p-2 w-full disabled:bg-gray-100"
        />
        <input
          name="availableTime"
          placeholder="Time (09:00 - 13:00)"
          value={form.availableTime}
          onChange={handleFormChange}
          required
          disabled={formLoading}
          className="border rounded p-2 w-full disabled:bg-gray-100"
        />
        <input
          name="rating"
          placeholder="Rating (4.5)"
          value={form.rating}
          onChange={handleFormChange}
          disabled={formLoading}
          className="border rounded p-2 w-full disabled:bg-gray-100"
          type="number"
          step="0.1"
          min="0"
          max="5"
        />
        <input
          name="bio"
          placeholder="Short bio"
          value={form.bio}
          onChange={handleFormChange}
          disabled={formLoading}
          className="border rounded p-2 w-full sm:col-span-2 lg:col-span-3 disabled:bg-gray-100"
        />
        <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
          <button
            type="submit"
            disabled={formLoading}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
          >
            {formLoading ? "..." : isEditing ? "Update Doctor" : "Add Doctor"}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={() => {
                setForm(emptyForm)
                setIsEditing(false)
              }}
              disabled={formLoading}
              className="px-4 py-2 border rounded disabled:bg-gray-100"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Grid of doctors */}
      {doctors.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600">No doctors available. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <div key={doc._id} className="bg-gradient-to-br from-white to-slate-50 rounded-lg shadow p-5 flex flex-col">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ background: colorFrom(doc.name) }}>
                  {initials(doc.name)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{doc.name}</h3>
                      <p className="text-sm text-slate-500">{doc.specialization}</p>
                      <div className="font-semibold" style={{ color: colorFrom(String(doc.rating)) }}>★ {doc.rating}</div>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">{doc.bio}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {doc.availableDays.map((d) => (
                  <span key={d} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded">{d}</span>
                ))}
                <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">{doc.availableTime}</span>
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={() => setProfileDoctor(doc)} className="flex-1 bg-white border border-slate-200 hover:shadow px-3 py-2 rounded text-sm">View Profile</button>
                <button onClick={() => handleEdit(doc)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-sm">Edit</button>
                <button onClick={() => handleDelete(doc._id, doc.name)} className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-2 rounded text-sm">Delete</button>
              </div>

              <div className="mt-3">
                <button onClick={() => openAppointment(doc)} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded text-sm">Make Appointment</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Profile Modal */}
      {profileDoctor && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white max-w-xl w-full rounded-lg shadow p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl" style={{ background: colorFrom(profileDoctor.name) }}>{initials(profileDoctor.name)}</div>
                <div>
                  <h3 className="text-xl font-bold">{profileDoctor.name}</h3>
                  <div className="text-sm text-slate-500">{profileDoctor.specialization} • ★ {profileDoctor.rating}</div>
                </div>
              </div>
              <div>
                <button onClick={() => setProfileDoctor(null)} className="text-slate-500">Close</button>
              </div>
            </div>

            <div className="mt-4 text-slate-700">
              <p className="mb-3">{profileDoctor.bio}</p>
              <div className="flex gap-2 flex-wrap mb-3">
                {profileDoctor.availableDays.map((d) => <span key={d} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded">{d}</span>)}
                <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">{profileDoctor.availableTime}</span>
              </div>

              <h4 className="font-semibold mt-2">Appointments</h4>
              <div className="mt-2 space-y-2">
                {getAppointmentsByDoctor(profileDoctor._id).length === 0 && (
                  <div className="text-sm text-slate-500">No appointments yet for this doctor.</div>
                )}
                {getAppointmentsByDoctor(profileDoctor._id).map(appt => (
                  <div key={appt._id} className="border p-2 rounded bg-slate-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold">{appt.patientName}</div>
                        <div className="text-xs text-slate-500">{appt.date} • {appt.time}</div>
                        <span className={`text-xs px-2 py-1 rounded mt-1 inline-block ${appt.status === "pending" ? "bg-yellow-100 text-yellow-700" : appt.status === "approved" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                          {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    {appt.notes && <div className="mt-1 text-sm text-slate-600">{appt.notes}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Modal */}
      {appointmentDoctor && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white max-w-md w-full rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Make Appointment — {appointmentDoctor.name}</h3>
              <button onClick={() => setAppointmentDoctor(null)} className="text-slate-500">Close</button>
            </div>

            <form onSubmit={submitAppointment} className="mt-4 grid gap-3">
              <input
                name="patientName"
                value={appointmentForm.patientName}
                onChange={(e) => setAppointmentForm({ ...appointmentForm, patientName: e.target.value })}
                placeholder="Patient name"
                required
                disabled={appointmentLoading}
                className="border p-2 rounded disabled:bg-gray-100"
              />
              <input
                name="patientEmail"
                type="email"
                value={appointmentForm.patientEmail}
                onChange={(e) => setAppointmentForm({ ...appointmentForm, patientEmail: e.target.value })}
                placeholder="Patient email"
                required
                disabled={appointmentLoading}
                className="border p-2 rounded disabled:bg-gray-100"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  name="date"
                  value={appointmentForm.date}
                  onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })}
                  required
                  disabled={appointmentLoading}
                  className="border p-2 rounded disabled:bg-gray-100"
                />
                <input
                  type="time"
                  name="time"
                  value={appointmentForm.time}
                  onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })}
                  required
                  disabled={appointmentLoading}
                  className="border p-2 rounded disabled:bg-gray-100"
                />
              </div>
              <textarea
                name="notes"
                value={appointmentForm.notes}
                onChange={(e) => setAppointmentForm({ ...appointmentForm, notes: e.target.value })}
                placeholder="Notes (optional)"
                disabled={appointmentLoading}
                className="border p-2 rounded disabled:bg-gray-100"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={appointmentLoading}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
                >
                  {appointmentLoading ? "Creating..." : "Confirm"}
                </button>
                <button
                  type="button"
                  onClick={() => setAppointmentDoctor(null)}
                  disabled={appointmentLoading}
                  className="px-4 py-2 border rounded disabled:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

