import { History, Download, Bookmark, Puzzle, Settings, Shield } from 'lucide-react';

export function QuickLinks() {
  const links = [
    { icon: History, label: 'History', url: 'chrome://history' },
    { icon: Download, label: 'Downloads', url: 'chrome://downloads' },
    { icon: Bookmark, label: 'Bookmarks', url: 'chrome://bookmarks' },
    { icon: Puzzle, label: 'Extensions', url: 'chrome://extensions' },
    { icon: Settings, label: 'Settings', url: 'chrome://settings' },
    { icon: Shield, label: 'Privacy', url: 'chrome://settings/privacy' },
  ];

  const openLink = (url: string) => {
    // @ts-ignore
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      // @ts-ignore
      chrome.tabs.create({ url });
    } else if (typeof browser !== 'undefined') {
       // @ts-ignore
       browser.tabs.create({ url });
    } else {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="w-full h-full min-h-[180px] bg-secondary/30 rounded-3xl border border-white/5 flex flex-col p-6 transition-all hover:bg-secondary/40 shadow-sm backdrop-blur-sm">
      <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
        <Settings className="w-5 h-5" />
        Quick Links
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {links.map((link) => (
          <button
            key={link.label}
            onClick={() => openLink(link.url)}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-secondary/40 hover:bg-secondary hover:text-primary transition-all group"
          >
            <link.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              {link.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
