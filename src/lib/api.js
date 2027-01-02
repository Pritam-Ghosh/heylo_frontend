import axios from "axios"


export const ENDPOINT = {

// AUTH
login: "/auth/login",
signup: "/auth/signup",
profile: "/auth/profile",
allUser: "/auth/allUser",
logout: "/auth/logout",
    googleLogin: "/auth/google-login",
     messages: (userId) => `/messages/${userId}`,
     uploadProfilePhoto: "/auth/upload-profile-photo",
     updateName: "/auth/updateName",
     updateStatus: "/auth/updateStatus",
}



export const API_BASE_URL = import.meta.env.VITE_PUBLIC_API

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})