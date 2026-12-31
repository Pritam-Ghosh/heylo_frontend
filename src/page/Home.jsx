import ChatWindow from '@/components/atom/ChatWindow'
import { api, ENDPOINT } from '@/lib/api'
import React, { useEffect } from 'react'

function Home() {


    useEffect(() => {
      const handleSubmit = async () => {
        // e.preventDefault()
        console.log("start")
        try {
          const resp = await api.get(ENDPOINT.profile)
          console.log("signup: ", resp)
          // if (!formData.email.trim() || !formData.password.trim()) {
          //   toast.error("Please fill in all fields")
          //   return
          // }
          // if (resp.data.status === "success") {
          //   toast.success("Login successfully!")
          //   // navigate("/")
          //   console.log("hi")
          // }
          console.log("end")
        } catch (err) {
          toast.error(err.response?.data?.message || "Login failed")

        }
      }
      handleSubmit()
    }, [])

  return (
<>

<ChatWindow/>
</>
  )
}

export default Home