import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Sparkles } from "lucide-react"

export default function ChildrenPage() {
  const children = [
    { id: "1", name: "Alex Johnson", class: "Class 10-A", pendingAssignments: 2 },
    { id: "2", name: "Sam Johnson", class: "Class 8-B", pendingAssignments: 1 },
  ]

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Users className="h-7 w-7" aria-hidden />
          My Children
        </h1>
        <p className="mb-8 text-muted-foreground">
          Select a child to view homework, results, and AI-powered performance analytics.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {children.map((child) => (
            <Card key={child.id} className="overflow-hidden transition-shadow hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{child.name}</CardTitle>
                  <CardDescription>{child.class}</CardDescription>
                </div>
                <Badge variant="secondary">{child.pendingAssignments} pending</Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Link href={`/children/${child.id}`}>
                  <Button className="gap-2 w-full sm:w-auto">
                    <Sparkles className="h-4 w-4" aria-hidden />
                    Analytics & profile
                  </Button>
                </Link>
                <Link href={`/homework?child=${child.id}`}>
                  <Button variant="outline" className="gap-2 w-full sm:w-auto">
                    <BookOpen className="h-4 w-4" aria-hidden />
                    View homework
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
