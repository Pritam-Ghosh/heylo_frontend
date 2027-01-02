
import { createContext, useContext, useEffect, useRef, useState } from "react"
import { api, ENDPOINT } from "@/lib/api"
import { useNavigate } from "react-router-dom"
import { socket } from "@/lib/socket"

const UserContext = createContext(null)

export function UserProvider({ children }) {
    const navigate = useNavigate()
    const [currentUser, setCurrentUserState] = useState(null)
    const [loading, setLoading] = useState(true)
    const authVersion = useRef(0)

    useEffect(() => {
        const requestVersion = authVersion.current
        const getProfile = async () => {
            try {
                const resp = await api.get(ENDPOINT.profile)
                if (requestVersion === authVersion.current) {
                    setCurrentUserState(resp.data.user)
                }
            } catch {
                if (requestVersion === authVersion.current) {
                    setCurrentUserState(null)
                }
            } finally {
                if (requestVersion === authVersion.current) {
                    setLoading(false)
                }
            }
        }

        getProfile()
    }, [])

    const setCurrentUser = (user) => {
        authVersion.current += 1
        setCurrentUserState(user)
        setLoading(false)
    }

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
