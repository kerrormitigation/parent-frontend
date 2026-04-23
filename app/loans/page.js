import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, DollarSign, FileText } from "lucide-react"

export default function LoansPage() {
  const loans = [
    { id: "L1", child: "Alex Johnson", amount: 2000, usedFor: "Term 1 fees", status: "active", remaining: 1380 },
    { id: "L2", child: "Sam Johnson", amount: 0, usedFor: null, status: "none", remaining: 0 },
  ]

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <CreditCard className="h-7 w-7 text-slate-600" aria-hidden />
            Student loans
          </h1>
          <p className="mt-1 text-muted-foreground">
            Education loans linked to school fees. Apply for a loan to cover due fees when needed.
          </p>
        </div>

        <Card className="mb-8 border-slate-200 bg-slate-50/50">
          <CardHeader>
            <CardTitle className="text-lg">How it works</CardTitle>
            <CardDescription>
              Student loans are tied to your fee account. You can apply for a loan to cover part or all of the due fees.
              Repayment is scheduled over the academic year. View your fees in the Fees section.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/fees">
              <Button variant="outline" className="gap-2">
                <DollarSign className="h-4 w-4" aria-hidden />
                Go to Fees
              </Button>
            </Link>
          </CardContent>
        </Card>

        <section aria-labelledby="loan-list-heading">
          <h2 id="loan-list-heading" className="mb-4 text-lg font-semibold">Loan status by child</h2>
          <div className="space-y-4">
            {loans.map((loan) => (
              <Card key={loan.id}>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-base">{loan.child}</CardTitle>
                    <CardDescription>
                      {loan.status === "active"
                        ? `$${loan.amount} loan · ${loan.usedFor} · $${loan.remaining} remaining`
                        : "No active loan"}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={loan.status === "active" ? "default" : "secondary"}
                  >
                    {loan.status}
                  </Badge>
                </CardHeader>
                {loan.status === "none" && (
                  <CardContent className="pt-0">
                    <Button size="sm" variant="outline" className="gap-2">
                      <FileText className="h-4 w-4" aria-hidden />
                      Apply for loan
                    </Button>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
