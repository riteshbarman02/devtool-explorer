import { create } from 'zustand';

interface AppState {
  url: string;
  setUrl: (url: string) => void;
  selectedElement: string | null;
  setSelectedElement: (element: string | null) => void;
  activeFile: string | null;
  setActiveFile: (file: string | null) => void;
}

export const useStore = create<AppState>((set) => ({
  url: 'http://localhost:3000',
  setUrl: (url) => set({ url }),
  selectedElement: null,
  setSelectedElement: (selectedElement) => set({ selectedElement }),
  activeFile: null,
  setActiveFile: (activeFile) => set({ activeFile }),
}));
