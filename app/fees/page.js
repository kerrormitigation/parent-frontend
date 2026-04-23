import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, CreditCard, Calendar } from "lucide-react"

export default function FeesPage() {
  const feeItems = [
    { id: "1", child: "Alex Johnson", term: "Term 1 - 2025", amount: 620, dueDate: "Mar 15, 2025", status: "due" },
    { id: "2", child: "Sam Johnson", term: "Term 1 - 2025", amount: 620, dueDate: "Mar 15, 2025", status: "due" },
  ]
  const totalDue = feeItems.reduce((s, f) => s + f.amount, 0)

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <DollarSign className="h-7 w-7 text-emerald-600" aria-hidden />
              Fees
            </h1>
            <p className="mt-1 text-muted-foreground">View due fees and pay online. Need help? Check student loans.</p>
          </div>
          <Link href="/loans">
            <Button variant="outline" className="gap-2">
              <CreditCard className="h-4 w-4" aria-hidden />
              Student loans
            </Button>
          </Link>
        </div>

        <Card className="mb-8 border-emerald-200 bg-emerald-50/50">
          <CardHeader>
            <CardTitle className="text-lg">Total due</CardTitle>
            <CardDescription>Amount outstanding across all children</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-emerald-700">${totalDue.toLocaleString()}</p>
            <p className="mt-1 text-sm text-muted-foreground">Due by Mar 15, 2025</p>
          </CardContent>
        </Card>

        <section aria-labelledby="fee-list-heading">
          <h2 id="fee-list-heading" className="mb-4 text-lg font-semibold">Fee breakdown</h2>
          <div className="space-y-4">
            {feeItems.map((item) => (
              <Card key={item.id}>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-base">{item.child}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <Calendar className="h-3.5 w-3.5" /> Due {item.dueDate} · {item.term}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold">${item.amount}</span>
                    <Badge variant={item.status === "due" ? "default" : "secondary"}>{item.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button size="sm">Pay now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
