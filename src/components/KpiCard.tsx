import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

export const KpiCard = ({ title, value, trend, variant = "default", className }: KpiCardProps) => {
  const variantClasses = {
    default: "bg-card border-border",
    success: "bg-success-light border-success/20",
    warning: "bg-warning-light border-warning/20",
    danger: "bg-danger-light border-danger/20",
  };

  return (
    <div
      className={cn(
        "p-5 rounded-lg border shadow-sm transition-shadow hover:shadow-md",
        variantClasses[variant],
        className
      )}
    >
      <div className="text-sm font-medium text-muted-foreground mb-2">{title}</div>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-semibold text-foreground">{value}</div>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-medium",
              trend.isPositive ? "text-success" : "text-danger"
            )}
          >
            {trend.isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{trend.value}</span>
          </div>
        )}
      </div>
    </div>
  );
};
