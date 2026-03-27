import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Bookmark } from '../lib/types';

interface BookmarkState {
  bookmarks: Bookmark[];
  addBookmark: (mangaId: string) => void;
  removeBookmark: (mangaId: string) => void;
  isBookmarked: (mangaId: string) => boolean;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      addBookmark: (mangaId) => set((state) => {
        if (state.bookmarks.some(b => b.mangaId === mangaId)) return state;
        return { bookmarks: [...state.bookmarks, { mangaId, addedAt: new Date().toISOString() }] };
      }),
      removeBookmark: (mangaId) => set((state) => ({
        bookmarks: state.bookmarks.filter((b) => b.mangaId !== mangaId),
      })),
      isBookmarked: (mangaId) => get().bookmarks.some((b) => b.mangaId === mangaId),
    }),
    {
      name: 'manga-bookmarks',
    }
  )
);
