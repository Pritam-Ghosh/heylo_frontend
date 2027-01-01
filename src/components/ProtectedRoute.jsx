import { api, ENDPOINT } from '@/lib/api'
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
    const [isAuthenticated, setIsAuthenticated] = useState(null)

    useEffect(() => {
        const checkAuth = async () => {
            try {
                await api.get(ENDPOINT.profile)
                setIsAuthenticated(true)
            } catch (err) {
                setIsAuthenticated(false)
            }
        }

        checkAuth()
    }, [])

    if (isAuthenticated === null) {
        return <div>Loading...</div>
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute