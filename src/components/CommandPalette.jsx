import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, ArrowRight } from 'lucide-react';
import { useSoundEffect } from '../hooks/useSoundEffect';

const actions = [
  { id: 'home', title: 'Go to Home', section: '#home' },
  { id: 'about', title: 'Go to About', section: '#about' },
  { id: 'projects', title: 'View Projects', section: '#projects' },
  { id: 'contact', title: 'Contact Me', section: '#contact' },
  { id: 'resume', title: 'Download Resume', action: () => window.open('/resume.pdf', '_blank') },
];

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { playClick, playHover } = useSoundEffect();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredActions = actions.filter(action =>
    action.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleAction = (action) => {
    playClick();
    if (action.section) {
      const element = document.querySelector(action.section);
      if (element) {
        window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
      }
    } else if (action.action) {
      action.action();
    }
    setIsOpen(false);
    setSearch('');
  };

  return (
    <>
      {/* Search trigger button (optional, since it's mostly keyboard) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden glass-card"
            >
              <div className="flex items-center px-4 py-4 border-b border-border">
                <Search className="w-5 h-5 text-muted-foreground mr-3" />
                <input
                  type="text"
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-lg"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  autoFocus
                />
                <div className="flex items-center space-x-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  <Command size={12} />
                  <span>K</span>
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filteredActions.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground">No results found.</div>
                ) : (
                  filteredActions.map((action, index) => (
                    <button
                      key={action.id}
                      onClick={() => handleAction(action)}
                      onMouseEnter={playHover}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-primary/10 text-left transition-colors group"
                    >
                      <span className="text-foreground font-medium">{action.title}</span>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
