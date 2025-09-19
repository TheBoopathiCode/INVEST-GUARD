import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    { label: "Scams Detected", value: "2,847", color: "text-red-600" },
    { label: "Users Protected", value: "45,231", color: "text-green-600" },
    { label: "Money Saved", value: "₹12.5Cr", color: "text-blue-600" },
    { label: "Platforms Verified", value: "1,234", color: "text-purple-600" },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="text-center">
          <CardContent className="pt-6">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
