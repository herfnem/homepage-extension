import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ExternalLink, MessageCircle, ArrowUp, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Story {
  id: number;
  title: string;
  url: string;
  score: number;
  by: string;
  time: number;
  descendants: number; // comments count
}

const PAGE_SIZE = 20;

const fetchStoryIds = async (type: 'top' | 'best' | 'new'): Promise<number[]> => {
  const res = await fetch(`https://hacker-news.firebaseio.com/v0/${type}stories.json`);
  return res.json();
};

const fetchStoriesChunk = async (ids: number[]): Promise<Story[]> => {
  if (!ids.length) return [];
  const promises = ids.map(id =>
    fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
  );
  return Promise.all(promises);
};

export function News() {
  const [activeTab, setActiveTab] = useState<'top' | 'best' | 'new'>('top');
  const [page, setPage] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. Fetch all IDs first
  const { data: allIds, isLoading: isLoadingIds } = useQuery({
    queryKey: ['hn-ids', activeTab],
    queryFn: () => fetchStoryIds(activeTab),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const totalPages = allIds ? Math.ceil(allIds.length / PAGE_SIZE) : 0;
  
  // Calculate current page IDs
  const pageIds = allIds 
    ? allIds.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) 
    : [];

  // 2. Fetch stories for current page
  const { data: stories, isLoading: isLoadingStories, isFetching } = useQuery({
    queryKey: ['hn-stories', activeTab, page],
    queryFn: () => fetchStoriesChunk(pageIds),
    enabled: !!allIds && pageIds.length > 0,
    staleTime: 1000 * 60 * 5,
    placeholderData: (prev) => prev, // Keep previous data while fetching new page
  });

  const isLoading = isLoadingIds || (isLoadingStories && !stories);

  // Scroll to top when page changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [page, activeTab]);

  // Reset page when tab changes
  useEffect(() => {
    setPage(1);
  }, [activeTab]);

  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace('www.', '');
    } catch {
      return 'news.ycombinator.com';
    }
  };

  const formatTime = (time: number) => {
    const date = new Date(time * 1000);
    const now = new Date();
    const diff = (now.getTime() - date.getTime()) / 1000 / 60 / 60; // hours
    
    if (diff < 1) return Math.round(diff * 60) + 'm ago';
    if (diff < 24) return Math.round(diff) + 'h ago';
    return Math.round(diff / 24) + 'd ago';
  };

  const PaginationControls = () => (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={() => setPage(p => Math.max(1, p - 1))}
        disabled={page === 1 || isLoadingIds}
        className="h-8 w-8 rounded-full bg-secondary/30 border-white/5 hover:bg-secondary/50"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="text-sm font-medium text-muted-foreground min-w-[3rem] text-center">
        {isLoadingIds ? '-' : `${page} / ${totalPages}`}
      </span>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
        disabled={page === totalPages || isLoadingIds}
        className="h-8 w-8 rounded-full bg-secondary/30 border-white/5 hover:bg-secondary/50"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto h-full flex flex-col gap-4">
      {/* Header: Controls */}
      <div className="flex items-center justify-center flex-shrink-0">
        <div className="flex items-center gap-2 bg-secondary/30 rounded-full p-1 border border-white/5">
          {(['top', 'best', 'new'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${
                activeTab === t
                  ? 'bg-primary text-secondary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t} Stories
            </button>
          ))}
        </div>
      </div>

      {/* Stories List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto pr-2 custom-scrollbar bg-secondary/20 rounded-3xl border border-white/5 backdrop-blur-sm relative"
      >
        {isLoading ? (
          <div className="flex flex-col gap-4 p-6">
             {[...Array(8)].map((_, i) => (
               <div key={i} className="h-24 w-full bg-secondary/30 rounded-xl animate-pulse" />
             ))}
          </div>
        ) : (
          <div className={`flex flex-col gap-3 p-4 transition-opacity duration-200 ${isFetching ? 'opacity-50' : 'opacity-100'}`}>
            {stories?.map((story) => (
              <div 
                key={story.id}
                className="group flex flex-col gap-1 p-4 rounded-xl bg-secondary/40 hover:bg-secondary/60 border border-transparent hover:border-white/5 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <a 
                    href={story.url || `https://news.ycombinator.com/item?id=${story.id}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-medium text-foreground group-hover:text-primary transition-colors text-base leading-snug"
                  >
                    {story.title}
                  </a>
                  <a 
                    href={`https://news.ycombinator.com/item?id=${story.id}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground/60 mt-auto">
                  <span className="flex items-center gap-1 text-primary/80">
                    <ArrowUp className="w-3 h-3" />
                    {story.score}
                  </span>
                  <span>by {story.by}</span>
                  <span>{formatTime(story.time)}</span>
                  <a 
                    href={`https://news.ycombinator.com/item?id=${story.id}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-foreground transition-colors ml-auto"
                  >
                    <MessageCircle className="w-3 h-3" />
                    {story.descendants || 0} comments
                  </a>
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md bg-white/5">
                    {getDomain(story.url)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Pagination (Sticky Bottom) */}
      <div className="flex items-center justify-center flex-shrink-0 p-3 bg-secondary/30 rounded-2xl border border-white/5 backdrop-blur-md">
        <PaginationControls />
      </div>
    </div>
  );
}
