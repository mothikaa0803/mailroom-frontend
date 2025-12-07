import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "critical" | "secondary";
  className?: string;
}

export const Badge = ({ children, variant = "default", className }: BadgeProps) => {
  const variantClasses = {
    default: "bg-secondary text-secondary-foreground",
    success: "bg-success-light text-success border border-success/20",
    warning: "bg-warning-light text-warning border border-warning/20",
    danger: "bg-danger-light text-danger border border-danger/20",
    critical: "bg-critical text-critical-foreground",
    secondary: "bg-muted text-muted-foreground",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
