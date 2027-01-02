
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  Users,
  MessageCircle,
  Send,
  Zap
} from "lucide-react"

import { Link, useNavigate } from "react-router-dom"

import {
  Card,
  CardContent
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { api, ENDPOINT } from "@/lib/api"
import { toast } from "sonner"

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const navigate = useNavigate()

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
      const resp = await api.post(ENDPOINT.signup, formData)
      console.log("signup: ", resp)
      if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim() || !formData.confirmPassword.trim()) {
        toast.error("Please fill in all fields")
        return
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error("Password and confirm password do not match")
        return
      }

      if (resp.data.status === "success") {
        toast.success("Account created successfully!")
        navigate("/login")
        console.log("hi")
      }
      console.log("end")
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed")
    }
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#F8FBF9]">

      <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#E5F9EB] via-[#F0FBF3] to-[#DDF8E7] p-12 xl:p-16">

        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-green-300/20 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-green-200/30 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <img src="/heyloLogo.png" alt="Heylo logo" className="w-12 h-12 object-contain" />
          <span className="text-3xl font-bold tracking-tight text-[#102D20]">
            Heylo
          </span>
        </div>

        <div className="relative z-10 max-w-xl">

          <h2 className="text-5xl xl:text-6xl font-bold tracking-tight text-[#102D20] leading-tight">
            Connect with everyone.
          </h2>

          <p className="text-lg text-[#65776B] mt-4 max-w-md leading-relaxed">
            Create your account and start sharing moments with the people who matter.
          </p>

          <div className="relative flex justify-center items-center mt-12 mb-12">

            <div className="absolute w-80 h-80 rounded-full bg-[#04A784]/15" />

            <div className="relative w-64 h-64 rounded-[40px] bg-white shadow-2xl flex flex-col items-center justify-center gap-5 rotate-[-5deg]">

              <div className="w-24 h-24 rounded-3xl bg-[#E5F9EB] flex items-center justify-center">
                <Users size={48} className="text-[#04A784]" />
              </div>

              <div className="text-center">
                <h3 className="text-xl font-bold text-[#102D20]">
                  Your people. Your space.
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Every conversation matters.
                </p>
              </div>

              <div className="absolute -bottom-5 -right-5 w-14 h-14 rounded-2xl bg-[#04A784] flex items-center justify-center text-white shadow-lg">
                <MessageCircle size={28} />
              </div>

              <div className="absolute -top-5 -left-5 text-[#04A784]">
                <Zap size={35} />
              </div>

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

        <div className="w-full max-w-[440px]">

          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <img src="/heyloLogo.png" alt="Heylo logo" className="w-10 h-10 object-contain" />
            <span className="text-2xl font-bold text-[#102D20]">Heylo</span>
          </div>

          <Card className="border-gray-200 rounded-3xl shadow-xl shadow-green-900/5 bg-white">

            <CardContent className="p-6 sm:p-9 space-y-6">

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-[#102D20]">
                    Create account
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Join Heylo and start connecting.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">Full name</Label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      placeholder="Enter your full name"
                      className="h-12 pl-11 rounded-xl bg-[#F5FAF6] border-gray-200 focus-visible:ring-[#04A784]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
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
                  <Label htmlFor="password">Password</Label>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                    <Input
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      type="password"
                      placeholder="Create a password"
                      className="h-12 pl-11 rounded-xl bg-[#F5FAF6] border-gray-200 focus-visible:ring-[#04A784]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm password</Label>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      type="password"
                      placeholder="Confirm your password"
                      className="h-12 pl-11 rounded-xl bg-[#F5FAF6] border-gray-200 focus-visible:ring-[#04A784]"
                    />
                  </div>
                </div>

                <Button type="submit"

                  className="w-full h-12 rounded-xl bg-[#04A784] text-white hover:bg-[#04A784] text-base font-semibold shadow-md shadow-green-100"
                >
                  Create account
                  <ArrowRight size={19} className="ml-2" />
                </Button>
              </form>
              <p className="text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-[#04A784] hover:text-green-700">
                  Sign in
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
  )
}
