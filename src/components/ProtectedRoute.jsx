import { Navigate, Outlet } from 'react-router-dom'
import { userWrapper } from '@/context/UserContext'

function ProtectedRoute() {
    const { currentUser, loading } = userWrapper()

    if (loading) {
        return <div>Loading...</div>
    }

    return currentUser ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute