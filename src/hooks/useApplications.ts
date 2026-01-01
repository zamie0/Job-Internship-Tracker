import { useState, useEffect, useCallback } from 'react';
import { Application, defaultApplications } from '@/data/applications';

const STORAGE_KEY = 'job-internship-tracker-applications';

export const useApplications = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setApplications(parsed);
      } catch {
        setApplications(defaultApplications);
      }
    } else {
      setApplications(defaultApplications);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever applications change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    }
  }, [applications, isLoaded]);

  const addApplication = useCallback((application: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newApplication: Application = {
      ...application,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setApplications(prev => [newApplication, ...prev]);
    return newApplication;
  }, []);

  const updateApplication = useCallback((id: string, updates: Partial<Omit<Application, 'id' | 'createdAt'>>) => {
    setApplications(prev => prev.map(app => 
      app.id === id 
        ? { ...app, ...updates, updatedAt: new Date().toISOString() }
        : app
    ));
  }, []);

  const deleteApplication = useCallback((id: string) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  }, []);

  const getApplication = useCallback((id: string) => {
    return applications.find(app => app.id === id);
  }, [applications]);

  const importApplications = useCallback((newApps: Omit<Application, 'id' | 'createdAt' | 'updatedAt'>[]) => {
    const appsWithIds = newApps.map((app, index) => ({
      ...app,
      id: `import-${Date.now()}-${index}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
    setApplications(prev => [...appsWithIds, ...prev]);
    return appsWithIds.length;
  }, []);

  return {
    applications,
    isLoaded,
    addApplication,
    updateApplication,
    deleteApplication,
    getApplication,
    importApplications,
  };
};
