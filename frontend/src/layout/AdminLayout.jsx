import React from "react";
import { Outlet, NavLink } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-5 border-b border-gray-700">
          <h2 className="text-2xl font-semibold">Admin Panel</h2>
        </div>

        <nav className="flex-1 p-4 space-y-2">

          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `block px-3 py-2 rounded transition ${
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/doctors"
            className={({ isActive }) =>
              `block px-3 py-2 rounded transition ${
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Doctors List
          </NavLink>

          <NavLink
            to="/admin/appointments"
            className={({ isActive }) =>
              `block px-3 py-2 rounded transition ${
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Appointments
          </NavLink>

          <NavLink
            to="/admin/today"
            className={({ isActive }) =>
              `block px-3 py-2 rounded transition ${
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "hover:bg-gray-700"
              }`
            }
          >
            Today's Appointments
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-8 py-16 overflow-y-auto bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
