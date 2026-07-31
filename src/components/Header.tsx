import React from 'react';
import { ActiveView } from '../types';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  activeCaseCount: number;
  onNewCase?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  activeCaseCount,
  onNewCase,
}) => {
  return (
    <header className="w-full top-0 sticky z-40 bg-[#131313]/90 backdrop-blur-md border-b border-[#4e4639]/30 flex justify-between items-center px-4 md:px-12 py-3 md:py-4">
      {/* Mobile Title */}
      <div 
        className="md:hidden flex items-center gap-2 text-[#e9c176] cursor-pointer"
        onClick={() => setActiveView('landing')}
      >
        <span className="material-symbols-outlined">account_balance</span>
        <span className="font-serif font-bold text-lg tracking-tight uppercase">HAWTHORNE</span>
      </div>

      {/* New Case Button in place of removed top nav redirect buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            if (onNewCase) onNewCase();
            else setActiveView('chat');
          }}
          className="flex items-center gap-2 bg-[#e9c176] text-[#131313] font-sans text-xs font-bold tracking-wider uppercase px-4 py-2 rounded hover:bg-[#ffdea5] transition-all active:scale-95 shadow-md cursor-pointer"
          title="Open New Investigation"
        >
          <span className="material-symbols-outlined text-base">add_box</span>
          <span>New Case</span>
        </button>
      </div>

      {/* Status Indicators & Actions */}
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveView('dashboard')}
            className="p-1.5 text-[#d1c5b4]/70 hover:text-[#e9c176] transition-colors relative"
            title="System Alerts"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ffb4ab] animate-ping"></span>
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ffb4ab]"></span>
          </button>
          <button 
            onClick={() => setActiveView('settings')}
            className="p-1.5 text-[#d1c5b4]/70 hover:text-[#e9c176] transition-colors"
            title="Security Status"
          >
            <span className="material-symbols-outlined text-xl">security</span>
          </button>
        </div>

        <div className="hidden lg:block h-6 w-[1px] bg-[#4e4639]/30 mx-1"></div>

        <button
          onClick={() => setActiveView('landing')}
          className="font-sans text-[11px] font-semibold tracking-widest text-[#d1c5b4]/80 border border-[#4e4639]/50 px-3.5 py-1.5 hover:bg-[#2a2a2a] hover:text-[#e9c176] transition-all active:opacity-70 uppercase"
        >
          SECURE LOG OUT
        </button>
      </div>
    </header>
  );
};
