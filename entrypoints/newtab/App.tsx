import { useState, useEffect } from 'react';
import { Clock } from '@/components/Clock';
import { Search } from '@/components/Search';
import { Favorites } from '@/components/Favorites';
import { Weather } from '@/components/Weather';
import { Todo } from '@/components/Todo';
import { Notes } from '@/components/Notes';
import { Pomodoro } from '@/components/Pomodoro';
import { QuickLinks } from '@/components/QuickLinks';
import { Quote } from '@/components/Quote';
import { News } from '@/components/News';
import { SettingsTab } from '@/components/SettingsTab';
import { LayoutGrid, Newspaper, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function App() {
  const [activeTab, setActiveTab] = useState<'focus' | 'news' | 'settings'>('focus');
  const [showWidgets, setShowWidgets] = useState(() => {
    const saved = localStorage.getItem('wxt-show-widgets');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('wxt-show-widgets', JSON.stringify(showWidgets));
  }, [showWidgets]);

  const tabs = [
    { id: 'focus', label: 'Focus', icon: LayoutGrid },
    { id: 'news', label: 'Briefing', icon: Newspaper },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ] as const;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative overflow-hidden text-foreground">
      
      {/* 1. Header */}
      <header className="w-full max-w-[1600px] mx-auto p-6 flex items-start justify-between z-20">
        <div className="animate-in fade-in slide-in-from-top-4 duration-700 w-1/3">
          <Weather />
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center bg-secondary/30 backdrop-blur-md rounded-full p-1 border border-white/5 animate-in fade-in slide-in-from-top-4 duration-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeTab === tab.id
                  ? "bg-primary text-secondary shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="flex gap-4 items-center justify-end w-1/3 animate-in fade-in slide-in-from-top-4 duration-700 delay-100">
           <Quote />
        </div>
      </header>

      {/* 2. Main Content Area - Swaps based on Tab */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto z-10 p-6 flex flex-col">
        
        {/* Tab 1: Focus (Original Dashboard) */}
        {activeTab === 'focus' && (
          <div className="flex flex-col gap-10 h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Hero Section */}
            <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto -mt-10 mb-10">
              <Clock />
              <Search />
              <Favorites />
            </div>

            {/* Dashboard Grid */}
            <div className="flex flex-col gap-6 pb-8">
              {/* Top Row: Main Widgets */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                <div className="animate-in slide-in-from-bottom-8 duration-700 delay-100">
                  <Todo />
                </div>
                <div className="animate-in slide-in-from-bottom-8 duration-700 delay-200">
                  <Pomodoro />
                </div>
                <div className="animate-in slide-in-from-bottom-8 duration-700 delay-300">
                  <Notes />
                </div>
              </div>

              {/* Bottom Row: QuickLinks */}
              <div className="animate-in slide-in-from-bottom-8 duration-700 delay-400">
                <QuickLinks />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: News */}
        {activeTab === 'news' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex items-center justify-center">
             <News />
          </div>
        )}

        {/* Tab 3: Settings */}
        {activeTab === 'settings' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex items-center justify-center">
             <SettingsTab />
          </div>
        )}

      </main>

      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[128px] pointer-events-none" />
    </div>
  );
}

export default App;
