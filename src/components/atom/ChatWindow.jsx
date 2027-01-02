
import { socket } from "@/lib/socket"
import { api,ENDPOINT } from "@/lib/api"
import ProfileWindow from "./ProfileWindow"
import {
    Video,
    Phone,
    MoreVertical,
    Smile,
    Paperclip,
    Send,
    Search,
    X,
    Bell,
    Star,
    Image,
    Ban,
    Trash2,
    ChevronRight
} from "lucide-react"
import { useEffect, useState } from "react"

function ChatWindow({ selectedUser,currentUserId }) {
    console.log("ChatWindow mounted")
console.log("Selected User:", selectedUser?._id)
console.log("Current User:", currentUserId)
    console.log("Selected User:", selectedUser)
    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState([])
    const [showEmoji, setShowEmoji] = useState(false)
    const [presence, setPresence] = useState(null)
console.log("Current User ID:", currentUserId)
console.log("Selected User ID:", selectedUser?._id)
console.log("Message:", message)

const [profileUserId, setProfileUserId] = useState(null)
useEffect(() => {
    
    const handleReceiveMessage = (data) => {

if (String(data.senderId) !== String(selectedUser?._id)) return
        setMessages((prev) => [
            ...prev,
            {
                id: Date.now(),
                type: "received",
                message: data.message,
                time: new Date(data.time).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
            }
        ])
    }

    socket.on("receive-message", handleReceiveMessage)

    return () => {
        socket.off("receive-message", handleReceiveMessage)
    }
}, [selectedUser?._id])

const handleSend = () => {
    if (!message.trim() || !currentUserId || !selectedUser?._id) return

    const messageData = {
        senderId: currentUserId,
        receiverId: selectedUser._id,
        message: message.trim(),
        time: new Date()
    }

    socket.emit("send-message", messageData)

    setMessages((prev) => [
        ...prev,
        {
            id: Date.now(),
            type: "sent",
            message: messageData.message,
            time: new Date(messageData.time).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })
        }
    ])

    setMessage("")
}




useEffect(() => {
    if (!selectedUser?._id || !currentUserId) return

    const getMessages = async () => {
        try {
            const resp = await api.get(ENDPOINT.messages(selectedUser._id))

            setMessages(resp.data.messages.map((item) => ({
                id: item._id,
                type: String(item.sender) === String(currentUserId) ? "sent" : "received",
                message: item.message,
                time: new Date(item.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
            })))
        } catch (err) {
            console.log("Fetch messages error:", err.response?.data || err.message)
        }
    }

    getMessages()
}, [selectedUser?._id, currentUserId])
if (selectedUser?._id && profileUserId === selectedUser._id) {
    return <ProfileWindow contact={selectedUser} onClose={() => setProfileUserId(null)} />
}

useEffect(() => {
    const userId = selectedUser?._id
    if (!userId) return

    const update = (data) => {
        if (data.userId === userId) setPresence(data)
    }
    const ask = () => socket.emit("get-presence", userId, update)

    socket.on("presence", update)
    socket.on("connect", ask)
    ask()

    return () => {
        socket.off("presence", update)
        socket.off("connect", ask)
    }
}, [selectedUser?._id])

const current = presence?.userId === selectedUser?._id ? presence : null

const formatLastSeen = (value) => {
    const date = new Date(value)
    const time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })

    const daysAgo = Math.round(
        (new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 86400000
    )

    if (daysAgo === 0) return `last seen today at ${time}`
    if (daysAgo === 1) return `last seen yesterday at ${time}`
    if (daysAgo < 7) {
        return `last seen ${date.toLocaleDateString("en-IN", { weekday: "long" })} at ${time}`
    }
    return `last seen ${date.toLocaleDateString("en-IN")} at ${time}`
}

let statusText = ""
if (current?.online) {
    statusText = "online"
} else if (current?.lastSeen) {
    statusText = formatLastSeen(current.lastSeen)
}
    return (
        <div className="flex h-full w-full overflow-hidden bg-white">


            <div className="flex min-w-0 flex-1 flex-col">


                <div className="flex h-20 shrink-0 items-center justify-between border-b border-gray-100 px-6">
                    <div className="flex items-center gap-3">
                   <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-xl font-semibold text-green-700">
    {selectedUser?.profilePhoto ? (
        <img
            src={selectedUser.profilePhoto}
            alt={selectedUser.name}
            className="h-full w-full object-cover"
        />
    ) : (
        selectedUser?.name?.charAt(0).toUpperCase()
    )}
</div>

                        <div>
                            <h2 className="font-semibold text-gray-900">{selectedUser?.name}</h2>
{statusText && (
    <p className="text-xs text-gray-500">{statusText}</p>
)}
                        </div>
                    </div>

                    <div className="flex items-center gap-5 text-gray-600">
                        {/* <button><Video size={22} /></button>
                        <button><Phone size={21} /></button> */}
                        <button><MoreVertical size={21} /></button>
                    </div>
                </div>


                <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7FAF8] px-6 py-5">

                    <div className="flex justify-center">
                        <span className="rounded-full bg-white px-4 py-1.5 text-xs text-gray-500 shadow-sm">
                            Today
                        </span>
                    </div>

                    {messages.map((item) => (
                        <div
                            key={item.id}
                            className={`flex ${item.type === "sent" ? "justify-end" : "justify-start"}`}
                        >
                            <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${item.type === "sent"
                                ? "rounded-br-sm bg-[#DCFCE7]"
                                : "rounded-bl-sm border border-gray-100 bg-white"
                                }`}>
                                <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
                                    <p className="text-sm text-gray-800">{item.message}</p>
                                    <span className="whitespace-nowrap text-[11px] text-gray-500">
                                        {item.time}
                                        {item.type === "sent" && (
                                            <span className="ml-1 text-blue-500">✓✓</span>
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* <div className="flex justify-end">
                        <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-[#DCFCE7] p-2 shadow-sm">
                            <img
                                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
                                alt="Shared mountain"
                                className="h-48 w-72 rounded-xl object-cover"
                            />
                            <p className="mt-2 text-right text-[11px] text-gray-500">
                                10:20 AM <span className="ml-1 text-blue-500">✓✓</span>
                            </p>
                        </div>
                    </div> */}

                </div>

                <div className="flex h-20 shrink-0 items-center gap-3 border-t border-gray-100 px-5">
                    <button className="text-gray-500">
                        <Smile size={23} />
                    </button>

                    <button className="text-gray-500">
                        <Paperclip size={22} />
                    </button>

                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="h-12 min-w-0 flex-1 rounded-full bg-gray-100 px-5 text-sm outline-none focus:ring-2 focus:ring-green-100"
                    />

                    <button onClick={handleSend} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700">
                        <Send size={19} />
                    </button>
                </div>
            </div>



        </div>
    )
}

export default ChatWindow
