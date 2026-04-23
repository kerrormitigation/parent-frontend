import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Download, ChevronRight } from "lucide-react"

export default function ResultsPage() {
  const results = [
    { id: "1", child: "Alex Johnson", class: "Class 10-A", term: "Term 1 - 2025", published: "Feb 20, 2025", grade: "A-" },
    { id: "2", child: "Sam Johnson", class: "Class 8-B", term: "Term 1 - 2025", published: "Feb 20, 2025", grade: "B+" },
  ]

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Award className="h-7 w-7 text-amber-600" aria-hidden />
            Results
          </h1>
          <p className="mt-1 text-muted-foreground">
            Exam results and report cards for your children. Download and view by term.
          </p>
        </div>

        <div className="space-y-4">
          {results.map((r) => (
            <Card key={r.id} className="overflow-hidden">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-lg">{r.child}</CardTitle>
                  <CardDescription>{r.class} · {r.term} · Published {r.published}</CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-sm font-semibold">{r.grade}</Badge>
                  <Button size="sm" variant="ghost" className="gap-1">
                    <Download className="h-4 w-4" aria-hidden />
                    Download
                  </Button>
                  <Link href={`/children/${r.id}`}>
                    <Button size="sm" variant="outline" className="gap-1">
                      View child <ChevronRight className="h-4 w-4" aria-hidden />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">
                  Full report card with subject-wise grades and comments available. View performance analytics on the child&apos;s profile.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
