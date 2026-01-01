import { Search, Filter, X, Download, FileSpreadsheet, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { APPLICATION_STATUSES } from "@/data/applications";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  typeFilter: string;
  onTypeChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  platformFilter: string;
  onPlatformChange: (value: string) => void;
  locationFilter: string;
  onLocationChange: (value: string) => void;
  locations: string[];
  platforms: string[];
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  onExport: () => void;
  onImport: () => void;
}

const FilterBar = ({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeChange,
  statusFilter,
  onStatusChange,
  platformFilter,
  onPlatformChange,
  locationFilter,
  onLocationChange,
  locations,
  platforms,
  onClearFilters,
  hasActiveFilters,
  onExport,
  onImport,
}: FilterBarProps) => {
  return (
    <div className="bg-card rounded-xl p-3 sm:p-4 shadow-card animate-fade-in">
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-background border-border text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1 sm:gap-2 flex-1 sm:flex-none" onClick={onImport}>
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Import</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1 sm:gap-2 flex-1 sm:flex-none" onClick={onExport}>
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <Select value={typeFilter} onValueChange={onTypeChange}>
            <SelectTrigger className="w-[100px] sm:w-[140px] bg-background text-xs sm:text-sm h-9">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Job">Job</SelectItem>
              <SelectItem value="Internship">Internship</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={onStatusChange}>
            <SelectTrigger className="w-[130px] sm:w-[200px] bg-background text-xs sm:text-sm h-9">
              <Filter className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-muted-foreground flex-shrink-0" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {APPLICATION_STATUSES.map(status => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={platformFilter} onValueChange={onPlatformChange}>
            <SelectTrigger className="w-[110px] sm:w-[160px] bg-background text-xs sm:text-sm h-9">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              {platforms.map((platform) => (
                <SelectItem key={platform} value={platform}>{platform}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={locationFilter} onValueChange={onLocationChange}>
            <SelectTrigger className="w-[120px] sm:w-[200px] bg-background text-xs sm:text-sm h-9">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {locations.map((location) => (
                <SelectItem key={location} value={location}>{location}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearFilters} className="text-muted-foreground hover:text-foreground h-9 px-2 sm:px-3">
              <X className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">Clear</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
