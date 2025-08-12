import { Card, CardContent } from "@/components/ui/card";
import { QrCode, MousePointer, Calendar, TrendingUp } from "lucide-react";

interface Stats {
  totalQRs: number;
  totalClicks: number;
  todayUsage: number;
  averageClicks: number;
}

interface AnalyticsDashboardProps {
  stats?: Stats;
}

export default function AnalyticsDashboard({ stats }: AnalyticsDashboardProps) {
  if (!stats) return null;

  const statCards = [
    {
      icon: QrCode,
      value: stats.totalQRs,
      label: "إجمالي رموز QR",
      color: "text-primary",
      testId: "stat-total-qrs"
    },
    {
      icon: MousePointer,
      value: stats.totalClicks,
      label: "إجمالي النقرات",
      color: "text-accent",
      testId: "stat-total-clicks"
    },
    {
      icon: Calendar,
      value: stats.todayUsage,
      label: "استخدام اليوم",
      color: "text-warning",
      testId: "stat-today-usage"
    },
    {
      icon: TrendingUp,
      value: stats.averageClicks,
      label: "متوسط النقرات",
      color: "text-blue-500",
      testId: "stat-average-clicks"
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <Card key={index} className="bg-surface rounded-xl shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className={`${stat.color} text-2xl`} />
              </div>
              <div className="mr-4">
                <div 
                  className="text-2xl font-semibold text-secondary" 
                  data-testid={stat.testId}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
