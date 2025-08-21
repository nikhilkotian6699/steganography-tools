"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Eye, EyeOff, Lock, Unlock, ImageIcon, Download, FileText, Shield, LogIn, X, Mail, LogOut } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface UserInterface {
  id: string
  name: string
  email: string
}

const AuthModal = ({
  showAuthModal,
  authMode,
  authForm,
  setAuthForm,
  showPassword,
  setShowPassword,
  isAuthLoading,
  handleAuth,
  closeAuthModal,
  switchAuthMode,
}: {
  showAuthModal: boolean
  authMode: "login" | "register"
  authForm: { name: string; email: string; password: string }
  setAuthForm: React.Dispatch<React.SetStateAction<{ name: string; email: string; password: string }>>
  showPassword: boolean
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>
  isAuthLoading: boolean
  handleAuth: (e: React.FormEvent) => Promise<void>
  closeAuthModal: () => void
  switchAuthMode: () => void
}) => {
  if (!showAuthModal) return null

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeAuthModal()
        }
      }}
    >
      <div className="bg-black border border-white/20 rounded-xl shadow-2xl w-full max-w-sm relative overflow-hidden">
        <div className="relative z-10 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">{authMode === "login" ? "Login" : "Register"}</h3>
            <Button
              type="button"
              onClick={closeAuthModal}
              variant="ghost"
              size="sm"
              className="text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all duration-200"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4" noValidate>
            {authMode === "register" && (
              <div>
                <Label htmlFor="auth-fullname" className="text-white font-medium mb-2 block">
                  Full Name
                </Label>
                <div className="relative">
                  <Input
                    id="auth-fullname"
                    name="fullname"
                    type="text"
                    placeholder="Enter your full name"
                    value={authForm.name}
                    onChange={(e) => setAuthForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="bg-black border-white/30 text-white placeholder-white/50 focus:border-white focus:ring-white/20 rounded-lg pl-10 py-2.5 transition-all duration-200"
                    disabled={isAuthLoading}
                    autoComplete="name"
                  />
                  <Shield className="w-4 h-4 text-white/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="auth-email" className="text-white font-medium mb-2 block">
                Email
              </Label>
              <div className="relative">
                <Input
                  id="auth-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="bg-black border-white/30 text-white placeholder-white/50 focus:border-white focus:ring-white/20 rounded-lg pl-10 py-2.5 transition-all duration-200"
                  disabled={isAuthLoading}
                  autoComplete="email"
                />
                <Mail className="w-4 h-4 text-white/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            <div>
              <Label htmlFor="auth-password" className="text-white font-medium mb-2 block">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="auth-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm((prev) => ({ ...prev, password: e.target.value }))}
                  className="bg-black border-white/30 text-white placeholder-white/50 focus:border-white focus:ring-white/20 rounded-lg pl-10 pr-10 py-2.5 transition-all duration-200"
                  disabled={isAuthLoading}
                  autoComplete={authMode === "login" ? "current-password" : "new-password"}
                />
                <Lock className="w-4 h-4 text-white/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors duration-200"
                  disabled={isAuthLoading}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isAuthLoading}
              className="w-full bg-white text-black hover:bg-gray-100 font-medium py-2.5 rounded-lg shadow-lg shadow-white/20 hover:shadow-xl hover:shadow-white/30 transition-all duration-200 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAuthLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span>{authMode === "login" ? "Signing in..." : "Creating account..."}</span>
                </div>
              ) : authMode === "login" ? (
                "Login"
              ) : (
                "Create Account"
              )}
            </Button>

            <div className="text-center pt-4">
              <p className="text-white/70 text-sm">
                {authMode === "login" ? "Don't have an account?" : "Already have an account?"}
              </p>
              <button
                type="button"
                onClick={switchAuthMode}
                className="mt-2 bg-white/10 text-white hover:bg-white/20 font-medium px-4 py-2 rounded-lg shadow-md shadow-white/10 hover:shadow-lg hover:shadow-white/20 transition-all duration-200 border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isAuthLoading}
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function SteganographyApp() {
  const [secretText, setSecretText] = useState("")
  const [isEncoding, setIsEncoding] = useState(false)
  const [isDecoding, setIsDecoding] = useState(false)
  const [decodedMessage, setDecodedMessage] = useState("")
  const [activeTab, setActiveTab] = useState("encode")
  const [encodeImagePreview, setEncodeImagePreview] = useState<string | null>(null)
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null)
  const [encodedImagePreview, setEncodedImagePreview] = useState<string | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const [showPassword, setShowPassword] = useState(false)

  const [user, setUser] = useState<UserInterface | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(false)
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  })

  const encodeImageRef = useRef<HTMLInputElement>(null)
  const decodeOriginalRef = useRef<HTMLInputElement>(null)
  const decodeEncodedRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const { toast } = useToast()

  useEffect(() => {
    const savedUsers = localStorage.getItem("steganocrypt_users")
    const currentUser = localStorage.getItem("steganocrypt_current_user")

    if (!savedUsers) {
      // Pre-populate test user
      const testUsers = [
        {
          id: "test-user-1",
          name: "nikhil",
          email: "nikhilkotian6699@gmail.com",
          password: "1234",
        },
      ]
      localStorage.setItem("steganocrypt_users", JSON.stringify(testUsers))
    }

    if (currentUser) {
      setUser(JSON.parse(currentUser))
    }
  }, [])

  const validateForm = () => {
    if (authMode === "register") {
      if (!authForm.name.trim()) {
        toast({
          title: "Name required",
          description: "Please enter your full name.",
          variant: "destructive",
        })
        return false
      }
      if (authForm.name.trim().length < 2) {
        toast({
          title: "Invalid name",
          description: "Name must be at least 2 characters long.",
          variant: "destructive",
        })
        return false
      }
    }

    if (!authForm.email.trim()) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      })
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(authForm.email.trim())) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      return false
    }

    if (!authForm.password.trim()) {
      toast({
        title: "Password required",
        description: "Please enter your password.",
        variant: "destructive",
      })
      return false
    }

    if (authMode === "register" && authForm.password.length < 4) {
      toast({
        title: "Password too short",
        description: "Password must be at least 4 characters long.",
        variant: "destructive",
      })
      return false
    }

    return true
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!validateForm()) {
      return
    }

    setIsAuthLoading(true)

    try {
      // Add small delay to prevent rapid clicking
      await new Promise((resolve) => setTimeout(resolve, 300))

      const savedUsers = JSON.parse(localStorage.getItem("steganocrypt_users") || "[]")

      if (authMode === "register") {
        const existingUser = savedUsers.find((user: any) => user.email.toLowerCase() === authForm.email.toLowerCase())
        if (existingUser) {
          toast({
            title: "Email already registered",
            description: "This email is already registered. Please login instead.",
            variant: "destructive",
          })
          setIsAuthLoading(false)
          return
        }

        const newUser = {
          id: Date.now().toString(),
          name: authForm.name.trim(),
          email: authForm.email.toLowerCase().trim(),
          password: authForm.password,
        }

        const updatedUsers = [...savedUsers, newUser]
        localStorage.setItem("steganocrypt_users", JSON.stringify(updatedUsers))

        const userForState = { id: newUser.id, name: newUser.name, email: newUser.email }
        localStorage.setItem("steganocrypt_current_user", JSON.stringify(userForState))
        setUser(userForState)

        setAuthForm({ name: "", email: "", password: "" })
        setShowPassword(false)
        setShowAuthModal(false)

        toast({
          title: "Registration successful!",
          description: `Welcome to SteganoCrypt, ${newUser.name}!`,
        })
      } else {
        const foundUser = savedUsers.find(
          (user: any) =>
            user.email.toLowerCase() === authForm.email.toLowerCase() && user.password === authForm.password,
        )

        if (foundUser) {
          const userForState = { id: foundUser.id, name: foundUser.name, email: foundUser.email }
          localStorage.setItem("steganocrypt_current_user", JSON.stringify(userForState))
          setUser(userForState)

          setAuthForm({ name: "", email: "", password: "" })
          setShowPassword(false)
          setShowAuthModal(false)

          toast({
            title: "Login successful!",
            description: `Welcome back, ${foundUser.name}!`,
          })
        } else {
          toast({
            title: "Invalid credentials",
            description: "Please check your email and password and try again.",
            variant: "destructive",
          })
        }
      }
    } catch (error) {
      console.error("Authentication error:", error)
      toast({
        title: "Authentication failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsAuthLoading(false)
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("steganocrypt_current_user")
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    })
  }

  const handleEncodeImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => setEncodeImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleOriginalImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => setOriginalImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleEncodedImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => setEncodedImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const textToBinary = (text: string): string => {
    let binaryMessage = ""
    for (let i = 0; i < text.length; i++) {
      const binaryChar = text[i].charCodeAt(0).toString(2)
      binaryMessage += "0".repeat(8 - binaryChar.length) + binaryChar
    }
    return binaryMessage
  }

  const binaryToText = (binaryMessage: string): string => {
    let textMessage = ""
    for (let i = 0; i < binaryMessage.length; i += 8) {
      const byte = binaryMessage.substr(i, 8)
      const charCode = Number.parseInt(byte, 2)
      if (charCode === 0) break // Stop at null terminator
      textMessage += String.fromCharCode(charCode)
    }
    return textMessage
  }

  const loadImageFromFile = (file: File): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = URL.createObjectURL(file)
    })
  }

  const encodeMessage = useCallback(async () => {
    if (!encodeImageRef.current?.files?.[0] || !secretText.trim()) {
      toast({
        title: "Missing inputs",
        description: "Please select an image and enter secret text.",
        variant: "destructive",
      })
      return
    }

    setIsEncoding(true)
    try {
      const file = encodeImageRef.current.files[0]
      const img = await loadImageFromFile(file)

      const canvas = canvasRef.current!
      const ctx = canvas.getContext("2d")!

      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const pixels = imageData.data

      const binaryMessage = textToBinary(secretText + "\0")

      let index = 0
      for (let i = 0; i < pixels.length; i += 4) {
        for (let j = 0; j < 3; j++) {
          if (index < binaryMessage.length) {
            const bit = Number.parseInt(binaryMessage[index])

            if (bit === 1 && pixels[i + j] < 255) {
              pixels[i + j]++
            } else if (bit === 1 && pixels[i + j] === 255) {
              pixels[i + j]--
            }

            index++
          }
        }
      }

      ctx.putImageData(imageData, 0, 0)

      const link = document.createElement("a")
      link.download = "encoded_image.png"
      link.href = canvas.toDataURL()
      link.click()

      toast({
        title: "Success!",
        description: "Message encoded and image downloaded.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to encode message.",
        variant: "destructive",
      })
    } finally {
      setIsEncoding(false)
    }
  }, [secretText, toast])

  const decodeMessage = useCallback(async () => {
    if (!decodeOriginalRef.current?.files?.[0] || !decodeEncodedRef.current?.files?.[0]) {
      toast({
        title: "Missing inputs",
        description: "Please select both original and encoded images.",
        variant: "destructive",
      })
      return
    }

    setIsDecoding(true)
    try {
      const originalFile = decodeOriginalRef.current.files[0]
      const encodedFile = decodeEncodedRef.current.files[0]

      const [originalImg, encodedImg] = await Promise.all([
        loadImageFromFile(originalFile),
        loadImageFromFile(encodedFile),
      ])

      const canvas1 = document.createElement("canvas")
      const canvas2 = document.createElement("canvas")
      const ctx1 = canvas1.getContext("2d")!
      const ctx2 = canvas2.getContext("2d")!

      canvas1.width = canvas2.width = originalImg.width
      canvas1.height = canvas2.height = originalImg.height

      ctx1.drawImage(originalImg, 0, 0)
      ctx2.drawImage(encodedImg, 0, 0)

      const originalData = ctx1.getImageData(0, 0, canvas1.width, canvas1.height).data
      const encodedData = ctx2.getImageData(0, 0, canvas2.width, canvas2.height).data

      let decodedBinary = ""

      for (let i = 0; i < originalData.length; i += 4) {
        for (let j = 0; j < 3; j++) {
          const originalValue = originalData[i + j]
          const encodedValue = encodedData[i + j]

          decodedBinary += originalValue !== encodedValue ? "1" : "0"
        }
      }

      const decoded = binaryToText(decodedBinary)
      setDecodedMessage(decoded)

      toast({
        title: "Success!",
        description: "Message decoded successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to decode message.",
        variant: "destructive",
      })
    } finally {
      setIsDecoding(false)
    }
  }, [toast])

  const closeAuthModal = () => {
    setShowAuthModal(false)
    setAuthForm({ name: "", email: "", password: "" })
    setShowPassword(false)
    setAuthMode("login")
  }

  const switchAuthMode = () => {
    setAuthMode(authMode === "login" ? "register" : "login")
    setAuthForm({ name: "", email: "", password: "" })
    setShowPassword(false)
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col" style={{ fontFamily: "Arial, sans-serif" }}>
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-white rounded-lg shadow-lg">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">SteganoCrypt</h1>
                <p className="text-sm text-gray-400">Advanced Image Steganography</p>
              </div>
            </div>
            <div className="flex items-center">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-white font-medium">Welcome, {user.name}</p>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </div>
                  <Button
                    onClick={handleLogout}
                    className="bg-white text-black hover:bg-gray-100 font-medium px-6 py-2.5 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-white text-black hover:bg-gray-100 font-medium px-8 py-2.5 shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login / Register
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col">
        <div className="max-w-7xl mx-auto px-6 py-6 flex-1 flex flex-col">
          <div className="mb-6">
            <div className="flex justify-center">
              <div className="bg-gray-900 p-1 rounded-xl border border-gray-700 shadow-lg">
                <div className="flex space-x-1">
                  <button
                    onClick={() => setActiveTab("encode")}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === "encode"
                        ? "bg-white text-black shadow-lg hover:shadow-xl"
                        : "text-gray-400 hover:text-white hover:bg-gray-800 shadow-md hover:shadow-lg"
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    <span>Encode Message</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("decode")}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === "decode"
                        ? "bg-white text-black shadow-lg hover:shadow-xl"
                        : "text-gray-400 hover:text-white hover:bg-gray-800 shadow-md hover:shadow-lg"
                    }`}
                  >
                    <Unlock className="w-4 h-4" />
                    <span>Decode Message</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            {activeTab === "encode" && (
              <div className="flex flex-col space-y-6">
                <div>
                  <Card className="bg-gray-900 border-gray-700 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-white text-lg">
                        <div className="p-1.5 bg-blue-500/20 rounded-lg">
                          <ImageIcon className="w-4 h-4 text-blue-400" />
                        </div>
                        Select Image
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-center">
                        <div className="relative w-full max-w-md">
                          <Input
                            type="file"
                            accept="image/*"
                            ref={encodeImageRef}
                            onChange={handleEncodeImageChange}
                            className="bg-gray-800 border-gray-600 text-white file:bg-white file:text-black file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4 file:text-sm hover:file:bg-gray-100 file:shadow-md hover:file:shadow-lg file:transition-all file:duration-200 text-center"
                          />
                        </div>
                      </div>

                      {encodeImagePreview && (
                        <div className="p-4 bg-gray-800 rounded-lg border border-gray-600 shadow-md">
                          <img
                            src={encodeImagePreview || "/placeholder.svg"}
                            alt="Preview"
                            className="w-full h-40 object-cover rounded-lg shadow-md"
                          />
                          <p className="text-sm text-gray-400 mt-2 text-center">Image loaded successfully</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card className="bg-gray-900 border-gray-700 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-white text-lg">
                        <div className="p-1.5 bg-yellow-500/20 rounded-lg">
                          <FileText className="w-4 h-4 text-yellow-400" />
                        </div>
                        Secret Message
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="secret-text" className="text-gray-300 font-medium">
                          Enter your confidential message
                        </Label>
                        <Textarea
                          id="secret-text"
                          placeholder="Type your secret message here..."
                          value={secretText}
                          onChange={(e) => setSecretText(e.target.value)}
                          rows={4}
                          className="mt-2 bg-gray-800 border-gray-600 text-white placeholder-gray-500 resize-none focus:border-blue-500 focus:ring-blue-500 shadow-md focus:shadow-lg transition-all duration-200"
                        />
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-sm text-gray-500">Characters: {secretText.length}</p>
                          {secretText.length > 0 && (
                            <button
                              onClick={() => setSecretText("")}
                              className="text-sm text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-red-900/20 transition-all duration-200"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>

                      <Button
                        onClick={encodeMessage}
                        disabled={isEncoding || !secretText.trim() || !encodeImagePreview}
                        className="w-full bg-white text-black hover:bg-gray-100 font-medium py-3 disabled:bg-gray-600 disabled:text-gray-400 shadow-lg hover:shadow-xl transition-all duration-200"
                      >
                        {isEncoding ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                            <span>Encoding...</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <Download className="w-4 h-4" />
                            <span>Encode & Download</span>
                          </div>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "decode" && (
              <div className="flex flex-col space-y-6">
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-gray-900 border-gray-700 shadow-lg">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-white text-lg">
                          <div className="p-1.5 bg-green-500/20 rounded-lg">
                            <ImageIcon className="w-4 h-4 text-green-400" />
                          </div>
                          Original Image
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-center">
                          <div className="relative w-full">
                            <Input
                              type="file"
                              accept="image/*"
                              ref={decodeOriginalRef}
                              onChange={handleOriginalImageChange}
                              className="bg-gray-800 border-gray-600 text-white file:bg-white file:text-black file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4 file:text-sm hover:file:bg-gray-100 file:shadow-md hover:file:shadow-lg file:transition-all file:duration-200 text-center"
                            />
                          </div>
                        </div>
                        {originalImagePreview && (
                          <div className="p-4 bg-gray-800 rounded-lg border border-gray-600 shadow-md">
                            <img
                              src={originalImagePreview || "/placeholder.svg"}
                              alt="Original"
                              className="w-full h-32 object-cover rounded-lg shadow-md"
                            />
                            <p className="text-sm text-gray-400 mt-2 text-center">Original image loaded</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-900 border-gray-700 shadow-lg">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-white text-lg">
                          <div className="p-1.5 bg-purple-500/20 rounded-lg">
                            <Lock className="w-4 h-4 text-purple-400" />
                          </div>
                          Encoded Image
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-center">
                          <div className="relative w-full">
                            <Input
                              type="file"
                              accept="image/*"
                              ref={decodeEncodedRef}
                              onChange={handleEncodedImageChange}
                              className="bg-gray-800 border-gray-600 text-white file:bg-white file:text-black file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4 file:text-sm hover:file:bg-gray-100 file:shadow-md hover:file:shadow-lg file:transition-all file:duration-200 text-center"
                            />
                          </div>
                        </div>
                        {encodedImagePreview && (
                          <div className="p-4 bg-gray-800 rounded-lg border border-gray-600 shadow-md">
                            <img
                              src={encodedImagePreview || "/placeholder.svg"}
                              alt="Encoded"
                              className="w-full h-32 object-cover rounded-lg shadow-md"
                            />
                            <p className="text-sm text-gray-400 mt-2 text-center">Encoded image loaded</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={decodeMessage}
                    disabled={isDecoding || !originalImagePreview || !encodedImagePreview}
                    className="w-full bg-white text-black hover:bg-gray-100 font-medium py-3 disabled:bg-gray-600 disabled:text-gray-400 shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    {isDecoding ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                        <span>Decoding...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>Reveal Hidden Message</span>
                      </div>
                    )}
                  </Button>

                  <Card className="bg-gray-900 border-gray-700 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-white text-lg">
                        <div className="p-1.5 bg-yellow-500/20 rounded-lg">
                          <FileText className="w-4 h-4 text-yellow-400" />
                        </div>
                        Secret Message
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {decodedMessage ? (
                        <div>
                          <Label className="text-gray-300 font-medium">Decoded Secret Message</Label>
                          <div className="mt-2 p-4 bg-green-900/30 border border-green-700 rounded-lg shadow-md">
                            <div className="flex items-start justify-between">
                              <p className="text-green-100 whitespace-pre-wrap font-mono leading-relaxed flex-1">
                                {decodedMessage}
                              </p>
                              <button
                                onClick={() => navigator.clipboard.writeText(decodedMessage)}
                                className="ml-4 p-2 text-green-400 hover:text-green-300 flex-shrink-0 bg-green-900/50 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                                title="Copy to clipboard"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <div className="p-4 bg-gray-800 rounded-full w-20 h-20 mx-auto mb-4 shadow-md">
                            <EyeOff className="w-12 h-12 text-gray-500" />
                          </div>
                          <p className="text-gray-400 text-lg">Upload both images to reveal the hidden message</p>
                          <p className="text-gray-500 mt-2">The secret will appear here once decoded</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-800 bg-black/50 backdrop-blur-sm py-8 mt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-white rounded-lg shadow-lg">
                  <Shield className="w-5 h-5 text-black" />
                </div>
                <span className="text-lg font-bold text-white">SteganoCrypt</span>
              </div>
              <p className="text-gray-400">Advanced steganography tool for hiding secret messages in images.</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• Invisible message embedding</li>
                <li>• Lossless image quality</li>
                <li>• Secure pixel manipulation</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Security</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• Client-side processing</li>
                <li>• No data transmission</li>
                <li>• Complete privacy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-4 text-center">
            <p className="text-gray-500">© 2024 SteganoCrypt. Advanced image steganography technology.</p>
          </div>
        </div>
      </footer>

      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      <AuthModal
        showAuthModal={showAuthModal}
        authMode={authMode}
        authForm={authForm}
        setAuthForm={setAuthForm}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        isAuthLoading={isAuthLoading}
        handleAuth={handleAuth}
        closeAuthModal={closeAuthModal}
        switchAuthMode={switchAuthMode}
      />
    </div>
  )
}
