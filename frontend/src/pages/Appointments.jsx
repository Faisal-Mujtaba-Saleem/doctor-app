import React, { useContext, useState, useEffect } from "react"
import { AppointmentContext } from "../context/AppointmentContext.jsx"

const API_URL = "http://localhost:5000/api"

export default function Appointments() {
  const { appointments, loading: contextLoading, error: contextError, fetchAppointments, updateAppointmentStatus, deleteAppointment } = useContext(AppointmentContext)
  const [filter, setFilter] = useState("all") // all, pending, approved, rejected
  const [localLoading, setLocalLoading] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ patientName: "", patientEmail: "", date: "", time: "", notes: "" })
  const [statusLoading, setStatusLoading] = useState({})

  // Fetch appointments on mount
  useEffect(() => {
    fetchAppointments()
  }, [fetchAppointments])

  const filteredAppointments = filter === "all" ? appointments : appointments.filter((appt) => appt.status === filter)

  const statusBgColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-50 border-yellow-200"
      case "approved":
        return "bg-green-50 border-green-200"
      case "rejected":
        return "bg-red-50 border-red-200"
      default:
        return "bg-slate-50"
    }
  }

  const statusBadge = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "approved":
        return "bg-green-100 text-green-700"
      case "rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-slate-100 text-slate-700"
    }
  }

  // Handle status update
  const handleStatusChange = async (appointmentId, newStatus) => {
    setStatusLoading((prev) => ({ ...prev, [appointmentId]: true }))
    try {
      await updateAppointmentStatus(appointmentId, newStatus)
      alert("Appointment status updated successfully!")
    } catch (err) {
      alert("Error: " + err.message)
    } finally {
      setStatusLoading((prev) => ({ ...prev, [appointmentId]: false }))
    }
  }

  // Handle delete appointment
  const handleDelete = async (appointmentId, patientName) => {
    if (!window.confirm(`Delete appointment for ${patientName}?`)) return

    setLocalLoading(true)
    try {
      await deleteAppointment(appointmentId)
      alert("Appointment deleted successfully!")
    } catch (err) {
      alert("Error: " + err.message)
    } finally {
      setLocalLoading(false)
    }
  }

  // Handle edit
  const handleEdit = (appt) => {
    setEditingId(appt._id)
    setEditForm({
      patientName: appt.patientName,
      patientEmail: appt.patientEmail,
      date: appt.date,
      time: appt.time,
      notes: appt.notes
    })
  }

  // Handle save edit
  const handleSaveEdit = async () => {
    if (!editingId) return
    setLocalLoading(true)
    try {
      const res = await fetch(`${API_URL}/appointments/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm)
      })
      if (!res.ok) throw new Error("Failed to update appointment")
      await fetchAppointments()
      setEditingId(null)
      alert("Appointment updated successfully!")
    } catch (err) {
      alert("Error: " + err.message)
    } finally {
      setLocalLoading(false)
    }
  }

  const getDoctorName = (appt) => {
    return appt.doctor?.name || "Unknown Doctor"
  }

  const getDoctorSpecialization = (appt) => {
    return appt.doctor?.specialization || "N/A"
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Appointments Management</h2>
        <p className="text-sm text-slate-500 mb-4">Fully integrated with real-time API</p>

        {contextError && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded mb-4">
            Error: {contextError}
            <button onClick={() => fetchAppointments()} className="ml-2 text-red-600 underline">
              Retry
            </button>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          <button
            onClick={() => setFilter("all")}
            disabled={contextLoading}
            className={`px-4 py-2 rounded font-semibold transition ${filter === "all" ? "bg-slate-800 text-white" : "bg-slate-200 text-slate-700 hover:bg-slate-300"} disabled:opacity-50`}
          >
            All ({appointments.length})
          </button>
          <button
            onClick={() => setFilter("pending")}
            disabled={contextLoading}
            className={`px-4 py-2 rounded font-semibold transition ${filter === "pending" ? "bg-yellow-500 text-white" : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"} disabled:opacity-50`}
          >
            Pending ({appointments.filter((a) => a.status === "pending").length})
          </button>
          <button
            onClick={() => setFilter("approved")}
            disabled={contextLoading}
            className={`px-4 py-2 rounded font-semibold transition ${filter === "approved" ? "bg-green-500 text-white" : "bg-green-100 text-green-700 hover:bg-green-200"} disabled:opacity-50`}
          >
            Approved ({appointments.filter((a) => a.status === "approved").length})
          </button>
          <button
            onClick={() => setFilter("rejected")}
            disabled={contextLoading}
            className={`px-4 py-2 rounded font-semibold transition ${filter === "rejected" ? "bg-red-500 text-white" : "bg-red-100 text-red-700 hover:bg-red-200"} disabled:opacity-50`}
          >
            Rejected ({appointments.filter((a) => a.status === "rejected").length})
          </button>
        </div>
      </div>

      {contextLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin">
            <div className="h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
          <p className="mt-2 text-slate-600">Loading appointments...</p>
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-slate-500 text-lg">No {filter !== "all" ? filter : ""} appointments found.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredAppointments.map((appt) => (
            <div key={appt._id} className={`border-2 rounded-lg p-5 flex flex-col gap-4 ${statusBgColor(appt.status)}`}>
              {editingId === appt._id ? (
                // Edit Mode
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Patient name"
                    value={editForm.patientName}
                    onChange={(e) => setEditForm({ ...editForm, patientName: e.target.value })}
                    className="border rounded p-2"
                    disabled={localLoading}
                  />
                  <input
                    type="email"
                    placeholder="Patient email"
                    value={editForm.patientEmail}
                    onChange={(e) => setEditForm({ ...editForm, patientEmail: e.target.value })}
                    className="border rounded p-2"
                    disabled={localLoading}
                  />
                  <input
                    type="date"
                    value={editForm.date}
                    onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                    className="border rounded p-2"
                    disabled={localLoading}
                  />
                  <input
                    type="time"
                    value={editForm.time}
                    onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                    className="border rounded p-2"
                    disabled={localLoading}
                  />
                  <textarea
                    placeholder="Notes"
                    value={editForm.notes}
                    onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                    className="border rounded p-2 sm:col-span-2"
                    disabled={localLoading}
                  />
                  <div className="flex gap-2 sm:col-span-2">
                    <button
                      onClick={handleSaveEdit}
                      disabled={localLoading}
                      className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
                    >
                      {localLoading ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      disabled={localLoading}
                      className="px-4 py-2 border rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // View Mode
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-slate-800">{appt.patientName}</h3>
                        <span className={`text-xs px-2 py-1 rounded font-medium ${statusBadge(appt.status)}`}>
                          {appt.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{appt.patientEmail}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <div>
                      <p className="text-slate-500">Doctor</p>
                      <p className="font-semibold text-slate-800">{getDoctorName(appt)}</p>
                      <p className="text-xs text-slate-500">{getDoctorSpecialization(appt)}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Date</p>
                      <p className="font-semibold text-slate-800">{appt.date}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Time</p>
                      <p className="font-semibold text-slate-800">{appt.time}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Created</p>
                      <p className="text-xs text-slate-700">{new Date(appt.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {appt.notes && (
                    <div className="text-sm">
                      <p className="text-slate-500">Notes</p>
                      <p className="text-slate-700 italic">{appt.notes}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {appt.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleStatusChange(appt._id, "approved")}
                          disabled={statusLoading[appt._id] || localLoading}
                          className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
                        >
                          {statusLoading[appt._id] ? "..." : "Approve"}
                        </button>
                        <button
                          onClick={() => handleStatusChange(appt._id, "rejected")}
                          disabled={statusLoading[appt._id] || localLoading}
                          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
                        >
                          {statusLoading[appt._id] ? "..." : "Reject"}
                        </button>
                      </>
                    )}

                    {(appt.status === "approved" || appt.status === "rejected") && (
                      <button
                        onClick={() => handleStatusChange(appt._id, "pending")}
                        disabled={statusLoading[appt._id] || localLoading}
                        className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
                      >
                        {statusLoading[appt._id] ? "..." : "Back to Pending"}
                      </button>
                    )}

                    <button
                      onClick={() => handleEdit(appt)}
                      disabled={localLoading || editingId !== null}
                      className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(appt._id, appt.patientName)}
                      disabled={localLoading}
                      className="bg-slate-500 hover:bg-slate-600 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
