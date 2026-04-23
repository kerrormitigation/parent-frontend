import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingBag, Shirt, Package } from "lucide-react"

export default function MarketplacePage() {
  const categories = [
    {
      id: "uniforms",
      title: "School uniforms & dress",
      description: "Official school shirts, trousers, skirts, and blazers.",
      icon: Shirt,
      items: [
        { name: "Boys blazer", price: 45, size: "S/M/L" },
        { name: "Girls blouse", price: 22, size: "S/M/L" },
        { name: "School tie", price: 12, size: "One size" },
      ],
    },
    {
      id: "merchandise",
      title: "Merchandise",
      description: "School-branded bags, stationery, and accessories.",
      icon: Package,
      items: [
        { name: "School backpack", price: 38, size: "—" },
        { name: "PE kit", price: 28, size: "S/M/L" },
        { name: "Sports bottle", price: 8, size: "—" },
      ],
    },
  ]

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ShoppingBag className="h-7 w-7 text-violet-600" aria-hidden />
            Marketplace
          </h1>
          <p className="mt-1 text-muted-foreground">
            Buy school dress, uniforms, and merchandise in one place.
          </p>
        </div>

        <div className="space-y-10">
          {categories.map((cat) => (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                  <cat.icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h2 id={`cat-${cat.id}`} className="text-lg font-semibold text-slate-800">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">{cat.description}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
                  <Card key={item.name} className="overflow-hidden transition-shadow hover:shadow-md">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{item.name}</CardTitle>
                      <CardDescription>
                        {item.size !== "—" ? `Sizes: ${item.size}` : "One size"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between pt-0">
                      <span className="text-lg font-semibold text-slate-800">${item.price}</span>
                      <Button size="sm">Add to cart</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>

        <Card className="mt-10 border-violet-100 bg-violet-50/50">
          <CardContent className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-slate-800">Need a different size or item?</p>
              <p className="text-sm text-muted-foreground">Contact the school office for custom orders.</p>
            </div>
            <Button variant="outline">Contact school</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
