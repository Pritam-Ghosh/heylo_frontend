import ChatWindow from '@/components/atom/ChatWindow'
import { userWrapper } from '@/context/UserContext'

import { socket } from '@/lib/socket'
import { MessageCircle } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useOutletContext, useParams } from 'react-router-dom'

function Home() {
  const { selectedUser } = useOutletContext();
  // const [currentUser, setCurrentUser] = useState(null);
const { currentUser, loading } = userWrapper()


  // useEffect(() => {
  //   const handleProfile = async () => {
  //     try {
  //       const resp = await api.get(ENDPOINT.profile)
  //       console.log("profile: ", resp)
  //       setCurrentUser(resp.data.user)
  //     } catch (err) {
  //       console.log("err: ", err.message)
  //     }
  //   }
  //   handleProfile()
  // }, [])

  useEffect(() => {
    const userId = currentUser?._id
    console.log("user: ", userId)
    if (!userId) return
    socket.connect()
    socket.emit("join-room", userId)

    return () => {
      socket.disconnect()
    }
  }, [currentUser])

if (loading) return <div>Loading...</div>
  if (!selectedUser) {
    return <>
      <div className="flex h-full flex-col items-center justify-center bg-muted/30">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <MessageCircle size={38} className="text-primary" />
        </div>

        <h2 className="text-2xl font-semibold text-foreground">
          Welcome to Heylo
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Select a conversation to start chatting.
        </p>
      </div>
    </>
  }
  return <ChatWindow selectedUser={selectedUser} currentUserId={currentUser?._id} />






}

export default Home