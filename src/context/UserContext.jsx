
import { createContext, useContext, useEffect, useState } from "react"
import { api, ENDPOINT } from "@/lib/api"

const UserContext = createContext(null)

export function UserProvider({ children }) {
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

    return (
        <UserContext.Provider value={{ currentUser, setCurrentUser, loading }}>
            {children}
        </UserContext.Provider>
    )
}

export function userWrapper() {
    return useContext(UserContext)
}
