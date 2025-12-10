import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  delay?: number;
}

export function StatCard({ title, value, unit, icon: Icon, trend, trendUp, className, delay = 0 }: StatCardProps) {
  return (
    <Card 
      className={cn(
        "glass-card overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_-10px_var(--color-primary)] group",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </CardTitle>
        <div className="p-2 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
          <Icon className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-heading font-bold text-foreground">
            {value}
          </span>
          {unit && (
            <span className="text-sm text-muted-foreground font-medium">
              {unit}
            </span>
          )}
        </div>
        {trend && (
          <p className={cn("text-xs mt-2 font-medium flex items-center", trendUp ? "text-primary" : "text-destructive")}>
            {trendUp ? "↑" : "↓"} {trend}
            <span className="text-muted-foreground ml-1">vs last week</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
