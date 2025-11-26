import React, { createContext, useContext, useState, useEffect } from "react"

// Proper Auth context providing auth state to the app
export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    // We do NOT store the JWT in JS-accessible storage for security.
    // Instead we rely on httpOnly cookie set by the server. We keep
    // an `isAuthenticated` boolean in context for UI state.
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    // On mount, check session by calling /api/auth/me
    useEffect(() => {
        const checkSession = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/auth/me', { credentials: 'include' })
                if (res.ok) setIsAuthenticated(true)
                else setIsAuthenticated(false)
            } catch (err) {
                setIsAuthenticated(false)
            }
        }
        checkSession()
    }, [])

    // authenticate will be used by Login to mark authenticated state.
    // If called with falsy value, we also call logout endpoint to clear cookie.
    const authenticate = async (value) => {
        if (value) {
            setIsAuthenticated(true)
        } else {
            try {
                await fetch('http://localhost:5000/api/auth/logout', { method: 'POST', credentials: 'include' })
                setIsAuthenticated(false)
            } catch (err) {
                // ignore
            }
            setIsAuthenticated(false)
        }
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, authenticate }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)