import { Suspense } from "react"
import { LoginForm } from "./LoginForm"

function LoginFallback() {
  return (
    <div className="min-h-full bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 animate-pulse">
        <div className="h-7 w-48 bg-muted rounded mx-auto mb-2" />
        <div className="h-4 w-64 bg-muted rounded mx-auto mb-6" />
        <div className="h-10 bg-muted rounded mb-4" />
        <div className="h-10 bg-muted rounded mb-4" />
        <div className="h-10 bg-muted rounded" />
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  )
}
