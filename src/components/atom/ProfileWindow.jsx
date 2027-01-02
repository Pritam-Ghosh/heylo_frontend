import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    X, Phone, Video, Search, Bell, Star, Ban, Trash2, ChevronRight,
    Image as ImageIcon,
    Check,
    Pencil
} from 'lucide-react'
import { api, ENDPOINT } from '@/lib/api'

import { userWrapper } from '@/context/UserContext'

function ProfileWindow({ contact, onClose }) {
    const navigate = useNavigate()
const { currentUser, setCurrentUser, logout } = userWrapper()
    const user = contact || currentUser
    const photo = user?.profilePhoto
    const [uploading, setUploading] = useState(false)
    const [editing, setEditing] = useState(false)
    const [name, setName] = useState(null)
const [status, setStatus] = useState(null)

    const handleUploadPhoto = async (file) => {
        if (!file) return

        const formData = new FormData()
        formData.append("profilePhoto", file)

        setUploading(true)
        try {
            const response = await api.post(ENDPOINT.uploadProfilePhoto, formData)
            setCurrentUser(response.data.user)
        } catch (error) {
            console.log(error.response?.data?.message || error.message)
        } finally {
            setUploading(false)
        }
    }

    const handleUpdateName = async () => {
    if (!name.trim()) return
    try {
        const response = await api.patch(ENDPOINT.updateName, { name })
        setCurrentUser(response.data.user)
        setEditing(false)
    } catch (error) {
        console.log(error.response?.data?.message || error.message)
    }
}

const handleUpdateStatus = async () => {
    if (status === null) return
    try {
        const response = await api.patch(ENDPOINT.updateStatus, { status })
        setCurrentUser(response.data.user)
        setStatus(null)
    } catch (error) {
        console.log(error.response?.data?.message || error.message)
    }
}
    return (
        <>
            <section className="hidden w-full shrink-0 flex-col overflow-y-auto border-l border-gray-100 bg-white px-5 py-5 lg:flex">

                <div className="mb-8 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{contact ? "Contact Info" : "My Profile"}</h3>
                    <button onClick={contact ? onClose : () => navigate("/")} className="text-gray-500">
                        <X size={21} />
                    </button>
                </div>


                <div className="flex flex-col items-center border-b border-gray-100 pb-6">
                    <label className="relative mb-3 flex h-28 w-28 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-green-100 text-4xl font-semibold text-green-700">
                        {photo ? (
                            <img src={photo} alt="Profile" className="h-full w-full object-cover" />
                        ) : (
                            user?.name?.charAt(0).toUpperCase() || "U"
                        )}

                        {uploading && !contact && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-medium text-white">
                                Loading...
                            </div>
                        )}

                        {!contact && (
                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                disabled={uploading}
                                onChange={(e) => {
                                    const file = e.target.files[0]
                                    if (file) handleUploadPhoto(file)
                                    e.target.value = ""
                                }}
                            />
                        )}
                    </label>


<div className="flex items-center gap-2">
    <input
        value={contact ? contact.name : name ?? currentUser?.name ?? ""}
        readOnly={!!contact}
        maxLength={50}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !contact && handleUpdateName()}
        className="w-40 text-center"
    />

    {!contact && (
        <button onClick={handleUpdateName} className='flex-right'>
            <Check size={16} />
        </button>
    )}
</div>

                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        Online
                    </p>
                </div>

                {contact && (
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
                )}


<div className="border-b border-gray-100 py-5">
    <h4 className="mb-2 text-sm font-semibold text-gray-900">Status</h4>
    <div className='flex items-center justify-between'>
        <input
            value={contact ? contact.status ?? "" : status ?? currentUser?.status ?? ""}
            readOnly={!!contact}
            maxLength={100}
            onChange={(e) => setStatus(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !contact && handleUpdateStatus()}
            className="text-sm w-full text-gray-500 "
            placeholder={contact ? "No status" : "status..."}
        />

        {!contact && (
            <button onClick={handleUpdateStatus}>
                <Check color='gray' />
            </button>
        )}
    </div>
</div>

                {contact && (
                    <>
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
                                <ImageIcon size={19} />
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
                    </>
                )}
                <div className='flex justify-center items-center'>
        <button onClick={logout} className="mt-5 w-fit rounded bg-amber-500 px-2 py-1">
    Logout
</button>
                </div>


            </section>
        </>
    )
}

export default ProfileWindow