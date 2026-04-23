"use client"

import { AppNav } from "@/components/AppNav"
import { Footer } from "@/components/Footer"
import { useAuth } from "@/context/AuthContext"

export function AppShell({ children }) {
  const { isLoggedIn } = useAuth()
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <AppNav isLoggedIn={isLoggedIn} />
      <main id="main-content" className="flex-1 min-h-0 flex flex-col" role="main">
        {children}
      </main>
      <Footer />
    </div>
  )
}
