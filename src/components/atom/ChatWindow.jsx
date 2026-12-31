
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
import { useOutletContext } from "react-router-dom"
function ChatWindow({}) {
    const {selectedUser} = useOutletContext()
    const messages = [
        { id: 1, type: "received", message: "Hey!", time: "10:12 AM" },
        { id: 2, type: "received", message: "How are you?", time: "10:12 AM" },
        { id: 3, type: "sent", message: "Hey! I am good. 😊", time: "10:14 AM" },
        { id: 4, type: "sent", message: "How about you?", time: "10:14 AM" },
        { id: 5, type: "received", message: "I am also good!", time: "10:16 AM" },
        { id: 6, type: "received", message: "Are you free later today?", time: "10:16 AM" },
        { id: 7, type: "sent", message: "Yes, I am free. What's up?", time: "10:18 AM" },
        { id: 8, type: "received", message: "Can you send me the file?", time: "10:24 AM" }
    ]

    return (
        <div className="flex h-full w-full overflow-hidden bg-white">

         
            <div className="flex min-w-0 flex-1 flex-col">

          
                <div className="flex h-20 shrink-0 items-center justify-between border-b border-gray-100 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl font-semibold text-green-700">
                         {selectedUser?.name?.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900">{selectedUser?.name}</h2>
                            <p className="flex items-center gap-1.5 text-sm text-gray-500">
                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                Online
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-5 text-gray-600">
                        <button><Video size={22} /></button>
                        <button><Phone size={21} /></button>
                        <button><MoreVertical size={21} /></button>
                    </div>
                </div>

                {/* Messages */}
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
                            <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                                item.type === "sent"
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

                    <div className="flex justify-end">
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
                    </div>

                </div>

                {/* Message Composer */}
                <div className="flex h-20 shrink-0 items-center gap-3 border-t border-gray-100 px-5">
                    <button className="text-gray-500">
                        <Smile size={23} />
                    </button>

                    <button className="text-gray-500">
                        <Paperclip size={22} />
                    </button>

                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="h-12 min-w-0 flex-1 rounded-full bg-gray-100 px-5 text-sm outline-none focus:ring-2 focus:ring-green-100"
                    />

                    <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700">
                        <Send size={19} />
                    </button>
                </div>
            </div>

     
     
        </div>
    )
}

export default ChatWindow
