import { create } from 'zustand';
import { Project } from '@/data/projects';

interface OceanStore {
  selectedProject: Project | null;
  hoveredId: string | null;
  setSelectedProject: (p: Project | null) => void;
  setHoveredId: (id: string | null) => void;
}

export const useOceanStore = create<OceanStore>((set) => ({
  selectedProject: null,
  hoveredId: null,
  setSelectedProject: (p) => set({ selectedProject: p }),
  setHoveredId: (id) => set({ hoveredId: id }),
}));
