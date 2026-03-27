import { notFound } from 'next/navigation';
import { MOCK_MANGA } from '@/lib/mock-data';
import { ReaderCanvas } from '@/components/reader/reader-canvas';

interface ReaderPageProps {
  params: Promise<{ slug: string; chapterId: string }>;
}

export async function generateMetadata({ params }: ReaderPageProps) {
  const { slug, chapterId } = await params;
  const manga = MOCK_MANGA.find(m => m.slug === slug);
  const chapter = manga?.chapters.find(c => c.id === chapterId);
  
  if (!manga || !chapter) return { title: 'Not Found' };
  
  return {
    title: `Read ${manga.title} Chapter ${chapter.number} Online`,
    robots: {
      index: false,
      follow: true,
    }
  };
}

export default async function ReaderPage({ params }: ReaderPageProps) {
  const { slug, chapterId } = await params;
  const manga = MOCK_MANGA.find(m => m.slug === slug);
  const chapter = manga?.chapters.find(c => c.id === chapterId);

  if (!manga || !chapter) {
    notFound();
  }

  // Find prev/next chapters
  const currentIndex = manga.chapters.findIndex(c => c.id === chapterId);
  const prevChapter = currentIndex < manga.chapters.length - 1 ? manga.chapters[currentIndex + 1] : null;
  const nextChapter = currentIndex > 0 ? manga.chapters[currentIndex - 1] : null;

  return (
    <div className="fixed inset-0 z-50 bg-bg-primary">
      <ReaderCanvas 
        manga={manga} 
        chapter={chapter} 
        prevChapter={prevChapter}
        nextChapter={nextChapter}
      />
    </div>
  );
}
