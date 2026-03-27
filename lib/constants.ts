import { Genre } from './types';

export const GENRES: Genre[] = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy',
  'Horror', 'Isekai', 'Martial Arts', 'Mystery', 'Psychological',
  'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural',
  'Thriller', 'Tragedy', 'Historical', 'School Life', 'Mecha'
];

export const STATUS_OPTIONS = ['ongoing', 'completed', 'hiatus'] as const;
export const TYPE_OPTIONS = ['manga', 'manhwa', 'manhua'] as const;

export const SORT_OPTIONS = [
  { label: 'Latest Update', value: 'latest' },
  { label: 'Popularity', value: 'popular' },
  { label: 'Rating', value: 'rating' },
  { label: 'A-Z', value: 'az' },
  { label: 'New Releases', value: 'new' },
] as const;
