import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Folder, File } from 'lucide-react';

interface BookmarkNode {
  id: string;
  parentId?: string;
  index?: number;
  url?: string;
  title: string;
  dateAdded?: number;
  dateGroupModified?: number;
  children?: BookmarkNode[];
}

export function Bookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkNode[]>([]);

  useEffect(() => {
    // @ts-ignore
    browser.bookmarks.getRecent(10).then((items) => {
      setBookmarks(items);
    });
  }, []);

  return (
    <Card className="w-full max-w-md bg-black/40 border-white/10 backdrop-blur-md text-white">
      <CardHeader>
        <CardTitle className="text-xl font-medium">Recent Bookmarks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {bookmarks.map((bookmark) => (
            <a
              key={bookmark.id}
              href={bookmark.url}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-white/10 transition-colors text-sm"
            >
              <div className="p-2 bg-white/10 rounded-full">
                {bookmark.url ? (
                  <File className="w-4 h-4" />
                ) : (
                  <Folder className="w-4 h-4" />
                )}
              </div>
              <span className="truncate flex-1">{bookmark.title}</span>
            </a>
          ))}
          {bookmarks.length === 0 && (
            <div className="text-center text-white/50 py-4">
              No recent bookmarks found
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
