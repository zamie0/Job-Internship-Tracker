import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: 'primary' | 'accent' | 'pending' | 'expired' | 'interest';
  subtitle?: string;
}

const StatCard = ({ title, value, icon: Icon, color, subtitle }: StatCardProps) => {
  const colorStyles = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    pending: "bg-status-pending/10 text-status-pending",
    expired: "bg-status-expired/10 text-status-expired",
    interest: "bg-status-interest/10 text-status-interest",
  };

  return (
    <div className="bg-card rounded-lg sm:rounded-xl p-3 sm:p-5 shadow-card hover:shadow-card-hover transition-shadow duration-300 animate-fade-in">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-medium text-muted-foreground truncate">{title}</p>
          <p className="text-xl sm:text-3xl font-bold text-foreground mt-0.5 sm:mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1 hidden sm:block">{subtitle}</p>
          )}
        </div>
        <div className={cn("p-2 sm:p-3 rounded-lg flex-shrink-0", colorStyles[color])}>
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
