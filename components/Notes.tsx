import { useState, useEffect } from 'react';
import { Plus, Trash2, ArrowLeft, PenLine, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export function Notes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('wxt-notes-list');
    return saved ? JSON.parse(saved) : [{ 
      id: 'default', 
      title: 'Welcome', 
      content: 'Welcome to your new notes. Click + to add more!', 
      updatedAt: Date.now() 
    }];
  });
  
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('wxt-notes-list', JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find(n => n.id === activeNoteId);

  const createNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: '',
      content: '',
      updatedAt: Date.now()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n));
  };

  const deleteNote = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setNotes(notes.filter(n => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
  };

  return (
    <div className="w-full h-full min-h-[400px] bg-secondary/30 rounded-3xl border border-white/5 flex flex-col overflow-hidden transition-all hover:bg-secondary/40 shadow-sm backdrop-blur-sm">
      
      {/* Header Area */}
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <div className="flex items-center gap-2 text-primary">
          <PenLine className="w-5 h-5" />
          <h2 className="text-lg font-semibold">Notes</h2>
        </div>
        {activeNoteId ? (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setActiveNoteId(null)}
            className="h-8 px-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
        ) : (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={createNote}
            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full"
          >
            <Plus className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {activeNoteId && activeNote ? (
          // Editor View
          <div className="absolute inset-0 flex flex-col p-4 animate-in slide-in-from-right-4 duration-300">
            <input
              value={activeNote.title}
              onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
              placeholder="Note Title"
              className="bg-transparent text-lg font-bold text-foreground placeholder:text-muted-foreground/40 outline-none mb-3 w-full"
            />
            <textarea
              value={activeNote.content}
              onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
              placeholder="Start typing..."
              className="flex-1 bg-transparent resize-none outline-none text-sm text-foreground/90 placeholder:text-muted-foreground/30 custom-scrollbar leading-relaxed"
              spellCheck={false}
              autoFocus
            />
          </div>
        ) : (
          // List View
          <div className="absolute inset-0 overflow-y-auto p-3 custom-scrollbar space-y-2 animate-in slide-in-from-left-4 duration-300">
            {notes.length === 0 && (
              <div className="text-center text-muted-foreground/50 mt-10 text-sm">
                No notes yet
              </div>
            )}
            {notes.map(note => (
              <div
                key={note.id}
                onClick={() => setActiveNoteId(note.id)}
                className="group flex flex-col gap-1 p-3 rounded-xl hover:bg-white/5 cursor-pointer border border-transparent hover:border-white/5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className={cn("font-medium text-sm", !note.title && "italic text-muted-foreground")}>
                    {note.title || "Untitled Note"}
                  </span>
                  <button
                    onClick={(e) => deleteNote(e, note.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs text-muted-foreground truncate">
                  {note.content || "No content"}
                </span>
                <span className="text-[10px] text-muted-foreground/40">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
