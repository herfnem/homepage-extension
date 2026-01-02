import { useState, useEffect } from 'react';
import { Quote as QuoteIcon } from 'lucide-react';

export function Quote() {
  const [quote, setQuote] = useState({ content: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" });
  
  useEffect(() => {
    const cached = localStorage.getItem('wxt-daily-quote');
    const today = new Date().toDateString();
    
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed.date === today) {
        setQuote(parsed.quote);
        return;
      }
    }

    fetch('https://api.allorigins.win/raw?url=https://zenquotes.io/api/today')
      .then(res => res.json())
      .then(data => {
        if (data && data[0]) {
          const newQuote = { content: data[0].q, author: data[0].a };
          setQuote(newQuote);
          localStorage.setItem('wxt-daily-quote', JSON.stringify({ date: today, quote: newQuote }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="hidden lg:flex flex-col items-end text-right max-w-sm">
      <p className="text-sm font-medium text-muted-foreground/80 italic leading-snug">
        "{quote.content}"
      </p>
      <p className="text-xs text-primary mt-1 font-semibold">
        {quote.author}
      </p>
    </div>
  );
}
