
import Navigation from "../components/atom/Navigation"
import ChatList from "../components/atom/ChatList"
import { Outlet } from "react-router-dom"
import { Toaster } from "sonner"
import { useState } from "react"

function AppLayout() {
  const [selectedUser, setSelectedUser] = useState(null)
  return (
    <>

      <main className="h-screen w-full flex overflow-hidden bg-[#F8FBF9]">
      <Navigation />
<ChatList setSelectedUser={setSelectedUser} />

      <section className="flex-1 min-w-0">
        <Outlet context={{ selectedUser }}/>
      </section>
    </main>
    </>
  
  )
}

export default AppLayout
