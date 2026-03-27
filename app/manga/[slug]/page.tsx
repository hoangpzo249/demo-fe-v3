import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, BookOpen, Eye, Heart, Share2, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { MOCK_MANGA } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { MangaGrid } from '@/components/manga/manga-grid';
import { MangaActions } from '@/components/manga/manga-actions';

interface MangaPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: MangaPageProps) {
  const { slug } = await params;
  const manga = MOCK_MANGA.find(m => m.slug === slug);
  if (!manga) return { title: 'Not Found' };
  return {
    title: manga.title,
    description: manga.synopsis,
    openGraph: {
      images: [manga.coverImage],
    },
  };
}

export default async function MangaPage({ params }: MangaPageProps) {
  const { slug } = await params;
  const manga = MOCK_MANGA.find(m => m.slug === slug);

  if (!manga) {
    notFound();
  }

  const recommended = MOCK_MANGA.filter(m => manga.recommendedIds.includes(m.id));

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      {/* Hero Banner */}
      <div className="relative w-full h-[40vh] sm:h-[50vh] min-h-[300px]">
        <Image
          src={manga.bannerImage}
          alt={`${manga.title} Banner`}
          fill
          className="object-cover object-center opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative -mt-32 sm:-mt-48 z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Cover Image */}
          <div className="w-48 sm:w-64 shrink-0 mx-auto md:mx-0">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border-4 border-bg-primary group">
              <Image
                src={manga.coverImage}
                alt={manga.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col flex-1 pt-4 md:pt-12 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-bold uppercase tracking-wider border border-accent-primary/30">
                {manga.type}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                manga.status === 'ongoing' ? 'bg-success/20 text-success border-success/30' :
                manga.status === 'completed' ? 'bg-accent-secondary/20 text-accent-secondary border-accent-secondary/30' :
                'bg-warning/20 text-warning border-warning/30'
              }`}>
                {manga.status}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-2 leading-tight">
              {manga.title}
            </h1>
            
            {manga.alternativeTitles.length > 0 && (
              <p className="text-text-muted text-sm sm:text-base mb-6">
                {manga.alternativeTitles.join(' • ')}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 mb-8 text-sm text-text-secondary">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-warning fill-warning" />
                <span className="font-semibold text-text-primary">{manga.rating}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Eye className="w-4 h-4" />
                <span>{(manga.viewCount / 1000).toFixed(1)}k Views</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4" />
                <span>{(manga.bookmarkCount / 1000).toFixed(1)}k Bookmarks</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>Updated {formatDistanceToNow(new Date(manga.lastUpdated), { addSuffix: true })}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
              {manga.genres.map(genre => (
                <Link 
                  key={genre} 
                  href={`/browse?genre=${genre}`}
                  className="px-4 py-1.5 rounded-full bg-bg-tertiary hover:bg-bg-secondary border border-border-subtle hover:border-accent-primary/50 text-text-primary text-sm font-medium transition-colors"
                >
                  {genre}
                </Link>
              ))}
            </div>

            <MangaActions manga={manga} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div className="lg:col-span-2 space-y-12">
            {/* Synopsis */}
            <section>
              <h2 className="font-heading text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                Synopsis
              </h2>
              <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
                {manga.synopsis}
              </p>
            </section>

            {/* Chapter List */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-2xl font-bold text-text-primary flex items-center gap-2">
                  Chapters
                  <span className="text-sm font-medium text-text-muted bg-bg-tertiary px-2 py-1 rounded-lg">
                    {manga.totalChapters}
                  </span>
                </h2>
              </div>
              
              <div className="flex flex-col gap-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {manga.chapters.map((chapter) => (
                  <Link
                    key={chapter.id}
                    href={`/manga/${manga.slug}/${chapter.id}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-bg-secondary border border-border-subtle hover:border-accent-primary/50 hover:bg-bg-tertiary transition-colors group"
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                        Chapter {chapter.number} {chapter.title && `- ${chapter.title}`}
                      </span>
                      <span className="text-xs text-text-muted mt-1">
                        {formatDistanceToNow(new Date(chapter.uploadDate), { addSuffix: true })}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-bg-primary flex items-center justify-center group-hover:bg-accent-primary group-hover:text-white transition-colors">
                      <Play className="w-4 h-4 ml-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            {/* Details Sidebar */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold text-text-primary mb-4 border-b border-border-subtle pb-2">
                Details
              </h3>
              <div className="flex justify-between items-center">
                <span className="text-text-muted text-sm">Author</span>
                <span className="text-text-primary font-medium text-sm">{manga.author}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-muted text-sm">Artist</span>
                <span className="text-text-primary font-medium text-sm">{manga.artist}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-muted text-sm">Reading Direction</span>
                <span className="text-text-primary font-medium text-sm uppercase">{manga.readingDirection}</span>
              </div>
            </div>

            {/* Recommended */}
            {recommended.length > 0 && (
              <div>
                <h3 className="font-heading text-lg font-bold text-text-primary mb-4">
                  You May Also Like
                </h3>
                <div className="flex flex-col gap-4">
                  {recommended.map(rec => (
                    <Link key={rec.id} href={`/manga/${rec.slug}`} className="flex gap-4 group">
                      <div className="relative w-16 aspect-[3/4] rounded-lg overflow-hidden shrink-0">
                        <Image src={rec.coverImage} alt={rec.title} fill className="object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-semibold text-sm text-text-primary group-hover:text-accent-primary line-clamp-2 transition-colors">
                          {rec.title}
                        </h4>
                        <span className="text-xs text-text-muted mt-1 flex items-center gap-1">
                          <Star className="w-3 h-3 text-warning fill-warning" />
                          {rec.rating}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
