import React from "react";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/doctors", label: "Doctors List" },
  { to: "/appointments", label: "Scheduled Appointments" },
  { to: "/today", label: "Appointments Today" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`bg-white border-r transition-all duration-200 ${
        collapsed ? "w-20" : "w-64"
      } flex flex-col`}
    >
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
            
          </div>
          {!collapsed && (
            <div>
              <div className="font-semibold">DoctorApp</div>
              <div className="text-xs text-gray-500">Admin Panel</div>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-gray-100"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={collapsed ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
            />
          </svg>
        </button>
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-auto">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={`/admin${l.to}`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {/* icon placeholder */}
            <span
              className={`inline-flex items-center justify-center rounded w-8 h-8 ${
                l.to === "/dashboard" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
              }`}
            >
              {l.label[0]}
            </span>

            {!collapsed && <span>{l.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t">
        {!collapsed ? (
          <div className="text-xs text-gray-500">Logged in as Admin</div>
        ) : (
          <div className="text-center text-xs text-gray-500">Admin</div>
        )}
      </div>
    </aside>
  );
}
