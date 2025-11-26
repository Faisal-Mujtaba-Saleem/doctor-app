import React, { createContext, useState, useCallback } from "react"

const API_URL = "http://localhost:5000/api"

// Helper to build fetch options for protected requests using httpOnly cookie
const getFetchOptions = (method = 'GET', body = undefined) => {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  }
  if (body !== undefined) opts.body = JSON.stringify(body)
  return opts
}

export const AppointmentContext = createContext()

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch all appointments
  const fetchAppointments = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/appointments`)
      if (!res.ok) throw new Error("Failed to fetch appointments")
      const data = await res.json()
      setAppointments(data)
    } catch (err) {
      setError(err.message)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch appointments by doctor
  const fetchAppointmentsByDoctor = useCallback(async (doctorId) => {
    try {
      const res = await fetch(`${API_URL}/appointments/doctor/${doctorId}`)
      if (!res.ok) throw new Error("Failed to fetch doctor appointments")
      return await res.json()
    } catch (err) {
      console.error(err)
      return []
    }
  }, [])

  // Add new appointment
  const addAppointment = useCallback(async (appointmentData) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/appointments`, getFetchOptions('POST', appointmentData))
      if (!res.ok) throw new Error("Failed to create appointment")
      const newAppt = await res.json()
      setAppointments((prev) => [newAppt, ...prev])
      return newAppt
    } catch (err) {
      setError(err.message)
      console.error(err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Update appointment status
  const updateAppointmentStatus = useCallback(async (id, status) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/appointments/${id}/status`, getFetchOptions('PUT', { status }))
      if (!res.ok) throw new Error("Failed to update appointment status")
      const updated = await res.json()
      setAppointments((prev) =>
        prev.map((appt) => (appt._id === id ? updated : appt))
      )
      return updated
    } catch (err) {
      setError(err.message)
      console.error(err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Delete appointment
  const deleteAppointment = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/appointments/${id}`, getFetchOptions('DELETE'))
      if (!res.ok) throw new Error("Failed to delete appointment")
      setAppointments((prev) => prev.filter((appt) => appt._id !== id))
    } catch (err) {
      setError(err.message)
      console.error(err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Get appointments by doctor (local helper)
  const getAppointmentsByDoctor = useCallback((doctorId) => {
    return appointments.filter((appt) => appt.doctor?._id === doctorId || appt.doctorId === doctorId)
  }, [appointments])

  return (
    <AppointmentContext.Provider value={{
      appointments,
      loading,
      error,
      fetchAppointments,
      fetchAppointmentsByDoctor,
      addAppointment,
      updateAppointmentStatus,
      deleteAppointment,
      getAppointmentsByDoctor
    }}>
      {children}
    </AppointmentContext.Provider>
  )
}

