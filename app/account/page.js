"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/AuthContext"
import { User, Lock, ArrowLeft } from "lucide-react"

export default function AccountPage() {
  const { user, isLoggedIn } = useAuth()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState({ type: "", text: "" })
  const [loading, setLoading] = useState(false)

  async function handleChangePassword(e) {
    e.preventDefault()
    setMessage({ type: "", text: "" })
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "New password and confirm password do not match." })
      return
    }
    if (newPassword.length < 6) {
      setMessage({ type: "error", text: "New password must be at least 6 characters." })
      return
    }
    setLoading(true)
    // Mock: simulate API call
    await new Promise((r) => setTimeout(r, 600))
    setLoading(false)
    setMessage({ type: "success", text: "Password updated successfully." })
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-full bg-slate-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Sign in to access your account and change password.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/login">
              <Button>Go to login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to home
        </Link>

        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-8">
          <User className="h-7 w-7" aria-hidden />
          Account
        </h1>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Profile</CardTitle>
            <CardDescription>Logged in as</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium text-foreground">{user?.email ?? "—"}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lock className="h-4 w-4" aria-hidden />
              Change password
            </CardTitle>
            <CardDescription>Update your password to keep your account secure.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleChangePassword} className="space-y-4">
              {message.text && (
                <p
                  className={`text-sm rounded-md px-3 py-2 ${
                    message.type === "error"
                      ? "text-destructive bg-destructive/10"
                      : "text-emerald-700 bg-emerald-50"
                  }`}
                  role="alert"
                >
                  {message.text}
                </p>
              )}
              <div className="space-y-2">
                <label htmlFor="current-password" className="text-sm font-medium">
                  Current password
                </label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="new-password" className="text-sm font-medium">
                  New password
                </label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  minLength={6}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="confirm-password" className="text-sm font-medium">
                  Confirm new password
                </label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>
              <Button type="submit" disabled={loading}>
                {loading ? "Updating…" : "Update password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
