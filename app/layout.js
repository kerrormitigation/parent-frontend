import "./globals.css"
import { AuthProvider } from "@/context/AuthContext"
import { AppShell } from "@/components/AppShell"

export const metadata = {
  title: "Parent Portal - Edu SaaS",
  description: "View your children's homework, fees, results, and more",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  )
}
