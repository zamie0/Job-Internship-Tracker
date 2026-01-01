import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FileSpreadsheet, FileText } from "lucide-react";
import { APPLICATION_STATUSES, ApplicationType } from "@/data/applications";

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  onExport: (format: 'excel' | 'pdf', filters: ExportFilters) => void;
}

export interface ExportFilters {
  types: ApplicationType[];
  statuses: string[];
}

const ExportModal = ({ open, onClose, onExport }: ExportModalProps) => {
  const [selectedTypes, setSelectedTypes] = useState<ApplicationType[]>(['Job', 'Internship']);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([...APPLICATION_STATUSES]);

  const toggleType = (type: ApplicationType) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const selectAllStatuses = () => setSelectedStatuses([...APPLICATION_STATUSES]);
  const clearAllStatuses = () => setSelectedStatuses([]);

  const handleExport = (format: 'excel' | 'pdf') => {
    onExport(format, { types: selectedTypes, statuses: selectedStatuses });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Applications</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div>
            <Label className="text-sm font-medium mb-2 block">Application Type</Label>
            <div className="flex gap-4">
              {(['Job', 'Internship'] as ApplicationType[]).map(type => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox 
                    id={`type-${type}`}
                    checked={selectedTypes.includes(type)}
                    onCheckedChange={() => toggleType(type)}
                  />
                  <Label htmlFor={`type-${type}`} className="text-sm cursor-pointer">{type}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Status</Label>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={selectAllStatuses}>
                  Select All
                </Button>
                <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={clearAllStatuses}>
                  Clear
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {APPLICATION_STATUSES.map(status => (
                <div key={status} className="flex items-center gap-2">
                  <Checkbox 
                    id={`status-${status}`}
                    checked={selectedStatuses.includes(status)}
                    onCheckedChange={() => toggleStatus(status)}
                  />
                  <Label htmlFor={`status-${status}`} className="text-xs cursor-pointer truncate">{status}</Label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button 
            variant="outline" 
            onClick={() => handleExport('excel')}
            disabled={selectedTypes.length === 0 || selectedStatuses.length === 0}
            className="gap-2"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Excel
          </Button>
          <Button 
            onClick={() => handleExport('pdf')}
            disabled={selectedTypes.length === 0 || selectedStatuses.length === 0}
            className="gap-2"
          >
            <FileText className="h-4 w-4" />
            PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportModal;
