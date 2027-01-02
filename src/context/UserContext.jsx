
import { createContext, useContext, useEffect, useState } from "react"
import { api, ENDPOINT } from "@/lib/api"
import { useNavigate } from "react-router-dom"
import { socket } from "@/lib/socket"

const UserContext = createContext(null)

export function UserProvider({ children }) {
    const navigate = useNavigate()
    const [currentUser, setCurrentUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const getProfile = async () => {
            try {
                const resp = await api.get(ENDPOINT.profile)
                setCurrentUser(resp.data.user)
            } catch (err) {
                setCurrentUser(null)
            } finally {
                setLoading(false)
            }
        }

        getProfile()
    }, [])

    const logout = async () => {
    try {
        await api.post(ENDPOINT.logout)
        setCurrentUser(null)
        navigate("/login")
    } catch (error) {
        console.log(error.response?.data?.message || error.message)
    }
}
useEffect(() => {
    if (!currentUser?._id) return
    socket.connect()
    return () => socket.disconnect()
}, [currentUser?._id])
    return (
        <UserContext.Provider value={{ currentUser, setCurrentUser, loading,logout }}>
            {children}
        </UserContext.Provider>
    )
}

export function userWrapper() {
    return useContext(UserContext)
}
