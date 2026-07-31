import React, { useState } from 'react';
import { ActiveView } from '../types';

interface LandingPageProps {
  setActiveView: (view: ActiveView) => void;
  onStartInquiry: (initialQuery: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveView, onStartInquiry }) => {
  const [quickQuery, setQuickQuery] = useState('');

  const sampleCases = [
    {
      type: 'Code Investigation',
      title: 'Uncaught TypeError: Cannot read properties of undefined',
      prompt: 'I am getting an uncaught TypeError in my React state handler when rendering user properties.',
      icon: 'code',
    },
    {
      type: 'Mathematical Mystery',
      title: 'Optimal Distribution Equation',
      prompt: 'What is the probability of selecting three consecutive primes from a set of 100 integers?',
      icon: 'calculate',
    },
    {
      type: 'Culinary Inquiry',
      title: 'The Perfect Espresso Extraction',
      prompt: 'What molecular variables determine the ideal crema pressure for an espresso shot?',
      icon: 'coffee',
    },
    {
      type: 'Forensic Logic',
      title: 'The Missing Artifact Timestamp',
      prompt: 'Security footage was tampered with between 03:14 and 03:28 AM. How do I verify the metadata integrity?',
      icon: 'search_insights',
    },
  ];

  const handleLaunch = (query: string) => {
    onStartInquiry(query);
    setActiveView('chat');
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e4e2e1] flex flex-col relative overflow-x-hidden selection:bg-[#e9c176] selection:text-[#131313]">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        {/* Animated Badge */}
        <div className="relative mb-8 group cursor-pointer" onClick={() => setActiveView('dossier')}>
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border border-[#e9c176]/50 bg-[#1f2020] flex items-center justify-center shadow-[0_0_30px_rgba(233,193,118,0.15)] group-hover:scale-105 transition-transform duration-500">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-[#e9c176]/30 flex flex-col items-center justify-center text-[#e9c176]">
              <span className="material-symbols-outlined text-4xl mb-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                shield_person
              </span>
              <span className="font-sans text-[8px] tracking-[0.25em] font-bold uppercase text-[#e9c176]/80">
                882-J
              </span>
            </div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#e9c176] text-[#131313] font-sans text-[9px] font-bold px-3 py-0.5 rounded-full uppercase tracking-widest shadow-md">
            OFFICIAL AGENCY
          </div>
        </div>

        {/* Title & Tagline */}
        <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-[#e4e2e1] mb-4">
          Detective Hawthorne
        </h1>
        <p className="font-serif italic text-xl md:text-2xl text-[#e9c176] mb-6 max-w-2xl leading-relaxed">
          "Every Question Is A Case Waiting To Be Solved."
        </p>

        <p className="font-sans text-sm md:text-base text-[#d1c5b4]/80 max-w-2xl leading-relaxed mb-10">
          This is not a generic chatbot. You are Detective Hawthorne's investigation partner.
          Every query becomes an official case file with evidence analysis, deduction, and verdict.
        </p>

        {/* Input Bar / Quick Dispatch */}
        <div className="w-full max-w-2xl mb-12 relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (quickQuery.trim()) handleLaunch(quickQuery);
            }}
            className="flex items-center bg-[#1f2020] border border-[#e9c176]/40 p-2 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] focus-within:border-[#e9c176] transition-all"
          >
            <span className="material-symbols-outlined text-[#e9c176] ml-4 text-xl">
              search
            </span>
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Submit witness statement or state a case question..."
              className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-[#e4e2e1] placeholder-[#d1c5b4]/40 font-sans"
            />
            <button
              type="submit"
              className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-[#ffdea5] transition-all active:scale-95 cursor-pointer shadow-md"
            >
              Start Investigation
            </button>
          </form>
        </div>

        {/* Preset Case Starters */}
        <div className="w-full max-w-4xl mb-16">
          <p className="font-sans text-[11px] font-semibold tracking-widest text-[#d1c5b4]/50 uppercase mb-4 text-center">
            OR OPEN A CLASSIFIED INQUIRY:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sampleCases.map((item, index) => (
              <div
                key={index}
                onClick={() => handleLaunch(item.prompt)}
                className="bg-[#1f2020] border border-[#4e4639]/30 hover:border-[#e9c176]/60 p-4 rounded text-left cursor-pointer transition-all hover:bg-[#2a2a2a] group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-sans text-[10px] font-semibold tracking-widest text-[#e9c176] uppercase flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">{item.icon}</span>
                    {item.type}
                  </span>
                  <span className="material-symbols-outlined text-[#d1c5b4]/40 group-hover:text-[#e9c176] transition-colors text-sm">
                    arrow_forward
                  </span>
                </div>
                <h4 className="font-serif text-sm font-semibold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors line-clamp-1 mb-1">
                  {item.title}
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/70 line-clamp-2">
                  "{item.prompt}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="bg-[#0e0e0e] border-t border-b border-[#4e4639]/20 py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#e4e2e1] mb-2">
              Agency Capabilities
            </h2>
            <p className="font-sans text-xs tracking-widest text-[#d1c5b4]/60 uppercase">
              Engineered for Logical Precision & Forensic Analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div 
              onClick={() => setActiveView('chat')}
              className="bg-[#1f2020] p-6 border border-[#4e4639]/30 hover:border-[#e9c176]/60 transition-all cursor-pointer group rounded"
            >
              <div className="w-12 h-12 bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176] mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">search_insights</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#e4e2e1] mb-2 group-hover:text-[#e9c176] transition-colors">
                AI Detective
              </h3>
              <p className="font-sans text-xs text-[#d1c5b4]/70 leading-relaxed">
                Powered by server-side Gemini intelligence. Observant, calm, and analytical persona with dry detective wit.
              </p>
            </div>

            <div 
              onClick={() => setActiveView('evidence')}
              className="bg-[#1f2020] p-6 border border-[#4e4639]/30 hover:border-[#e9c176]/60 transition-all cursor-pointer group rounded"
            >
              <div className="w-12 h-12 bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176] mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#e4e2e1] mb-2 group-hover:text-[#e9c176] transition-colors">
                Evidence Analysis
              </h3>
              <p className="font-sans text-xs text-[#d1c5b4]/70 leading-relaxed">
                Attach visual evidence photos, code snippets, or text logs for deep forensic inspection and data extraction.
              </p>
            </div>

            <div 
              onClick={() => setActiveView('archive')}
              className="bg-[#1f2020] p-6 border border-[#4e4639]/30 hover:border-[#e9c176]/60 transition-all cursor-pointer group rounded"
            >
              <div className="w-12 h-12 bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176] mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">folder_open</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#e4e2e1] mb-2 group-hover:text-[#e9c176] transition-colors">
                Case Archive
              </h3>
              <p className="font-sans text-xs text-[#d1c5b4]/70 leading-relaxed">
                Catalog and review previous investigations with realistic case numbers, timestamps, and threat levels.
              </p>
            </div>

            <div 
              onClick={() => setActiveView('dashboard')}
              className="bg-[#1f2020] p-6 border border-[#4e4639]/30 hover:border-[#e9c176]/60 transition-all cursor-pointer group rounded"
            >
              <div className="w-12 h-12 bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176] mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">timeline</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#e4e2e1] mb-2 group-hover:text-[#e9c176] transition-colors">
                Interactive Timeline
              </h3>
              <p className="font-sans text-xs text-[#d1c5b4]/70 leading-relaxed">
                Monitor live metro surveillance, high-priority agency alerts, and real-time activity logs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto px-6 md:px-12 py-8 bg-[#0a0a0a] border-t border-[#4e4639]/20 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-[#d1c5b4]/50">
        <p className="font-sans text-[10px] tracking-widest uppercase">
          Agency Hawthorne © 2026 - Authorized Partner Access Only
        </p>
        <div className="flex gap-6 font-sans text-[10px] tracking-widest uppercase">
          <button onClick={() => setActiveView('dashboard')} className="hover:text-[#e9c176] transition-colors">
            Case Dashboard
          </button>
          <button onClick={() => setActiveView('dossier')} className="hover:text-[#e9c176] transition-colors">
            Agency Dossier
          </button>
          <button onClick={() => setActiveView('settings')} className="hover:text-[#e9c176] transition-colors">
            Security Protocol
          </button>
        </div>
      </footer>
    </div>
  );
};
