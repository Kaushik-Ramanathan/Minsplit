import React from 'react';
import { X, Clock, Trash2 } from 'lucide-react';
import { NeoButton } from './NeobrutalistComponents';
import { HistoryItem } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onClear: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ isOpen, onClose, history, onClear }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div inert={!isOpen} aria-hidden={!isOpen} className={`fixed top-0 right-0 h-full w-full md:w-96 bg-modern-white text-modern-black border-l-4 border-black z-[110] transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-4">
            <h2 className="font-display font-bold text-lg md:text-2xl uppercase flex items-center gap-2">
              <Clock className="stroke-[3px]" /> Past Decisions
            </h2>
            <button aria-label="Close history" onClick={onClose} className="hover:bg-modern-black hover:text-white p-1 border-2 border-transparent hover:border-black transition-colors">
              <X size={32} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 [overflow-wrap:anywhere]">
            {history.length === 0 ? (
              <div className="text-center font-mono text-gray-400 mt-20">
                No battles recorded yet.
              </div>
            ) : (
              history.map((item) => (
                <div key={item.id} className="border-4 border-black p-4 shadow-lg hover:translate-x-1 transition-transform bg-white">
                  <p className="font-mono text-xs text-gray-500 mb-2">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </p>
                  <p className="font-bold font-display mb-2 line-clamp-2">"{item.query}"</p>
                  <div className="bg-modern-black text-white p-2 font-mono text-sm">
                    🔮 {item.verdict}
                  </div>
                </div>
              ))
            )}
          </div>

          {history.length > 0 && (
            <div className="mt-6 pt-4 border-t-4 border-black">
               <NeoButton variant="secondary" onClick={onClear} className="w-full flex justify-center items-center gap-2 text-red-600 border-red-600 hover:bg-red-50">
                 <Trash2 size={18} /> Burn History
               </NeoButton>
            </div>
          )}
        </div>
      </div>
    </>
  );
};