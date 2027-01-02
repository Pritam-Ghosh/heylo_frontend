
import {
  MessageCircle,
  Mail,
  Lock,
  Eye,
  ArrowRight,
  Moon,
  Zap,
  Users,
  Send,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { api, ENDPOINT } from "@/lib/api";
import { GoogleLogin } from "@react-oauth/google";
import { userWrapper } from "@/context/UserContext";

export default function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const navigate = useNavigate()
  const { setCurrentUser } = userWrapper()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("start")
    try {
      const resp = await api.post(ENDPOINT.login, formData)
      console.log("signup: ", resp)
      if (!formData.email.trim() || !formData.password.trim()) {
        toast.error("Please fill in all fields")
        return
      }
      if (resp.data.status === "success") {
        setCurrentUser(resp.data.user)
        toast.success("Login successfully!")
        navigate("/")
        console.log("hi")
      }
      console.log("end")
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed")

    }
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const resp = await api.post(ENDPOINT.googleLogin, {
        credential: credentialResponse.credential
      })

      if (resp.data.status === "success") {
        setCurrentUser(resp.data.user)
        toast.success("Google login successful!")
        navigate("/")
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Google login failed")
    }
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#F8FBF9]">


      <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#E5F9EB] via-[#F0FBF3] to-[#DDF8E7] p-12 xl:p-16">

        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-green-300/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-green-200/30 blur-3xl" />


        <div className="relative z-10 flex items-center gap-3">

          <div className="w-12">

            <img src="/heyloLogo.png" alt="Heylo logo" className="w-[100%] h-[100%] object-contain" />
          </div>


          <span className="text-3xl font-bold tracking-tight text-[#102D20]">
            Heylo
          </span>

        </div>


        <div className="relative z-10 max-w-xl">

          <h2 className="text-5xl xl:text-6xl font-bold tracking-tight text-[#102D20] leading-tight">
            Chat Instantly
          </h2>

          <p className="text-lg text-[#65776B] mt-4 max-w-md leading-relaxed">
            Stay close, share moments, and keep the conversation going.
          </p>

          <div className="relative flex justify-center items-center mt-8 mb-8">

            <div className="absolute w-80 h-80 rounded-full bg-[#04A784]/15" />

            <div className="relative w-64 h-[390px] rounded-[40px] border-[9px] border-[#53675B] bg-white shadow-2xl rotate-[-5deg] p-3">


              <div className="w-20 h-4 rounded-full bg-[#53675B] mx-auto mb-7" />


              <div className="flex items-center gap-2 border-b border-gray-200 pb-4">

                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-[#04A784]">
                  <Users size={19} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Ananya
                  </p>

                  <p className="text-xs text-gray-500">
                    Online
                  </p>
                </div>

                <span className="ml-auto w-2.5 h-2.5 rounded-full bg-[#04A784]" />

              </div>


              <div className="mt-8 space-y-5">

                <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3 w-fit">

                  <p className="text-sm text-gray-800">
                    Hey! 👋
                  </p>

                  <span className="text-[10px] text-gray-500">
                    10:24 AM
                  </span>

                </div>

                <div className="bg-[#DDF8E7] rounded-2xl rounded-tr-none p-3 ml-auto w-fit">

                  <p className="text-sm text-gray-800">
                    See you soon!
                  </p>

                  <span className="text-[10px] text-gray-500">
                    10:26 AM ✓✓
                  </span>

                </div>

              </div>


              <div className="absolute bottom-4 left-3 right-3 flex items-center gap-2 rounded-full bg-gray-100 p-2">

                <span className="text-xs text-gray-500 flex-1">
                  Type a message...
                </span>

                <div className="w-9 h-9 rounded-full bg-[#04A784] flex items-center justify-center text-white">
                  <Send size={16} />
                </div>

              </div>

            </div>


            <div className="absolute -bottom-2 left-4 bg-white border border-green-100 shadow-lg rounded-2xl p-4 text-[#04A784]">
              <MessageCircle size={32} />
            </div>

            <div className="absolute top-4 right-2 text-[#04A784]">
              <Zap size={35} />
            </div>

          </div>


          <div className="flex items-center gap-3">

            <div className="w-10 h-1 rounded-full bg-[#04A784]" />

            <p className="text-gray-500 text-sm">
              Simple conversations. Closer connections.
            </p>

          </div>

        </div>

        <p className="relative z-10 text-xs text-gray-500">
          © 2026 Heylo. All rights reserved.
        </p>

      </section>

      <section className="relative flex items-center justify-center px-5 py-12 sm:px-10">

        <Button
          variant="outline"
          size="icon"
          className="absolute top-6 right-6 rounded-full border-gray-200 bg-white"
          aria-label="Theme"
          type="button"
        >
          <Moon size={19} />
        </Button>

        <div className="w-full max-w-[440px]">



          <Card className="border-gray-200 rounded-3xl shadow-xl shadow-green-900/5 bg-white">

            <CardContent className="p-6 sm:p-9 space-y-6">

              <div>

                <h2 className="text-3xl font-bold tracking-tight text-[#102D20]">
                  Welcome back!
                </h2>

                <p className="text-gray-500 mt-2">
                  Sign in to continue your conversations.
                </p>

              </div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">

                  <Label htmlFor="email">
                    Email address
                  </Label>

                  <div className="relative">

                    <Mail
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={19}
                    />

                    <Input
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 pl-11 rounded-xl bg-[#F5FAF6] border-gray-200 focus-visible:ring-[#04A784]"
                    />

                  </div>

                </div>

                <div className="space-y-2">

                  <div className="flex justify-between items-center">

                    <Label htmlFor="password">
                      Password
                    </Label>

                    <Link
                      to="/forgot-password"
                      className="text-sm font-medium text-[#04A784] hover:text-green-700"
                    >
                      Forgot password?
                    </Link>

                  </div>

                  <div className="relative">

                    <Lock
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={19}
                    />

                    <Input
                      id="password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="h-12 pl-11 pr-11 rounded-xl bg-[#F5FAF6] border-gray-200 focus-visible:ring-[#04A784]"
                    />

                    <Eye
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={19}
                    />

                  </div>

                </div>


                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#04A784] text-white hover:bg-[#04A784] text-base font-semibold shadow-md shadow-green-100"
                >
                  Sign in
                  <ArrowRight size={19} className="ml-2" />
                </Button>
              </form>
              {/* Divider */}
              <div className="flex items-center gap-4">

                <div className="h-px bg-gray-200 flex-1" />

                <span className="text-xs text-gray-500">
                  OR CONTINUE WITH
                </span>

                <div className="h-px bg-gray-200 flex-1" />

              </div>

              {/* Google Button */}
              {/* <GoogleLogin
                type="button"
                variant="outline"
                className="w-full h-12 rounded-xl border-gray-200 hover:bg-gray-50"
                  onSuccess={handleGoogleSuccess}
  onError={() => console.log("Google Login Failed")}
              >


                <svg viewBox="0 0 48 48" className="w-5 h-5 mr-2">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.27 5.64c4.25-3.92 7.51-9.71 7.51-17.29Z" />
                  <path fill="#FBBC05" d="M10.54 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z" />
                  <path fill="#34A853" d="M24 48c6.47 0 11.9-2.13 15.86-5.79l-7.27-5.64c-2.02 1.36-4.62 2.16-8.59 2.16-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
                </svg>

                Continue with Google

              </GoogleLogin> */}
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error("Google login failed")}
              />

              {/* Register */}
              <p className="text-center text-sm text-gray-500">

                Don't have an account?{" "}

                <Link
                  to="/signup"
                  className="font-semibold text-[#04A784] hover:text-green-700"
                >
                  Create account
                </Link>

              </p>

            </CardContent>

          </Card>

          <p className="text-center text-xs text-gray-400 mt-6">
            Made with care for meaningful connections.
          </p>

        </div>

      </section>

    </main>
  );
}
