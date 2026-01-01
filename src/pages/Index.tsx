import { useState, useMemo } from "react";
import { Briefcase, Clock, Eye, AlertTriangle, TrendingUp, Plus, CheckCircle, Calendar, Trash2 } from "lucide-react";
import { Application, getStatusCategory, getUniqueLocations, getUniquePlatforms } from "@/data/applications";
import { useApplications } from "@/hooks/useApplications";
import StatCard from "@/components/StatCard";
import FilterBar from "@/components/FilterBar";
import ApplicationTable, { ColumnKey } from "@/components/ApplicationTable";
import ApplicationCard from "@/components/ApplicationCard";
import ApplicationModal from "@/components/ApplicationModal";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import PaginationControls from "@/components/PaginationControls";
import ExportModal, { ExportFilters } from "@/components/ExportModal";
import ImportModal from "@/components/ImportModal";
import { Button } from "@/components/ui/button";
import { exportToExcel, exportToPDF } from "@/lib/exportUtils";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

const defaultVisibleColumns: ColumnKey[] = ['type', 'position', 'location', 'allowance', 'platform', 'status'];

const Index = () => {
  const isMobile = useIsMobile();
  const { applications, addApplication, updateApplication, deleteApplication, importApplications } = useApplications();
  const { toast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [applicationToDelete, setApplicationToDelete] = useState<Application | null>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkDeleteModalOpen, setBulkDeleteModalOpen] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState<ColumnKey[]>(defaultVisibleColumns);

  const locations = useMemo(() => getUniqueLocations(applications), [applications]);
  const platforms = useMemo(() => getUniquePlatforms(applications), [applications]);

  const stats = useMemo(() => {
    const total = applications.length;
    let pending = 0, viewed = 0, progress = 0, success = 0, expired = 0;
    applications.forEach((app) => {
      const category = getStatusCategory(app.status);
      if (category === 'pending') pending++;
      else if (category === 'viewed') viewed++;
      else if (category === 'progress') progress++;
      else if (category === 'success') success++;
      else if (category === 'expired') expired++;
    });
    return { total, pending, viewed, progress, success, expired };
  }, [applications]);

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = !searchQuery ||
        app.jobTitle.toLowerCase().includes(searchLower) ||
        app.company.toLowerCase().includes(searchLower) ||
        app.location.toLowerCase().includes(searchLower);
      const matchesType = typeFilter === "all" || app.type === typeFilter;
      const matchesStatus = statusFilter === "all" || app.status === statusFilter;
      const matchesPlatform = platformFilter === "all" || app.platform === platformFilter;
      const matchesLocation = locationFilter === "all" || app.location === locationFilter;
      return matchesSearch && matchesType && matchesStatus && matchesPlatform && matchesLocation;
    });
  }, [applications, searchQuery, typeFilter, statusFilter, platformFilter, locationFilter]);

  const paginatedApplications = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredApplications.slice(start, start + pageSize);
  }, [filteredApplications, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredApplications.length / pageSize));
  const hasActiveFilters = searchQuery !== "" || typeFilter !== "all" || statusFilter !== "all" || platformFilter !== "all" || locationFilter !== "all";

  const clearFilters = () => {
    setSearchQuery(""); setTypeFilter("all"); setStatusFilter("all"); setPlatformFilter("all"); setLocationFilter("all"); setCurrentPage(1);
  };

  const handleAdd = () => { setModalMode('add'); setSelectedApplication(null); setModalOpen(true); };
  const handleEdit = (app: Application) => { setModalMode('edit'); setSelectedApplication(app); setModalOpen(true); };
  const handleDelete = (app: Application) => { setApplicationToDelete(app); setDeleteModalOpen(true); };

  const handleSave = (data: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (modalMode === 'add') { addApplication(data); toast({ title: "Application added successfully" }); }
    else if (selectedApplication) { updateApplication(selectedApplication.id, data); toast({ title: "Application updated successfully" }); }
  };

  const confirmDelete = () => {
    if (applicationToDelete) { deleteApplication(applicationToDelete.id); toast({ title: "Application deleted" }); setDeleteModalOpen(false); setApplicationToDelete(null); }
  };

  const handleExport = (format: 'excel' | 'pdf', filters: ExportFilters) => {
    const toExport = applications.filter(app => 
      filters.types.includes(app.type) && filters.statuses.includes(app.status)
    );
    if (format === 'excel') exportToExcel(toExport);
    else exportToPDF(toExport);
    toast({ title: `Exported ${toExport.length} applications to ${format.toUpperCase()}` });
  };

  const handleImport = (apps: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>[]) => {
    const count = importApplications(apps);
    toast({ title: `Imported ${count} applications` });
  };

  const handleSelectionChange = (ids: string[]) => {
    setSelectedIds(ids);
  };

  const handleBulkDelete = () => {
    if (selectedIds.length > 0) {
      setBulkDeleteModalOpen(true);
    }
  };

  const confirmBulkDelete = () => {
    selectedIds.forEach(id => deleteApplication(id));
    toast({ title: `Deleted ${selectedIds.length} applications` });
    setSelectedIds([]);
    setBulkDeleteModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="p-1.5 sm:p-2 bg-primary rounded-lg flex-shrink-0"><Briefcase className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" /></div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-xl font-bold text-foreground truncate">Job & Internship Tracker</h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">Manage your applications</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground"><TrendingUp className="h-4 w-4 text-status-interest" /><span>{stats.viewed + stats.progress + stats.success} responses</span></div>
              <Button onClick={handleAdd} size={isMobile ? "sm" : "default"} className="gap-1 sm:gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Application</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4 mb-4 sm:mb-8">
          <StatCard title="Total" value={stats.total} icon={Briefcase} color="primary" />
          <StatCard title="Pending" value={stats.pending} icon={Clock} color="pending" />
          <StatCard title="Viewed" value={stats.viewed} icon={Eye} color="accent" />
          <StatCard title="Progress" value={stats.progress} icon={Calendar} color="primary" />
          <StatCard title="Offers" value={stats.success} icon={CheckCircle} color="interest" />
          <StatCard title="Expired" value={stats.expired} icon={AlertTriangle} color="expired" />
        </div>

        <div className="mb-4 sm:mb-6">
          <FilterBar searchQuery={searchQuery} onSearchChange={(v) => { setSearchQuery(v); setCurrentPage(1); }} typeFilter={typeFilter} onTypeChange={(v) => { setTypeFilter(v); setCurrentPage(1); }} statusFilter={statusFilter} onStatusChange={(v) => { setStatusFilter(v); setCurrentPage(1); }} platformFilter={platformFilter} onPlatformChange={(v) => { setPlatformFilter(v); setCurrentPage(1); }} locationFilter={locationFilter} onLocationChange={(v) => { setLocationFilter(v); setCurrentPage(1); }} locations={locations} platforms={platforms} onClearFilters={clearFilters} hasActiveFilters={hasActiveFilters} onExport={() => setExportModalOpen(true)} onImport={() => setImportModalOpen(true)} />
        </div>

        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{paginatedApplications.length}</span> of <span className="font-medium text-foreground">{filteredApplications.length}</span>
          </p>
          {selectedIds.length > 0 && (
            <Button variant="destructive" size="sm" onClick={handleBulkDelete} className="gap-1 sm:gap-2 text-xs sm:text-sm">
              <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Delete {selectedIds.length}
            </Button>
          )}
        </div>

        {isMobile ? (
          <div className="space-y-3">
            {paginatedApplications.map((application, index) => (
              <ApplicationCard
                key={application.id}
                application={application}
                index={index}
                isSelected={selectedIds.includes(application.id)}
                onToggleSelect={() => {
                  if (selectedIds.includes(application.id)) {
                    setSelectedIds(selectedIds.filter(id => id !== application.id));
                  } else {
                    setSelectedIds([...selectedIds, application.id]);
                  }
                }}
                onEdit={() => handleEdit(application)}
                onDelete={() => handleDelete(application)}
              />
            ))}
            {paginatedApplications.length === 0 && (
              <div className="bg-card rounded-xl p-8 text-center text-muted-foreground">
                No applications found matching your criteria.
              </div>
            )}
          </div>
        ) : (
          <ApplicationTable 
            applications={paginatedApplications} 
            onEdit={handleEdit} 
            onDelete={handleDelete}
            selectedIds={selectedIds}
            onSelectionChange={handleSelectionChange}
            visibleColumns={visibleColumns}
            onColumnVisibilityChange={setVisibleColumns}
          />
        )}

        <PaginationControls 
          currentPage={currentPage} 
          totalPages={totalPages} 
          pageSize={pageSize} 
          totalItems={filteredApplications.length} 
          onPageChange={setCurrentPage} 
          onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }} 
        />
      </main>

      <ApplicationModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} application={selectedApplication} mode={modalMode} />
      <DeleteConfirmModal open={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} onConfirm={confirmDelete} applicationTitle={applicationToDelete?.jobTitle || ''} />
      <DeleteConfirmModal open={bulkDeleteModalOpen} onClose={() => setBulkDeleteModalOpen(false)} onConfirm={confirmBulkDelete} applicationTitle={`${selectedIds.length} applications`} />
      <ExportModal open={exportModalOpen} onClose={() => setExportModalOpen(false)} onExport={handleExport} />
      <ImportModal open={importModalOpen} onClose={() => setImportModalOpen(false)} onImport={handleImport} />
    </div>
  );
};

export default Index;
