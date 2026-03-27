import { MOCK_MANGA } from '@/lib/mock-data';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { TrendingSection } from '@/components/home/trending-section';
import { RecentUpdates } from '@/components/home/recent-updates';
import { GenreSpotlight } from '@/components/home/genre-spotlight';

export default function Home() {
  const featured = MOCK_MANGA.filter(m => m.featured).slice(0, 5);
  const trending = MOCK_MANGA.filter(m => m.trending).sort((a, b) => (a.weeklyRank || 99) - (b.weeklyRank || 99)).slice(0, 10);
  const updates = [...MOCK_MANGA].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime());

  return (
    <div className="flex flex-col min-h-screen">
      <HeroCarousel featured={featured} />
      <TrendingSection trending={trending} />
      <RecentUpdates updates={updates} />
      <GenreSpotlight mangas={MOCK_MANGA} genre="Action" />
      <GenreSpotlight mangas={MOCK_MANGA} genre="Romance" />
      <GenreSpotlight mangas={MOCK_MANGA} genre="Fantasy" />
    </div>
  );
}
