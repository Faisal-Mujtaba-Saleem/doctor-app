import React from "react"
import { useEffect, useState } from "react"

const API_URL = "http://localhost:5000/api"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    approvedAppointments: 0,
    rejectedAppointments: 0,
    todayAppointments: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchStats()
    // Refresh stats every 30 seconds for real-time updates
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`${API_URL}/auth/stats`)
      if (!res.ok) throw new Error("Failed to fetch stats")
      const data = await res.json()
      setStats(data)
    } catch (err) {
      console.error(err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, color, icon }) => (
    <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{loading ? "..." : value}</p>
        </div>
        <div className={`text-4xl ${color.split("-")[1]}`}>{icon}</div>
      </div>
    </div>
  )

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
        <p className="text-gray-600 mt-1">Real-time clinic statistics</p>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
          <button 
            onClick={fetchStats}
            className="ml-2 underline font-semibold hover:text-red-800"
          >
            Retry
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Doctors"
          value={stats.totalDoctors}
          color="border-blue-500"
          icon="👨‍⚕️"
        />
        <StatCard
          title="Total Appointments"
          value={stats.totalAppointments}
          color="border-purple-500"
          icon="📅"
        />
        <StatCard
          title="Today's Appointments"
          value={stats.todayAppointments}
          color="border-green-500"
          icon="📆"
        />
      </div>

      {/* Appointment Status Breakdown */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Appointment Status Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="shrink-0 mr-4">
              <span className="text-2xl">⏳</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{loading ? "..." : stats.pendingAppointments}</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="shrink-0 mr-4">
              <span className="text-2xl">✅</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-green-600">{loading ? "..." : stats.approvedAppointments}</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="shrink-0 mr-4">
              <span className="text-2xl">❌</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-red-600">{loading ? "..." : stats.rejectedAppointments}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Last Updated Info */}
      <div className="text-center text-sm text-gray-500 mt-4">
        <p>Stats refresh every 30 seconds</p>
        <button 
          onClick={fetchStats}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh Now"}
        </button>
      </div>
    </div>
  )
}
