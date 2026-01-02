import { useState, useEffect } from 'react';
import { Plus, Check, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export function Todo() {
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    const saved = localStorage.getItem('wxt-todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('wxt-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: crypto.randomUUID(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="w-full h-[400px] bg-secondary/30 rounded-3xl border border-white/5 flex flex-col overflow-hidden transition-all hover:bg-secondary/40 shadow-sm backdrop-blur-sm">
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <h2 className="text-lg font-semibold text-primary">Tasks</h2>
        <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full border border-white/5">
          {todos.filter(t => !t.completed).length} pending
        </span>
      </div>
      
      <div className="p-4 border-b border-white/5 bg-black/5">
        <form onSubmit={addTodo} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-secondary/50 text-sm text-foreground rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50 border border-transparent focus:border-primary/20"
          />
          <Button size="icon" variant="ghost" className="h-9 w-9 hover:bg-primary/20 hover:text-primary rounded-lg">
            <Plus className="h-4 w-4" />
          </Button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-1">
        {todos.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground/50 text-sm italic gap-2">
            <Check className="w-8 h-8 opacity-20" />
            <p>All caught up!</p>
          </div>
        )}
        {todos.map(todo => (
          <div 
            key={todo.id} 
            className="group flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5"
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              className={cn(
                "w-5 h-5 rounded-md border flex items-center justify-center transition-all flex-shrink-0",
                todo.completed 
                  ? "bg-primary border-primary text-secondary" 
                  : "border-muted-foreground/30 hover:border-primary/50"
              )}
            >
              {todo.completed && <Check className="w-3 h-3" />}
            </button>
            <span className={cn(
              "flex-1 text-sm truncate transition-all",
              todo.completed ? "text-muted-foreground line-through decoration-primary/50" : "text-foreground"
            )}>
              {todo.text}
            </span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive p-1 rounded hover:bg-destructive/10 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
