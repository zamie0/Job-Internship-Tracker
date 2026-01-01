import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  type: 'pending' | 'viewed' | 'progress' | 'success' | 'expired';
  label: string;
}

const StatusBadge = ({ type, label }: StatusBadgeProps) => {
  const styles = {
    pending: "bg-status-pending/15 text-status-pending border-status-pending/30",
    viewed: "bg-accent/15 text-accent border-accent/30",
    progress: "bg-primary/15 text-primary border-primary/30",
    success: "bg-status-interest/15 text-status-interest border-status-interest/30",
    expired: "bg-status-expired/15 text-status-expired border-status-expired/30",
  };

  const dotStyles = {
    pending: "bg-status-pending",
    viewed: "bg-accent",
    progress: "bg-primary",
    success: "bg-status-interest",
    expired: "bg-status-expired",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
        styles[type]
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", dotStyles[type])} />
      {label}
    </span>
  );
};

export default StatusBadge;
