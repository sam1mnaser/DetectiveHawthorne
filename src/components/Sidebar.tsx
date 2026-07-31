import React from 'react';
import { ActiveView } from '../types';
import { HAWTHORNE_AVATAR } from '../mockData';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onNewCase?: () => void;
  unreadAlertsCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  onNewCase,
}) => {
  const navItems = [
    { id: 'dashboard' as ActiveView, label: 'Active Investigations', icon: 'search_insights' },
    { id: 'chat' as ActiveView, label: 'Investigation Workspace', icon: 'chat_bubble' },
    { id: 'evidence' as ActiveView, label: 'Evidence Vault', icon: 'inventory_2' },
    { id: 'archive' as ActiveView, label: 'Case Archives', icon: 'folder_open' },
    { id: 'dossier' as ActiveView, label: 'Agency Dossier', icon: 'account_balance' },
  ];

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden md:flex flex-col h-screen w-64 left-0 top-0 sticky bg-[#1f2020] border-r border-[#4e4639]/30 py-6 px-4 z-50 select-none">
        {/* Header Logo */}
        <div 
          className="mb-6 cursor-pointer group"
          onClick={() => setActiveView('landing')}
        >
          <div className="flex items-center gap-2.5 mb-1">
            <span className="material-symbols-outlined text-[#e9c176] text-3xl group-hover:scale-105 transition-transform">
              account_balance
            </span>
            <h1 className="font-serif text-xl font-bold text-[#e9c176] tracking-tight">
              Detective Hawthorne
            </h1>
          </div>
          <p className="font-sans text-[10px] text-[#d1c5b4]/60 tracking-[0.2em] uppercase px-1">
            Confidential Agency
          </p>
        </div>

        {/* New Case Action Button on top of Operations */}
        <div className="mb-6">
          <button
            onClick={() => {
              if (onNewCase) onNewCase();
              else setActiveView('chat');
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider py-2.5 px-3 rounded hover:bg-[#ffdea5] transition-all active:scale-95 shadow-md cursor-pointer"
            title="Start New Investigation Case"
          >
            <span className="material-symbols-outlined text-base font-bold">add_box</span>
            <span>New Case</span>
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          <div className="font-sans text-[10px] font-semibold tracking-widest text-[#d1c5b4]/40 uppercase px-3 mb-2">
            Operations
          </div>
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full group flex items-center gap-3.5 px-3.5 py-2.5 text-left transition-all active:scale-[0.98] rounded-sm ${
                  isActive
                    ? 'text-[#e9c176] bg-[#e9c176]/10 border-l-2 border-[#e9c176] font-medium'
                    : 'text-[#d1c5b4] hover:bg-[#2a2a2a] hover:text-[#e4e2e1]'
                }`}
              >
                <span className={`material-symbols-outlined text-xl ${isActive ? 'fill-1' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-sans text-xs font-semibold uppercase tracking-widest">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Options & Investigator Profile */}
        <div className="mt-auto space-y-1 border-t border-[#4e4639]/20 pt-3 relative">
          {/* Settings Button */}
          <button
            onClick={() => setActiveView('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-left text-xs uppercase tracking-widest transition-colors rounded ${
              activeView === 'settings' ? 'text-[#e9c176] bg-[#e9c176]/10' : 'text-[#d1c5b4]/70 hover:text-[#e4e2e1] hover:bg-[#2a2a2a]/40'
            }`}
          >
            <span className="material-symbols-outlined text-sm">settings</span>
            <span>Settings</span>
          </button>

          {/* Log Out Button */}
          <button
            onClick={() => {
              if (window.confirm('Log out from Detective Hawthorne confidential terminal?')) {
                setActiveView('landing');
              }
            }}
            className="w-full flex items-center gap-3 px-3 py-2 text-left text-xs uppercase tracking-widest text-[#fca5a5]/80 hover:text-[#fca5a5] hover:bg-[#331816]/50 rounded transition-colors cursor-pointer"
            title="End Session & Log Out"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span>Log Out</span>
          </button>

          {/* Investigator Profile */}
          <button
            onClick={() => setActiveView('dossier')}
            className="w-full mt-2 flex items-center gap-3 px-2 py-2 hover:bg-[#2a2a2a]/60 rounded transition-colors group text-left border-t border-[#4e4639]/20"
          >
            <div className="w-8 h-8 overflow-hidden border border-[#4e4639]/50 rounded-sm">
              <img
                src={HAWTHORNE_AVATAR}
                alt="Detective Hawthorne"
                className="w-full h-full object-cover grayscale opacity-85 group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="font-sans text-[11px] font-bold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors truncate">
                H. HAWTHORNE
              </p>
              <p className="font-sans text-[10px] text-[#d1c5b4]/60 italic truncate">
                Lead Investigator
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#1f2020] border-t border-[#4e4639]/30 px-2 py-1.5 flex justify-around items-center z-50">
        <button
          onClick={() => {
            if (onNewCase) onNewCase();
            else setActiveView('chat');
          }}
          className="flex flex-col items-center gap-0.5 py-1 px-1.5 text-[#e9c176]"
        >
          <span className="material-symbols-outlined text-xl">add_box</span>
          <span className="font-sans text-[8px] uppercase tracking-wider font-bold">New Case</span>
        </button>

        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center gap-0.5 py-1 px-1.5 ${
                isActive ? 'text-[#e9c176]' : 'text-[#d1c5b4]/60'
              }`}
            >
              <span className="material-symbols-outlined text-lg">{item.icon}</span>
              <span className="font-sans text-[8px] uppercase tracking-wider">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

