import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Application, ApplicationType, ApplicationStatus, APPLICATION_STATUSES } from "@/data/applications";

interface ApplicationModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (application: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => void;
  application?: Application | null;
  mode: 'add' | 'edit';
}

const ApplicationModal = ({ open, onClose, onSave, application, mode }: ApplicationModalProps) => {
  const [formData, setFormData] = useState({
    type: 'Internship' as ApplicationType,
    jobTitle: '',
    company: '',
    location: '',
    allowance: '',
    platform: '',
    applicationDate: '',
    deadline: '',
    status: 'Applied (Pending)' as ApplicationStatus,
    notes: '',
  });

  useEffect(() => {
    if (application && mode === 'edit') {
      setFormData({
        type: application.type,
        jobTitle: application.jobTitle,
        company: application.company,
        location: application.location,
        allowance: application.allowance,
        platform: application.platform,
        applicationDate: application.applicationDate,
        deadline: application.deadline || '',
        status: application.status,
        notes: application.notes,
      });
    } else if (mode === 'add') {
      setFormData({
        type: 'Internship',
        jobTitle: '',
        company: '',
        location: '',
        allowance: '',
        platform: '',
        applicationDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(/ /g, '-'),
        deadline: '',
        status: 'Applied (Pending)',
        notes: '',
      });
    }
  }, [application, mode, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {mode === 'add' ? 'Add New Application' : 'Edit Application'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: ApplicationType) => setFormData(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Job">Job</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: ApplicationStatus) => setFormData(prev => ({ ...prev, status: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {APPLICATION_STATUSES.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job Title *</Label>
            <Input
              id="jobTitle"
              value={formData.jobTitle}
              onChange={e => setFormData(prev => ({ ...prev, jobTitle: e.target.value }))}
              required
              placeholder="e.g., Software Engineer Intern"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Company *</Label>
            <Input
              id="company"
              value={formData.company}
              onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))}
              required
              placeholder="e.g., Google Malaysia"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="e.g., Kuala Lumpur"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="allowance">Allowance (RM)</Label>
              <Input
                id="allowance"
                value={formData.allowance}
                onChange={e => setFormData(prev => ({ ...prev, allowance: e.target.value }))}
                placeholder="e.g., 1000-1500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="platform">Platform</Label>
              <Input
                id="platform"
                value={formData.platform}
                onChange={e => setFormData(prev => ({ ...prev, platform: e.target.value }))}
                placeholder="e.g., JobStreet, LinkedIn"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="applicationDate">Application Date</Label>
              <Input
                id="applicationDate"
                value={formData.applicationDate}
                onChange={e => setFormData(prev => ({ ...prev, applicationDate: e.target.value }))}
                placeholder="e.g., 29-Dec-25"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="deadline">Deadline (Optional)</Label>
            <Input
              id="deadline"
              value={formData.deadline}
              onChange={e => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
              placeholder="e.g., 15-Jan-26"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Add any notes, follow-up reminders, or interview tips..."
              rows={4}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {mode === 'add' ? 'Add Application' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ApplicationModal;
