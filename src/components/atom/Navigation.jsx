
import { NavLink } from "react-router-dom"
import {
  MessageCircle,
  CircleDot,
  Users,
  Settings,
  UserCircle,
  Bell
} from "lucide-react"
import { userWrapper } from "@/context/UserContext"

function Navigation() {
  const navItems = [
    { icon: MessageCircle, path: "/", label: "Chats" },
    // { icon: CircleDot, path: "/status", label: "Status" },
    // { icon: Users, path: "/communities", label: "Communities" }
  ]

const {currentUser} = userWrapper()

  return (
    <aside className="w-[76px] h-screen bg-white border-r border-gray-200 flex flex-col items-center py-5">

      <div className="mb-10">
        <img
          src="/heyloLogo.png"
          alt="Heylo"
          className="w-11 h-11 object-contain"
        />
      </div>

      <nav className="flex flex-col items-center gap-5 flex-1">

        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={item.label}
              className={({ isActive }) =>
                `w-12 h-12 flex items-center justify-center rounded-2xl transition-all ${
                  isActive
                    ? "bg-[#E5F9EB] text-[#04A784]"
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={23} strokeWidth={2} />
            </NavLink>
          )
        })}

      </nav>

      <div className="flex flex-col items-center gap-5">
{/* 
        <button
          type="button"
          title="Notifications"
          className="w-12 h-12 flex items-center justify-center rounded-2xl text-gray-500 hover:bg-gray-100"
        >
          <Bell size={22} />
        </button> */}

        <button
          type="button"
          title="Settings"
          className="w-12 h-12 flex items-center justify-center rounded-2xl text-gray-500 hover:bg-gray-100"
        >
          <Settings size={22} />
        </button>

<NavLink
    to="/profile"
    title="Profile"
    className={({ isActive }) =>
        `w-12 h-12 shrink-0 overflow-hidden flex items-center justify-center rounded-full transition-all ${
            isActive
                ? "bg-[#04A784] text-white ring-2 ring-[#04A784] ring-offset-2"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
        }`
    }
>
    {currentUser?.profilePhoto ? (
        <img
            src={currentUser.profilePhoto}
            alt="Profile"
            className="w-full h-full object-cover"
        />
    ) : (
        currentUser?.name?.charAt(0).toUpperCase() || "U"
    )}
</NavLink>

      </div>

    </aside>
  )
}

export default Navigation
