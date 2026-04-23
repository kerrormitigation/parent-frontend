import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen } from "lucide-react"

export default function HomeworkPage() {
  const assignments = [
    { id: 1, title: "Math Chapter 5 Exercises", class: "Class 10-A", dueDate: "Feb 25", status: "pending", teacher: "Mr. Smith" },
    { id: 2, title: "Essay - My Favorite Book", class: "Class 10-A", dueDate: "Feb 28", status: "submitted", teacher: "Ms. Brown" },
  ]

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold text-slate-800 flex items-center gap-2">
          <BookOpen className="h-7 w-7" aria-hidden />
          Homework & Assignments
        </h1>
        <p className="mb-8 text-muted-foreground">
          Homework and assignments from teachers appear here for your children.
        </p>

        <div className="space-y-4">
          {assignments.map((a) => (
            <Card key={a.id}>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-lg">{a.title}</CardTitle>
                  <CardDescription>{a.class} · {a.teacher} · Due {a.dueDate}</CardDescription>
                </div>
                <Badge variant={a.status === "submitted" ? "secondary" : "default"}>{a.status}</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Students can complete this in the Student Portal. You can track submission status here.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
