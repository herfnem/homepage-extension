import { useState } from 'react';
import { Monitor, Moon, Sun, Volume2, VolumeX, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch'; // Assuming we have a switch or will use a button toggle

export function SettingsTab() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('wxt-sound') !== 'false';
  });

  const clearData = (key: string) => {
    if (confirm('Are you sure you want to clear this data?')) {
      localStorage.removeItem(key);
      window.location.reload();
    }
  };

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    localStorage.setItem('wxt-sound', String(newState));
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      <div className="bg-secondary/30 rounded-3xl border border-white/5 p-8 backdrop-blur-sm">
        <h2 className="text-xl font-semibold text-primary mb-6">Preferences</h2>
        
        <div className="space-y-6">
          {/* Sound Toggle */}
          {/* <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/40">
            <div className="flex items-center gap-3">
              {soundEnabled ? <Volume2 className="w-5 h-5 text-primary" /> : <VolumeX className="w-5 h-5 text-muted-foreground" />}
              <div>
                <p className="font-medium">Sound Effects</p>
                <p className="text-xs text-muted-foreground">Enable sounds for timer and interactions</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={toggleSound}>
              {soundEnabled ? 'On' : 'Off'}
            </Button>
          </div> */}

          <div className="p-4 rounded-xl bg-secondary/40 border border-white/5">
            <h3 className="font-medium mb-4 text-foreground/90">Data Management</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Reset Todos</span>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => clearData('wxt-todos')}>
                  <Trash2 className="w-4 h-4 mr-2" /> Clear
                </Button>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Reset Notes</span>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => clearData('wxt-notes-list')}>
                  <Trash2 className="w-4 h-4 mr-2" /> Clear
                </Button>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Reset Speed Dials</span>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => clearData('wxt-speed-dials')}>
                  <Trash2 className="w-4 h-4 mr-2" /> Clear
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center pt-4">
             <p className="text-xs text-muted-foreground">
               WXT React Starter • v0.1.0 • Built with ❤️
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
