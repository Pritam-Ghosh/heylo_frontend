import React from 'react'

function ProfileWindow() {
    return (
        <>
            <section className="hidden w-80 shrink-0 flex-col overflow-y-auto border-l border-gray-100 bg-white px-5 py-5 lg:flex">

                <div className="mb-8 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Contact Info</h3>
                    <button className="text-gray-500">
                        <X size={21} />
                    </button>
                </div>


                <div className="flex flex-col items-center border-b border-gray-100 pb-6">
                    <div className="mb-3 flex h-28 w-28 items-center justify-center rounded-full bg-green-100 text-4xl font-semibold text-green-700">
                        A
                    </div>

                    <h2 className="text-xl font-semibold text-gray-900">Ananya</h2>

                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        Online
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-2 border-b border-gray-100 py-5">
                    <button className="flex flex-col items-center gap-2 rounded-xl bg-green-50 py-4 text-green-700 hover:bg-green-100">
                        <Phone size={21} />
                        <span className="text-xs font-medium">Audio</span>
                    </button>

                    <button className="flex flex-col items-center gap-2 rounded-xl bg-green-50 py-4 text-green-700 hover:bg-green-100">
                        <Video size={21} />
                        <span className="text-xs font-medium">Video</span>
                    </button>

                    <button className="flex flex-col items-center gap-2 rounded-xl bg-green-50 py-4 text-green-700 hover:bg-green-100">
                        <Search size={21} />
                        <span className="text-xs font-medium">Search</span>
                    </button>
                </div>


                <div className="border-b border-gray-100 py-5">
                    <h4 className="mb-2 text-sm font-semibold text-gray-900">About</h4>
                    <p className="text-sm text-gray-500">
                        Hey there! I am using Heylo. 😊
                    </p>
                </div>


                <div className="border-b border-gray-100 py-5">
                    <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-gray-900">
                            Media, Links and Docs
                        </h4>
                        <ChevronRight size={18} className="text-gray-400" />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        <img
                            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150"
                            alt="Mountain"
                            className="h-20 w-full rounded-lg object-cover"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=150"
                            alt="Forest"
                            className="h-20 w-full rounded-lg object-cover"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=150"
                            alt="Beach"
                            className="h-20 w-full rounded-lg object-cover"
                        />
                    </div>
                </div>
                <div className="space-y-5 py-5">
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                        <Bell size={19} />
                        Mute notifications
                    </div>

                    <div className="flex items-center gap-3 text-sm text-gray-700">
                        <Star size={19} />
                        Starred messages
                    </div>

                    <div className="flex items-center gap-3 text-sm text-gray-700">
                        <Image size={19} />
                        Media, Links and Docs
                    </div>
                </div>


                <div className="mt-auto space-y-5 border-t border-gray-100 pt-5">
                    <button className="flex items-center gap-3 text-sm text-red-500">
                        <Ban size={19} />
                        Block user
                    </button>

                    <button className="flex items-center gap-3 text-sm text-red-500">
                        <Trash2 size={19} />
                        Delete chat
                    </button>
                </div>

            </section>

        </>
    )
}

export default ProfileWindow