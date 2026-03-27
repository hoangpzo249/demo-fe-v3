import { MangaTitle, Chapter, Genre } from './types';

const generateChapters = (mangaId: string, count: number, type: 'manga' | 'manhwa' | 'manhua'): Chapter[] => {
  return Array.from({ length: count }).map((_, i) => {
    const number = count - i; // Reverse chronological
    const pages = type === 'manga' ? Math.floor(Math.random() * 10) + 15 : Math.floor(Math.random() * 20) + 30;
    
    // Generate placeholder images
    const pageImages = Array.from({ length: pages }).map((_, p) => {
      const color = type === 'manga' ? 'e2e8f0/1e293b' : 'f8fafc/0f172a';
      const text = `Chapter ${number} - Page ${p + 1}`;
      return `https://placehold.co/800x1200/${color}?text=${encodeURIComponent(text)}`;
    });

    return {
      id: `c-${mangaId}-${number}`,
      number,
      title: `Chapter ${number}`,
      pages,
      pageImages,
      uploadDate: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    };
  });
};

const generateManga = (
  id: string,
  title: string,
  type: 'manga' | 'manhwa' | 'manhua',
  status: 'ongoing' | 'completed' | 'hiatus',
  genres: Genre[],
  featured: boolean,
  trending: boolean,
  chapterCount: number
): MangaTitle => {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const coverColor = Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  const bannerColor = Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  
  return {
    id,
    slug,
    title,
    alternativeTitles: [`Alt ${title} 1`, `Alt ${title} 2`],
    type,
    status,
    genres,
    author: `Author of ${title}`,
    artist: `Artist of ${title}`,
    synopsis: `This is a thrilling story about ${title}. It follows the journey of a young protagonist who discovers a hidden power. Along the way, they face numerous challenges, make lifelong friends, and uncover secrets that could change the world forever. Will they succeed in their quest? Read to find out!`,
    coverImage: `https://placehold.co/600x800/${coverColor}/ffffff?text=${encodeURIComponent(title)}`,
    bannerImage: `https://placehold.co/1920x600/${bannerColor}/ffffff?text=${encodeURIComponent(title + ' Banner')}`,
    rating: Number((Math.random() * 1.5 + 3.5).toFixed(1)), // 3.5 - 5.0
    viewCount: Math.floor(Math.random() * 1000000) + 10000,
    bookmarkCount: Math.floor(Math.random() * 50000) + 1000,
    totalChapters: chapterCount,
    lastUpdated: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
    chapters: generateChapters(id, chapterCount, type),
    readingDirection: type === 'manga' ? 'rtl' : 'ltr',
    recommendedIds: [], // Will populate later
    trending,
    featured,
    weeklyRank: trending ? Math.floor(Math.random() * 10) + 1 : null,
    monthlyRank: trending ? Math.floor(Math.random() * 20) + 1 : null,
  };
};

export const MOCK_MANGA: MangaTitle[] = [
  // 8 Manga
  generateManga('m1', 'Blade of the Immortal Demon', 'manga', 'ongoing', ['Action', 'Fantasy', 'Supernatural'], true, true, 25),
  generateManga('m2', 'Silent Voice Echoes', 'manga', 'completed', ['Drama', 'School Life', 'Romance'], false, false, 30),
  generateManga('m3', 'Cybernetic Samurai', 'manga', 'ongoing', ['Sci-Fi', 'Action', 'Mecha'], true, false, 15),
  generateManga('m4', 'Whispers in the Dark', 'manga', 'hiatus', ['Horror', 'Mystery', 'Psychological'], false, false, 12),
  generateManga('m5', 'The Last Alchemist', 'manga', 'ongoing', ['Fantasy', 'Adventure', 'Comedy'], false, true, 28),
  generateManga('m6', 'Galactic Drifters', 'manga', 'completed', ['Sci-Fi', 'Adventure', 'Drama'], false, false, 20),
  generateManga('m7', 'Shadow Ninja Chronicles', 'manga', 'ongoing', ['Action', 'Historical', 'Martial Arts'], false, true, 18),
  generateManga('m8', 'Everyday Magic', 'manga', 'ongoing', ['Slice of Life', 'Comedy', 'Fantasy'], false, false, 10),

  // 8 Manhwa
  generateManga('mw1', 'Solo Leveling Up', 'manhwa', 'completed', ['Action', 'Fantasy', 'Adventure'], true, true, 30),
  generateManga('mw2', 'The Villainess Returns', 'manhwa', 'ongoing', ['Romance', 'Fantasy', 'Drama'], true, true, 22),
  generateManga('mw3', 'Tower of Godly Beings', 'manhwa', 'ongoing', ['Action', 'Mystery', 'Fantasy'], false, true, 25),
  generateManga('mw4', 'Omniscient Reader\'s Viewpoint', 'manhwa', 'ongoing', ['Action', 'Sci-Fi', 'Psychological'], true, true, 28),
  generateManga('mw5', 'Return of the Mount Hua Sect', 'manhwa', 'ongoing', ['Martial Arts', 'Comedy', 'Action'], false, true, 15),
  generateManga('mw6', 'Bastard Child', 'manhwa', 'completed', ['Thriller', 'Psychological', 'Drama'], false, false, 20),
  generateManga('mw7', 'Sweet Home Survival', 'manhwa', 'completed', ['Horror', 'Thriller', 'Action'], false, false, 18),
  generateManga('mw8', 'The Beginning After The End', 'manhwa', 'hiatus', ['Fantasy', 'Action', 'Adventure'], false, true, 24),

  // 4 Manhua
  generateManga('mh1', 'Martial Peak Ascension', 'manhua', 'ongoing', ['Martial Arts', 'Action', 'Fantasy'], false, true, 30),
  generateManga('mh2', 'Tales of Demons and Gods', 'manhua', 'ongoing', ['Action', 'Fantasy', 'Adventure'], false, false, 25),
  generateManga('mh3', 'Apotheosis Journey', 'manhua', 'ongoing', ['Martial Arts', 'Fantasy', 'Action'], false, false, 20),
  generateManga('mh4', 'Release That Witch', 'manhua', 'completed', ['Fantasy', 'Sci-Fi', 'Drama'], false, false, 28),
];

// Populate recommendedIds
MOCK_MANGA.forEach(manga => {
  const others = MOCK_MANGA.filter(m => m.id !== manga.id);
  // Pick 4 random recommendations
  manga.recommendedIds = others.sort(() => 0.5 - Math.random()).slice(0, 4).map(m => m.id);
});
