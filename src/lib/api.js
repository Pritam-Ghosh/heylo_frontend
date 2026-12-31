import axios from "axios"


export const ENDPOINT = {

// AUTH
login: "/auth/login",
signup: "/auth/signup",
profile: "/auth/profile",
    googleLogin: "/auth/google-login"
}



export const API_BASE_URL = import.meta.env.VITE_PUBLIC_API

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})