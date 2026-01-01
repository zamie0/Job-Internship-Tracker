import { Application, getStatusCategory } from "@/data/applications";
import StatusBadge from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, MapPin, Banknote, ExternalLink, Pencil, Trash2, Briefcase, GraduationCap } from "lucide-react";

interface ApplicationCardProps {
  application: Application;
  index: number;
  isSelected: boolean;
  onToggleSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const ApplicationCard = ({ 
  application, 
  index, 
  isSelected, 
  onToggleSelect, 
  onEdit, 
  onDelete 
}: ApplicationCardProps) => {
  return (
    <div className={`bg-card rounded-xl p-4 shadow-card animate-fade-in ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <Checkbox 
            checked={isSelected} 
            onCheckedChange={onToggleSelect}
            className="mt-1"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                application.type === 'Job' 
                  ? 'bg-primary/10 text-primary' 
                  : 'bg-accent/10 text-accent'
              }`}>
                {application.type === 'Job' ? (
                  <Briefcase className="h-3 w-3" />
                ) : (
                  <GraduationCap className="h-3 w-3" />
                )}
                {application.type}
              </span>
              <StatusBadge
                type={getStatusCategory(application.status)}
                label={application.status}
              />
            </div>
            <p className="font-medium text-foreground text-sm leading-tight truncate">
              {application.jobTitle}
            </p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <Building2 className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{application.company}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onEdit}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <MapPin className="h-3 w-3 flex-shrink-0" />
          <span className="truncate">{application.location}</span>
        </div>
        {application.allowance && (
          <div className="flex items-center gap-1">
            <Banknote className="h-3 w-3 flex-shrink-0 text-status-interest" />
            <span>{application.allowance}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <ExternalLink className="h-3 w-3 flex-shrink-0" />
          <span>{application.platform}</span>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;