
import { useEffect, useState } from "react"
import { Search, Plus, MoreVertical, CheckCheck, Pin } from "lucide-react"
import { toast } from "sonner"
import { api, ENDPOINT } from "@/lib/api"
import { useNavigate } from "react-router-dom"

function ChatList({ setSelectedUser }) {

  const [activeFilter, setActiveFilter] = useState("All")
  const [search, setSearch] = useState("")
  const [userList, setUserList] = useState([])
  const chats = [
    {
      id: 1,
      name: "Ananya",
      message: "Hey! How are you?",
      time: "10:24 AM",
      avatar: "A",
      unread: 2,
      online: true,
      favorite: true,
      group: false
    },
    {
      id: 2,
      name: "Rahul",
      message: "See you tomorrow!",
      time: "09:45 AM",
      avatar: "R",
      unread: 0,
      online: false,
      favorite: false,
      group: false
    },
    {
      id: 3,
      name: "College Friends",
      message: "Amit: Let's plan a trip",
      time: "Yesterday",
      avatar: "C",
      unread: 5,
      online: false,
      favorite: true,
      group: true
    },
    {
      id: 4,
      name: "Priya",
      message: "Sent a photo",
      time: "Yesterday",
      avatar: "P",
      unread: 0,
      online: true,
      favorite: false,
      group: false
    },
    {
      id: 5,
      name: "Development Team",
      message: "Meeting at 5 PM",
      time: "Monday",
      avatar: "D",
      unread: 3,
      online: false,
      favorite: false,
      group: true
    }
  ]
  const [activeChat, setActiveChat] = useState(null)
  const navigate = useNavigate()
  // const filters = ["All", "Unread", "Favorites", "Groups"]
  const filters = []
  const filteredChats = chats.filter((chat) => {
    const matchesSearch = chat.name.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Unread" && chat.unread > 0) ||
      (activeFilter === "Favorites" && chat.favorite) ||
      (activeFilter === "Groups" && chat.group)

    return matchesSearch && matchesFilter
  })
  useEffect(() => {
    const handleSubmit = async () => {
      try {
        console.log("user:")
        const resp = await api.get(ENDPOINT.allUser)
        setUserList(resp.data.userList || [])
        console.log("userlist---:")
        console.log("userlist: ", resp)

        console.log("end")
      } catch (err) {
        toast.error(err.response?.data?.message || "Login failed")

      }
    }
    handleSubmit()
  }, [])

  return (
    <section className="w-[440px] shrink-0 h-screen bg-white border-r border-gray-200 flex flex-col">

      <header className="px-5 pt-5 pb-4">

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-[#102D20]">Heylo</h1>

          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600">
              <Plus size={23} />
            </button>

            <button className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600">
              <MoreVertical size={21} />
            </button>
          </div>
        </div>

        <div className="relative mb-4">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search or start a new chat"
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F5F7F5] outline-none text-sm focus:ring-2 focus:ring-[#20C66B]/30"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${activeFilter === filter
                ? "bg-[#E5F9EB] text-[#159B50]"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

      </header>

      <div className="flex-1 overflow-y-auto px-3">

        {userList?.length > 0 ? (
          userList.map((chat) => (
            <button

              key={chat._id}
              type="button"
              onClick={() => {
                setActiveChat(chat._id)
                setSelectedUser(chat)
                navigate(`/chat/${chat._id}`)
              }}
              className={`w-full flex items-center gap-3 px-2 py-4 text-left transition border-b border-gray-200 ${activeChat === chat._id
                  ? "bg-[#F3F4F6]"
                  : "hover:bg-[#fafafa]"
                }`}
            >

              <div className="relative shrink-0">
                <div className="w-12 h-12 overflow-hidden rounded-full bg-[#E5F9EB] text-[#159B50] flex items-center justify-center font-semibold text-lg">
                  {chat.profilePhoto ? (
                    <img
                      src={chat.profilePhoto}
                      alt={chat.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    chat.name?.charAt(0).toUpperCase()
                  )}
                </div>

                {chat.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#20C66B] border-2 border-white rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-gray-800 truncate">
                    {chat.name}
                  </h3>

                  <span className="text-xs text-gray-400 shrink-0">
                    {chat.time}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 mt-1">

                  <div className="flex items-center gap-1 min-w-0">
                    <CheckCheck size={16} className="text-[#20B968] shrink-0" />
                    <p className="text-sm text-gray-500 truncate">
                      {chat.message}
                    </p>
                  </div>

                  {chat.unread > 0 && (
                    <span className="min-w-5 h-5 px-1 rounded-full bg-[#20C66B] text-white text-xs flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}

                  {chat.favorite && chat.unread === 0 && (
                    <Pin size={14} className="text-gray-400 shrink-0" />
                  )}

                </div>
              </div>

            </button>
          ))
        ) : (
          <p className="text-center text-sm text-gray-400 mt-10">
            No conversations found
          </p>
        )}

      </div>

    </section>
  )
}

export default ChatList
