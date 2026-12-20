"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface ExploreContextType {
  isExploreOpen: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  openExplore: (project: any) => void;
  closeExplore: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  selectedProject: any;
}

const ExploreContext = createContext<ExploreContextType>({
  isExploreOpen: false,
  openExplore: () => {},
  closeExplore: () => {},
  selectedProject: null,
});

export function useExplore() {
  return useContext(ExploreContext);
}

export function ExploreProvider({ children }: { children: ReactNode }) {
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openExplore = useCallback((project: any) => {
    setSelectedProject(project);
    setIsExploreOpen(true);
  }, []);

  const closeExplore = useCallback(() => {
    setIsExploreOpen(false);
    setSelectedProject(null);
  }, []);

  return (
    <ExploreContext.Provider value={{ isExploreOpen, openExplore, closeExplore, selectedProject }}>
      {children}
    </ExploreContext.Provider>
  );
}
