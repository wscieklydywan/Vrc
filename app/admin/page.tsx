"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { auth, db } from "@/lib/firebase"
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import AdminPanel from "@/components/admin-panel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lock, LogOut, AlertCircle, Loader2 } from "lucide-react"

export const dynamic = "force-dynamic"

async function checkIsAdmin(uid: string): Promise<boolean> {
  try {
    const userDoc = await getDoc(doc(db, "users", uid))
    return userDoc.exists() && userDoc.data()?.role === "admin"
  } catch (error) {
    console.error("Error checking admin status:", error)
    return false
  }
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null)
  const [isAdminUser, setIsAdminUser] = useState<boolean>(false)
  const [loading, setLoading] = useState(true)
  const [checkingAdmin, setCheckingAdmin] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loggingIn, setLoggingIn] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser)
      if (currentUser) {
        setCheckingAdmin(true)
        const adminStatus = await checkIsAdmin(currentUser.uid)
        setIsAdminUser(adminStatus)
        setCheckingAdmin(false)
      } else {
        setIsAdminUser(false)
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoggingIn(true)

    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      const adminStatus = await checkIsAdmin(result.user.uid)
      if (!adminStatus) {
        await signOut(auth)
        setError("Brak uprawnień administratora")
        setIsAdminUser(false)
      } else {
        setIsAdminUser(true)
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Błąd logowania"
      if (errorMessage.includes("invalid-credential") || errorMessage.includes("wrong-password")) {
        setError("Nieprawidłowy email lub hasło")
      } else if (errorMessage.includes("user-not-found")) {
        setError("Użytkownik nie istnieje")
      } else if (errorMessage.includes("too-many-requests")) {
        setError("Zbyt wiele prób. Spróbuj ponownie później")
      } else {
        setError("Błąd logowania. Spróbuj ponownie")
      }
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = async () => {
    await signOut(auth)
  }

  if (loading || checkingAdmin) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-[#252525] rounded-2xl p-8 shadow-xl border border-white/10">
            <div className="flex flex-col items-center mb-8">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mb-4">
                <Lock className="w-8 h-8 text-orange-500" />
              </div>
              <h1 className="text-2xl font-bold text-white">Panel Admina</h1>
              <p className="text-gray-400 mt-2 text-center">Zaloguj się aby uzyskać dostęp</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-gray-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Hasło</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-[#1a1a1a] border-white/10 text-white placeholder:text-gray-500"
                  required
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={loggingIn}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3"
              >
                {loggingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Logowanie...
                  </>
                ) : (
                  "Zaloguj się"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  if (!isAdminUser) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-[#252525] rounded-2xl p-8 shadow-xl border border-white/10 text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Brak dostępu</h1>
            <p className="text-gray-400 mb-6">Nie masz uprawnień administratora</p>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="border-white/10 text-white hover:bg-white/10 bg-[#252525]"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Wyloguj
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen overflow-hidden">
      <div className="absolute top-4 right-4 z-50">
        <Button
          onClick={handleLogout}
          variant="outline"
          size="sm"
          className="border-white/10 text-white hover:bg-white/10 bg-[#252525]"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Wyloguj
        </Button>
      </div>
      <AdminPanel />
    </div>
  )
}
