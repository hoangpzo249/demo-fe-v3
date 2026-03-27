import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { HistoryEntry } from '../lib/types';

interface HistoryState {
  history: HistoryEntry[];
  addHistory: (entry: Omit<HistoryEntry, 'readAt'>) => void;
  clearHistory: () => void;
  removeHistoryEntry: (mangaId: string) => void;
  getHistory: (mangaId: string) => HistoryEntry | undefined;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      history: [],
      addHistory: (entry) => set((state) => {
        const existingIndex = state.history.findIndex(h => h.mangaId === entry.mangaId);
        const newEntry = { ...entry, readAt: new Date().toISOString() };
        
        if (existingIndex >= 0) {
          const newHistory = [...state.history];
          newHistory[existingIndex] = newEntry;
          return { history: newHistory.sort((a, b) => new Date(b.readAt).getTime() - new Date(a.readAt).getTime()) };
        }
        
        return { history: [newEntry, ...state.history] };
      }),
      clearHistory: () => set({ history: [] }),
      removeHistoryEntry: (mangaId) => set((state) => ({ history: state.history.filter(h => h.mangaId !== mangaId) })),
      getHistory: (mangaId) => get().history.find(h => h.mangaId === mangaId),
    }),
    {
      name: 'manga-history',
    }
  )
);
