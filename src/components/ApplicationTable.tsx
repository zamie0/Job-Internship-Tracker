import { Application, getStatusCategory } from "@/data/applications";
import StatusBadge from "./StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, MapPin, Banknote, ExternalLink, Pencil, Trash2, StickyNote, Briefcase, GraduationCap, Settings2 } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type ColumnKey = 'type' | 'position' | 'location' | 'allowance' | 'platform' | 'status' | 'notes';

export const columnLabels: Record<ColumnKey, string> = {
  type: 'Type',
  position: 'Position',
  location: 'Location',
  allowance: 'Allowance',
  platform: 'Platform',
  status: 'Status',
  notes: 'Notes',
};

interface ApplicationTableProps {
  applications: Application[];
  onEdit: (application: Application) => void;
  onDelete: (application: Application) => void;
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
  visibleColumns: ColumnKey[];
  onColumnVisibilityChange: (columns: ColumnKey[]) => void;
}

const getStatusLabel = (status: string): string => {
  return status;
};

const ApplicationTable = ({ 
  applications, 
  onEdit, 
  onDelete, 
  selectedIds, 
  onSelectionChange,
  visibleColumns,
  onColumnVisibilityChange
}: ApplicationTableProps) => {
  const allSelected = applications.length > 0 && applications.every(app => selectedIds.includes(app.id));
  const someSelected = applications.some(app => selectedIds.includes(app.id)) && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange(selectedIds.filter(id => !applications.find(app => app.id === id)));
    } else {
      const newIds = [...selectedIds];
      applications.forEach(app => {
        if (!newIds.includes(app.id)) newIds.push(app.id);
      });
      onSelectionChange(newIds);
    }
  };

  const toggleOne = (id: string) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter(i => i !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  const toggleColumn = (column: ColumnKey) => {
    if (visibleColumns.includes(column)) {
      onColumnVisibilityChange(visibleColumns.filter(c => c !== column));
    } else {
      onColumnVisibilityChange([...visibleColumns, column]);
    }
  };

  const isColumnVisible = (column: ColumnKey) => visibleColumns.includes(column);

  const visibleColumnCount = visibleColumns.length + 3; // +3 for checkbox, #, actions

  return (
    <div className="bg-card rounded-xl shadow-card overflow-hidden animate-fade-in">
      <div className="flex items-center justify-end p-2 border-b border-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Settings2 className="h-4 w-4" />
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {(Object.keys(columnLabels) as ColumnKey[]).map((column) => (
              <DropdownMenuCheckboxItem
                key={column}
                checked={isColumnVisible(column)}
                onCheckedChange={() => toggleColumn(column)}
              >
                {columnLabels[column]}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="w-10">
              <Checkbox 
                checked={allSelected} 
                onCheckedChange={toggleAll}
                className={someSelected ? "data-[state=checked]:bg-primary" : ""}
              />
            </TableHead>
            <TableHead className="w-10 text-muted-foreground font-semibold">#</TableHead>
            {isColumnVisible('type') && (
              <TableHead className="text-muted-foreground font-semibold w-24">Type</TableHead>
            )}
            {isColumnVisible('position') && (
              <TableHead className="text-muted-foreground font-semibold">Position</TableHead>
            )}
            {isColumnVisible('location') && (
              <TableHead className="text-muted-foreground font-semibold">Location</TableHead>
            )}
            {isColumnVisible('allowance') && (
              <TableHead className="text-muted-foreground font-semibold w-24">Allowance</TableHead>
            )}
            {isColumnVisible('platform') && (
              <TableHead className="text-muted-foreground font-semibold w-28">Platform</TableHead>
            )}
            {isColumnVisible('status') && (
              <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
            )}
            {isColumnVisible('notes') && (
              <TableHead className="text-muted-foreground font-semibold">Notes</TableHead>
            )}
            <TableHead className="text-muted-foreground font-semibold w-20">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.length === 0 ? (
            <TableRow>
              <TableCell colSpan={visibleColumnCount} className="text-center py-12 text-muted-foreground">
                No applications found matching your criteria.
              </TableCell>
            </TableRow>
          ) : (
            applications.map((application, index) => (
              <TableRow
                key={application.id}
                className={`border-border hover:bg-muted/50 transition-colors group ${selectedIds.includes(application.id) ? 'bg-primary/5' : ''}`}
              >
                <TableCell>
                  <Checkbox 
                    checked={selectedIds.includes(application.id)} 
                    onCheckedChange={() => toggleOne(application.id)}
                  />
                </TableCell>
                <TableCell className="text-muted-foreground font-medium text-sm">
                  {index + 1}
                </TableCell>
                {isColumnVisible('type') && (
                  <TableCell>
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
                  </TableCell>
                )}
                {isColumnVisible('position') && (
                  <TableCell>
                    <div className="min-w-0">
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm leading-tight">
                        {application.jobTitle}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Building2 className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate max-w-[180px]">{application.company}</span>
                      </div>
                    </div>
                  </TableCell>
                )}
                {isColumnVisible('location') && (
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                      <span className="text-foreground truncate max-w-[140px]">{application.location}</span>
                    </div>
                  </TableCell>
                )}
                {isColumnVisible('allowance') && (
                  <TableCell>
                    {application.allowance ? (
                      <div className="flex items-center gap-1">
                        <Banknote className="h-3.5 w-3.5 text-status-interest" />
                        <span className="text-foreground font-medium text-sm">
                          {application.allowance}
                        </span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </TableCell>
                )}
                {isColumnVisible('platform') && (
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      application.platform === 'JobStreet' 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-accent/10 text-accent'
                    }`}>
                      <ExternalLink className="h-3 w-3 mr-1" />
                      {application.platform}
                    </span>
                  </TableCell>
                )}
                {isColumnVisible('status') && (
                  <TableCell>
                    <StatusBadge
                      type={getStatusCategory(application.status)}
                      label={getStatusLabel(application.status)}
                    />
                  </TableCell>
                )}
                {isColumnVisible('notes') && (
                  <TableCell>
                    {application.notes ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground cursor-help max-w-[150px]">
                            <StickyNote className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{application.notes}</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[300px]">
                          <p>{application.notes}</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </TableCell>
                )}
                <TableCell>
                  <div className="flex items-center gap-0.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => onEdit(application)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:text-destructive"
                      onClick={() => onDelete(application)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicationTable;
