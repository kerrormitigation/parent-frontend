import Link from "next/link"

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/children", label: "My Children" },
  { href: "/homework", label: "Homework" },
  { href: "/fees", label: "Fees" },
  { href: "/results", label: "Results" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/loans", label: "Loans" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-slate-50 mt-auto" role="contentinfo">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-800">Parent Portal</p>
            <p className="text-sm text-muted-foreground mt-0.5">
              Edu SaaS · Homework, fees, results, and more for your family.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-4">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/login"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Login
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © {year} Edu SaaS. For parents and schools.
          </p>
        </div>
      </div>
    </footer>
  )
}
