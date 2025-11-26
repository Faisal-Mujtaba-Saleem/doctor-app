import React from 'react'
import { useAuth } from '../context/AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';

export default function ProtectedRoutes({ children }) {
    const token = useAuth().isAuthenticated;
    const navigate = useNavigate();

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return children;
}
