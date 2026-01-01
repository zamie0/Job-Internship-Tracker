import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react";
import { parseExcelImport } from "@/lib/exportUtils";
import { Application } from "@/data/applications";

interface ImportModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (applications: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>[]) => void;
}

const ImportModal = ({ open, onClose, onImport }: ImportModalProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<Omit<Application, 'id' | 'createdAt' | 'updatedAt'>[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    
    setFile(selectedFile);
    setError(null);
    setLoading(true);
    
    try {
      const data = await parseExcelImport(selectedFile);
      setPreview(data);
    } catch (err) {
      setError('Failed to parse file. Please ensure it\'s a valid Excel file.');
      setPreview(null);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    if (preview && preview.length > 0) {
      onImport(preview);
      handleClose();
    }
  };

  const handleClose = () => {
    setFile(null);
    setError(null);
    setPreview(null);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Import from Excel</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div 
            className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".xlsx,.xls"
              className="hidden"
            />
            <FileSpreadsheet className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
            {file ? (
              <p className="text-sm text-foreground font-medium">{file.name}</p>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-1">Click to select an Excel file</p>
                <p className="text-xs text-muted-foreground">Supports .xlsx and .xls files</p>
              </>
            )}
          </div>

          {loading && (
            <p className="text-sm text-muted-foreground text-center">Processing file...</p>
          )}

          {error && (
            <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {preview && preview.length > 0 && (
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm font-medium text-foreground mb-2">
                Found {preview.length} applications to import:
              </p>
              <div className="max-h-32 overflow-y-auto space-y-1">
                {preview.slice(0, 5).map((app, i) => (
                  <p key={i} className="text-xs text-muted-foreground truncate">
                    {app.jobTitle} at {app.company}
                  </p>
                ))}
                {preview.length > 5 && (
                  <p className="text-xs text-muted-foreground">
                    ... and {preview.length - 5} more
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
              <strong>Expected columns:</strong> Type, Job Title, Company, Location, Allowance, Platform, Application Date, Deadline, Status, Notes
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancel</Button>
          <Button 
            onClick={handleImport}
            disabled={!preview || preview.length === 0 || loading}
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            Import {preview ? `${preview.length} applications` : ''}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ImportModal;
