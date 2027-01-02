import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from './page/Login';
import Signup from './page/Singup';
import AppLayout from './layout/AppLayout';
import Home from './page/Home';
import { Toaster } from 'sonner';
import { io } from 'socket.io-client';
import ProtectedRoute from './components/ProtectedRoute';
import ProfileWindow from './components/atom/ProfileWindow';
function App() {

  const socket = io(import.meta.env.VITE_PUBLIC_API.replace("/api", ""))


  return (
    <>

      <Toaster position="top-right" richColors />
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="/chat/:id" element={<Home />} />
            <Route path="chat/:id/info" element={<ProfileWindow />} />
            <Route path="profile" element={<ProfileWindow />} />
          </Route>
        </Route>
      </Routes>

    </>
  )
}

export default App