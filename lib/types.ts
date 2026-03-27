export type Genre =
  | 'Action'
  | 'Adventure'
  | 'Comedy'
  | 'Drama'
  | 'Fantasy'
  | 'Horror'
  | 'Isekai'
  | 'Martial Arts'
  | 'Mystery'
  | 'Psychological'
  | 'Romance'
  | 'Sci-Fi'
  | 'Slice of Life'
  | 'Sports'
  | 'Supernatural'
  | 'Thriller'
  | 'Tragedy'
  | 'Historical'
  | 'School Life'
  | 'Mecha';

export interface Chapter {
  id: string;
  number: number;
  title?: string;
  pages: number;
  pageImages: string[];
  uploadDate: string;
  volume?: number;
}

export interface MangaTitle {
  id: string;
  slug: string;
  title: string;
  alternativeTitles: string[];
  type: 'manga' | 'manhwa' | 'manhua';
  status: 'ongoing' | 'completed' | 'hiatus';
  genres: Genre[];
  author: string;
  artist: string;
  synopsis: string;
  coverImage: string;
  bannerImage: string;
  rating: number;
  viewCount: number;
  bookmarkCount: number;
  totalChapters: number;
  lastUpdated: string;
  chapters: Chapter[];
  readingDirection: 'ltr' | 'rtl';
  recommendedIds: string[];
  trending: boolean;
  featured: boolean;
  weeklyRank: number | null;
  monthlyRank: number | null;
}

export type ReadingMode = 'vertical' | 'single' | 'double';
export type ReadingDirection = 'ltr' | 'rtl';
export type ImageFit = 'width' | 'height' | 'original';
export type BackgroundColor = 'black' | 'dark' | 'white' | 'sepia';
export type ImageGap = 'none' | 'small' | 'medium';

export interface ReaderSettings {
  mode: ReadingMode;
  direction: ReadingDirection;
  fit: ImageFit;
  background: BackgroundColor;
  brightness: number;
  gap: ImageGap;
}

export interface Bookmark {
  mangaId: string;
  addedAt: string;
}

export interface HistoryEntry {
  mangaId: string;
  chapterId: string;
  page: number;
  readAt: string;
}
