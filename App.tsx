import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { ChatInterface } from './components/ChatInterface';
import { HistoryDrawer } from './components/HistoryDrawer';
import { Sun, Moon } from 'lucide-react';
import { NeoButton } from './components/NeobrutalistComponents';
import { HistoryItem } from './types';

const App: React.FC = () => {
  const [showChat, setShowChat] = useState(false);
  const [initialQuery, setInitialQuery] = useState('');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        // Keep legacy entries available until the user clears them.
        const saved = localStorage.getItem('minSplitHistory');
        const items = JSON.parse(saved ?? '[]');
        return Array.isArray(items) ? items.filter(item =>
          typeof item?.query === 'string' && typeof item.verdict === 'string'
        ) : [];
      } catch { return []; }
    }
    return [];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('minSplitTheme');
      return saved !== 'light';
    }
    return true; // Default to dark for Neobrutalist aesthetic
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('minSplitTheme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('minSplitTheme', 'light');
    }
  }, [isDarkMode]);

  const handleStart = (query: string) => {
    setInitialQuery(query);
    setShowChat(true);
  };

  const handleReset = () => {
    setShowChat(false);
    setInitialQuery('');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const addHistoryItem = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev].slice(0, 20));
  };

  const clearHistory = () => {
    localStorage.removeItem('minSplitHistory');
    setHistory([]);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-modern-white dark:bg-modern-black text-modern-black dark:text-modern-white transition-colors duration-300 relative">
      
      {!showChat ? (
        <LandingPage 
          onStart={handleStart} 
          onOpenHistory={() => setIsHistoryOpen(true)}
        />
      ) : (
        <ChatInterface 
          initialQuery={initialQuery} 
          onReset={handleReset}
          onSaveVerdict={addHistoryItem}
        />
      )}

      <HistoryDrawer 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClear={clearHistory}
      />
      
      {/* Mobile Theme Toggle */}
      {!showChat && (
        <div className="fixed bottom-6 right-6 z-[60] md:hidden">
          <NeoButton
            aria-label={isDarkMode ? "Use light theme" : "Use dark theme"}
            variant="secondary" 
            onClick={toggleTheme} 
            className="rounded-full !p-4 shadow-xl border-4 border-black !bg-white !text-black dark:!bg-zinc-800 dark:!text-white"
          >
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </NeoButton>
        </div>
      )}
    </div>
  );
};

export default App;
