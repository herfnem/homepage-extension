import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Pomodoro() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Optional: Play sound or notification here
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode: 'work' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'work' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'work' 
    ? ((25 * 60 - timeLeft) / (25 * 60)) * 100 
    : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

  return (
    <div className="w-full h-[400px] bg-secondary/30 rounded-3xl border border-white/5 flex flex-col items-center justify-center gap-8 p-6 transition-all hover:bg-secondary/40 shadow-sm backdrop-blur-sm relative overflow-hidden group">
      
      {/* Header / Mode Switcher */}
      <div className="flex gap-2 z-10">
        <button
          onClick={() => switchMode('work')}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
            mode === 'work' 
              ? "bg-primary text-secondary" 
              : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
          )}
        >
          <Briefcase className="w-4 h-4" /> Focus
        </button>
        <button
          onClick={() => switchMode('break')}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
            mode === 'break' 
              ? "bg-primary text-secondary" 
              : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
          )}
        >
          <Coffee className="w-4 h-4" /> Break
        </button>
      </div>

      {/* Timer Display */}
      <div className="relative z-10">
        <div className="text-8xl font-bold tracking-tighter tabular-nums text-foreground drop-shadow-sm">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 z-10">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-primary text-secondary hover:bg-primary/90 shadow-lg hover:scale-105 transition-all"
          onClick={toggleTimer}
        >
          {isActive ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-12 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
          onClick={resetTimer}
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>

      {/* Progress Background (Subtle Fill) */}
      <div 
        className="absolute bottom-0 left-0 right-0 bg-primary/5 transition-all duration-1000 ease-linear pointer-events-none"
        style={{ height: `${progress}%` }}
      />
    </div>
  );
}
