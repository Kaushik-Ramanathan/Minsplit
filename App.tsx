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
      const saved = localStorage.getItem('minSplitHistory');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('minSplitTheme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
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

  useEffect(() => {
    localStorage.setItem('minSplitHistory', JSON.stringify(history));
  }, [history]);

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
    setHistory(prev => [item, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-modern-white dark:bg-modern-black text-modern-black dark:text-modern-white transition-colors duration-300 relative">
      
      {!showChat ? (
        <LandingPage 
          onStart={handleStart} 
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
          onOpenHistory={() => setIsHistoryOpen(true)}
        />
      ) : (
        <ChatInterface 
          initialQuery={initialQuery} 
          onReset={handleReset}
          isDarkMode={isDarkMode}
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
            variant="secondary" 
            onClick={toggleTheme} 
            className="rounded-full !p-4 shadow-xl border-4 border-black bg-white dark:bg-zinc-800"
          >
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </NeoButton>
        </div>
      )}
    </div>
  );
};

export default App;