import React, { useState } from 'react';

export const SettingsPage: React.FC = () => {
  const [clearanceLevel, setClearanceLevel] = useState('Class-A');
  const [witIntensity, setWitIntensity] = useState('Subtle & Professional');
  const [soundEffects, setSoundEffects] = useState(true);
  const [autoClose, setAutoClose] = useState(false);
  const [investigationDepth, setInvestigationDepth] = useState('Exhaustive (Deep Forensic)');

  const [toast, setToast] = useState(false);

  const handleSave = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-4xl mx-auto w-full min-h-[calc(100vh-65px)]">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#4e4639]/30 pb-6">
        <div>
          <div className="flex items-center gap-2 text-[#e9c176] mb-1">
            <span className="material-symbols-outlined text-lg">settings</span>
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase">
              PRECINCT SYSTEM PREFERENCES
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#e4e2e1] tracking-tight">
            Agency Settings & Security Protocol
          </h1>
        </div>

        {toast && (
          <div className="bg-green-900/90 text-green-200 border border-green-500/50 px-4 py-2 rounded text-xs font-mono uppercase font-bold animate-bounce">
            Settings Saved
          </div>
        )}
      </div>

      {/* Settings Options */}
      <div className="space-y-6">
        {/* Security Clearance */}
        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-6 rounded space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#e4e2e1] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#e9c176]">security</span>
            Security Clearance & Authorization
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Class-A (Lead Investigator)', 'Class-B (Field Specialist)', 'Class-C (Observer)'].map((level) => {
              const val = level.split(' ')[0];
              const isSelected = clearanceLevel === val;
              return (
                <div
                  key={level}
                  onClick={() => setClearanceLevel(val)}
                  className={`p-4 rounded border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#e9c176]/10 border-[#e9c176] text-[#e9c176]'
                      : 'bg-[#131313] border-[#4e4639]/40 text-[#d1c5b4]/70 hover:border-[#d1c5b4]'
                  }`}
                >
                  <div className="font-mono text-xs font-bold uppercase mb-1">{val}</div>
                  <div className="font-sans text-[11px] opacity-80">{level}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Investigation Engine Tuning */}
        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-6 rounded space-y-6">
          <h3 className="font-serif text-lg font-bold text-[#e4e2e1] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#e9c176]">tune</span>
            Detective Engine Parameters
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-2">
                Forensic Depth Strategy
              </label>
              <select
                value={investigationDepth}
                onChange={(e) => setInvestigationDepth(e.target.value)}
                className="w-full bg-[#131313] border border-[#4e4639]/40 p-3 rounded text-xs text-[#e4e2e1] outline-none focus:border-[#e9c176]"
              >
                <option value="Exhaustive (Deep Forensic)">Exhaustive (Deep Forensic)</option>
                <option value="Rapid Triage (High Speed)">Rapid Triage (High Speed)</option>
                <option value="Strict Deductive Proof">Strict Deductive Proof</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-wider text-[#d1c5b4]/70 mb-2">
                Detective Hawthorne Humor & Tone Tone
              </label>
              <select
                value={witIntensity}
                onChange={(e) => setWitIntensity(e.target.value)}
                className="w-full bg-[#131313] border border-[#4e4639]/40 p-3 rounded text-xs text-[#e4e2e1] outline-none focus:border-[#e9c176]"
              >
                <option value="Subtle & Professional">Subtle & Professional (Default)</option>
                <option value="Classic Noir Cynicism">Classic Noir Cynicism</option>
                <option value="Strict Scientific Precision">Strict Scientific Precision</option>
              </select>
            </div>

            <div className="flex justify-between items-center pt-2">
              <div>
                <div className="font-sans text-xs font-bold text-[#e4e2e1]">Audio Feedback & Micro-Click Sound Effects</div>
                <div className="font-sans text-[10px] text-[#d1c5b4]/60">Play typewriter clicks and ambient hums during investigation</div>
              </div>
              <button
                onClick={() => setSoundEffects(!soundEffects)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                  soundEffects ? 'bg-[#e9c176]' : 'bg-[#131313] border border-[#4e4639]/50'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-[#131313] absolute top-1 transition-transform ${
                    soundEffects ? 'right-1' : 'left-1 bg-[#d1c5b4]'
                  }`}
                ></span>
              </button>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-[#4e4639]/20">
              <div>
                <div className="font-sans text-xs font-bold text-[#e4e2e1]">Auto-Close Resolved Investigations</div>
                <div className="font-sans text-[10px] text-[#d1c5b4]/60">Automatically mark cases resolved when verdict is conclusive</div>
              </div>
              <button
                onClick={() => setAutoClose(!autoClose)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                  autoClose ? 'bg-[#e9c176]' : 'bg-[#131313] border border-[#4e4639]/50'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-[#131313] absolute top-1 transition-transform ${
                    autoClose ? 'right-1' : 'left-1 bg-[#d1c5b4]'
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </div>

        {/* API Credentials Info Box */}
        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-6 rounded space-y-3 font-sans">
          <h3 className="font-serif text-base font-bold text-[#e4e2e1] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#e9c176]">key</span>
            Server-Side Gemini API Infrastructure
          </h3>
          <p className="text-xs text-[#d1c5b4]/80 leading-relaxed">
            All AI Detective queries are executed securely through server-side endpoints using the <span className="font-mono text-[#e9c176]">@google/genai</span> SDK and Gemini 3.6 Flash model. API keys and credentials are safe and managed in AI Studio settings.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-mono text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>GEMINI_API_KEY: DETECTED & ACTIVE ON SERVER</span>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider px-8 py-3 rounded hover:bg-[#ffdea5] transition-all cursor-pointer shadow-lg active:scale-95"
          >
            Save Agency Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
