import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';

export function Search() {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
  };

  return (
    <form 
      onSubmit={handleSearch}
      className="w-full max-w-xl relative group"
    >
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <SearchIcon className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="w-full bg-secondary hover:bg-secondary/80 text-foreground placeholder:text-muted-foreground rounded-xl py-4 pl-12 pr-6 outline-none border border-transparent focus:border-primary/20 transition-all duration-200"
        autoFocus
      />
    </form>
  );
}
