import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Plus, X, Globe, MoreHorizontal, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Site {
  url: string;
  title: string;
  id: string;
}

export function Favorites() {
  const [sites, setSites] = useState<Site[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Load sites on mount
  useEffect(() => {
    const loadSites = async () => {
      const saved = localStorage.getItem('wxt-speed-dials');
      if (saved) {
        setSites(JSON.parse(saved));
      } else {
        // Initial fallback to browser top sites
        try {
          // @ts-ignore
          const topSites = await browser.topSites.get();
          const initialSites = topSites.slice(0, 5).map((s: any) => ({
            id: crypto.randomUUID(),
            url: s.url,
            title: s.title || new URL(s.url).hostname
          }));
          setSites(initialSites);
        } catch (e) {
          setSites([]);
        }
      }
    };
    loadSites();
  }, []);

  // Save changes
  useEffect(() => {
    if (sites.length > 0) {
      localStorage.setItem('wxt-speed-dials', JSON.stringify(sites));
    }
  }, [sites]);

  // Handle outside click for menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpenId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;

    let finalUrl = newUrl;
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = 'https://' + finalUrl;
    }

    let finalTitle = newTitle;
    if (!finalTitle) {
      try {
        finalTitle = new URL(finalUrl).hostname;
      } catch {
        finalTitle = 'Bookmark';
      }
    }

    const newSite: Site = {
      id: crypto.randomUUID(),
      url: finalUrl,
      title: finalTitle
    };

    setSites([...sites, newSite]);
    setNewUrl('');
    setNewTitle('');
    setIsAdding(false);
  };

  const removeSite = (id: string) => {
    setSites(sites.filter(s => s.id !== id));
    setMenuOpenId(null);
  };

  const getFaviconUrl = (url: string) => {
    try {
      const u = new URL(url);
      return `https://www.google.com/s2/favicons?domain=${u.hostname}&sz=128`;
    } catch {
      return '';
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-6 mt-4">
        {sites.map((site) => (
          <div 
            key={site.id} 
            className="group relative flex flex-col items-center gap-2"
            onMouseLeave={() => setMenuOpenId(null)}
          >
            <a
              href={site.url}
              title={site.title}
              className="w-16 h-16 rounded-2xl bg-secondary/80 hover:bg-secondary border border-white/5 hover:border-primary/30 flex items-center justify-center transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <img 
                src={getFaviconUrl(site.url)} 
                alt={site.title} 
                className="w-8 h-8 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                }}
              />
              <Globe className="hidden w-6 h-6 text-muted-foreground" />
            </a>
            
            <span className="text-xs text-muted-foreground max-w-[80px] truncate group-hover:text-foreground transition-colors">
              {site.title}
            </span>

            {/* Quick Delete Action */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                removeSite(site.id);
              }}
              className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-destructive/90"
              title="Remove"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}

        {/* Add Button */}
        <button
          onClick={() => setIsAdding(true)}
          className="flex flex-col items-center justify-center gap-2 group"
        >
          <div className="w-16 h-16 rounded-2xl bg-secondary/30 border border-dashed border-muted-foreground/30 flex items-center justify-center transition-all hover:border-primary/50 hover:bg-secondary/50 hover:text-primary">
            <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">Add</span>
        </button>
      </div>

      {isAdding && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-background border border-white/10 p-6 rounded-2xl w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-semibold text-foreground mb-4">Add Shortcut</h3>
            <form onSubmit={handleAdd} className="flex flex-col gap-4">
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground font-medium uppercase">URL</label>
                <input
                  type="text"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="example.com"
                  className="w-full bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50 border border-transparent focus:border-primary/20"
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground font-medium uppercase">Name (Optional)</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="My Website"
                  className="w-full bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50 border border-transparent focus:border-primary/20"
                />
              </div>
              <div className="flex gap-2 justify-end mt-2">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setIsAdding(false)}
                  className="hover:bg-destructive/10 hover:text-destructive"
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={!newUrl}>
                  Add Shortcut
                </Button>
              </div>
            </form>
          </div>
        </div>, 
        document.body
      )}
    </div>
  );
}
