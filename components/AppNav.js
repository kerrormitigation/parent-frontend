"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Home,
  Users,
  BookOpen,
  DollarSign,
  Award,
  ShoppingBag,
  CreditCard,
  LogIn,
  LogOut,
  User,
} from "lucide-react"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/children", label: "My Children", icon: Users },
  { href: "/homework", label: "Homework", icon: BookOpen },
  { href: "/fees", label: "Fees", icon: DollarSign },
  { href: "/results", label: "Results", icon: Award },
  { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { href: "/loans", label: "Loans", icon: CreditCard },
]

export function AppNav({ isLoggedIn = false }) {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="container mx-auto flex h-14 md:h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-lg font-bold text-slate-800 tracking-tight">Parent Portal</span>
        </Link>

        <nav
          className="flex flex-1 items-center justify-end gap-1 overflow-x-auto py-2 scrollbar-thin md:justify-center md:gap-0"
          aria-label="Main navigation"
        >
          <div className="flex items-center gap-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href || (href !== "/" && pathname.startsWith(href))
              return (
                <Link key={href} href={href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    className="gap-1.5 text-sm font-medium shrink-0"
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    <span className="hidden sm:inline">{label}</span>
                  </Button>
                </Link>
              )
            })}
          </div>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {isLoggedIn ? (
            <>
              <Link href="/account">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <User className="h-4 w-4" aria-hidden />
                  <span className="hidden sm:inline">Account</span>
                </Button>
              </Link>
              <Link href="/login?logout=1">
                <Button variant="outline" size="sm" className="gap-1.5">
                  <LogOut className="h-4 w-4" aria-hidden />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </Link>
            </>
          ) : (
            <Link href="/login">
              <Button size="sm" className="gap-1.5">
                <LogIn className="h-4 w-4" aria-hidden />
                <span className="hidden sm:inline">Login</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
