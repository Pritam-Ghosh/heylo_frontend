
import Navigation from "../components/atom/Navigation"
import ChatList from "../components/atom/ChatList"
import { Outlet } from "react-router-dom"
import { Toaster } from "sonner"

function AppLayout() {
  return (
    <>

      <main className="h-screen w-full flex overflow-hidden bg-[#F8FBF9]">
      <Navigation />
      <ChatList />

      <section className="flex-1 min-w-0">
        <Outlet />
      </section>
    </main>
    </>
  
  )
}

export default AppLayout
