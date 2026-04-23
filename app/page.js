import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, DollarSign, Award, ShoppingBag } from "lucide-react"

export default function ParentHomePage() {
  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-emerald-50/30">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <section className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-slate-800 md:text-4xl">Welcome, Parent</h1>
          <p className="mt-2 max-w-xl mx-auto text-slate-600">
            Manage your children&apos;s education in one place — homework, fees, results, and more.
          </p>
        </section>

        {/* Quick access cards */}
        <section className="mb-14" aria-labelledby="quick-access-heading">
          <h2 id="quick-access-heading" className="sr-only">Quick access</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/children" className="group">
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader className="pb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20">
                    <Users className="h-6 w-6" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">My Children</CardTitle>
                  <CardDescription>View each child and their AI performance analytics.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/homework" className="group">
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader className="pb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20">
                    <BookOpen className="h-6 w-6" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Homework & Assignments</CardTitle>
                  <CardDescription>All homework and assignments from teachers.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/fees" className="group">
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader className="pb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200">
                    <DollarSign className="h-6 w-6" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Fees</CardTitle>
                  <CardDescription>View due fees, pay online, or explore student loans.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/results" className="group">
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader className="pb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-700 group-hover:bg-amber-200">
                    <Award className="h-6 w-6" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Results</CardTitle>
                  <CardDescription>Exams and report cards for all your children.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/marketplace" className="group sm:col-span-2 lg:col-span-1">
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader className="pb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet-100 text-violet-700 group-hover:bg-violet-200">
                    <ShoppingBag className="h-6 w-6" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Marketplace</CardTitle>
                  <CardDescription>School dress, uniforms, and merchandise.</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </section>

        {/* Fee section — summary on home */}
        <section className="mb-14 rounded-xl border bg-white p-6 shadow-sm md:p-8" aria-labelledby="fee-section-heading">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="fee-section-heading" className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-600" aria-hidden />
                Fee overview
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Next due: Mar 15, 2025 · Total due: $1,240
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/fees">
                <Button>View fees & pay</Button>
              </Link>
              <Link href="/loans">
                <Button variant="outline">Student loans</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Result section — summary on home */}
        <section className="mb-14 rounded-xl border bg-white p-6 shadow-sm md:p-8" aria-labelledby="result-section-heading">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="result-section-heading" className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-600" aria-hidden />
                Results
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Term 1 report cards are available. View and download for each child.
              </p>
            </div>
            <Link href="/results">
              <Button variant="outline">View all results</Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
