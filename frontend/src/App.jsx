import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
// import Navbar from "./components/navbar.jsx";
import { AppointmentProvider } from "./context/AppointmentContext.jsx";

import Signup from "./pages/signup.jsx";
import Login from "./pages/login.jsx";
import Dashboard from "./pages/Dashboard.jsx";


import DoctorsList from "./pages/DoctorsList.jsx";
import Appointments from "./pages/Appointments.jsx";
import TodayAppointments from "./pages/TodayAppointments.jsx";
import AdminLayout from "./layout/AdminLayout.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, authenticate } = useAuth();

  useEffect(() => {
    if (location.pathname === '/')
      navigate('/login');

    if (location.pathname.endsWith('/admin'))
      navigate('/admin/dashboard');
  }, [location, navigate]);

  return (
    <>
      {
        isAuthenticated && (
          <button
            onClick={() => {
              authenticate(false);
              navigate('/login');
            }}
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              zIndex: 1000,
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Logout
          </button>
        )
      }

      <AppointmentProvider>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoutes>
              <AdminLayout />
            </ProtectedRoutes>
          }>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="doctors" element={<DoctorsList />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="today" element={<TodayAppointments />} />
          </Route>
        </Routes>
      </AppointmentProvider>
    </>
  );
}

export default App;
