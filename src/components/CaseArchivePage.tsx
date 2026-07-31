import React, { useState } from 'react';
import { CaseItem, ActiveView } from '../types';

interface CaseArchivePageProps {
  cases: CaseItem[];
  onSelectCase: (caseItem: CaseItem) => void;
  onDeleteCase?: (caseId: string) => void;
  setActiveView: (view: ActiveView) => void;
}

export const CaseArchivePage: React.FC<CaseArchivePageProps> = ({
  cases,
  onSelectCase,
  onDeleteCase,
  setActiveView,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedThreat, setSelectedThreat] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [caseToDelete, setCaseToDelete] = useState<CaseItem | null>(null);

  const threats = ['All', 'CRITICAL THREAT', 'ELEVATED THREAT', 'LOW THREAT'];
  const statuses = ['All', 'UNRESOLVED', 'RESOLVED', 'SUSPENDED'];

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.mo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesThreat = selectedThreat === 'All' || c.threatLevel === selectedThreat;
    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    return matchesSearch && matchesThreat && matchesStatus;
  });

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-7xl mx-auto w-full min-h-[calc(100vh-65px)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#4e4639]/30 pb-6">
        <div>
          <div className="flex items-center gap-2 text-[#e9c176] mb-1">
            <span className="material-symbols-outlined text-lg">folder_open</span>
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase">
              AGENCY HISTORICAL LEDGER
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#e4e2e1] tracking-tight">
            Case Archives & Historical Files
          </h1>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#1f2020] p-4 rounded border border-[#4e4639]/30">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined text-[#e9c176] absolute left-3 text-lg">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search cases, MO, tags, numbers..."
            className="w-full bg-[#131313] border border-[#4e4639]/40 pl-10 pr-4 py-2 rounded text-xs text-[#e4e2e1] outline-none focus:border-[#e9c176]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase whitespace-nowrap">
            Threat Level:
          </span>
          <select
            value={selectedThreat}
            onChange={(e) => setSelectedThreat(e.target.value)}
            className="w-full bg-[#131313] border border-[#4e4639]/40 py-2 px-3 rounded text-xs text-[#e4e2e1] outline-none focus:border-[#e9c176]"
          >
            {threats.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase whitespace-nowrap">
            Status:
          </span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-[#131313] border border-[#4e4639]/40 py-2 px-3 rounded text-xs text-[#e4e2e1] outline-none focus:border-[#e9c176]"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Case Files Table / Grid */}
      <div className="space-y-4">
        {filteredCases.length === 0 ? (
          <div className="text-center p-12 bg-[#1f2020] border border-[#4e4639]/30 rounded text-[#d1c5b4]/50 font-serif">
            No matching case dossiers found in agency archives.
          </div>
        ) : (
          filteredCases.map((c) => {
            const isDeclined =
              c.category === 'Out of Jurisdiction' ||
              c.status === 'JURISDICTION DECLINED' ||
              c.reports?.some(
                (r) => r.status === 'JURISDICTION DECLINED' || r.category === 'Out of Jurisdiction'
              );

            return (
              <div
                key={c.id}
                onClick={() => {
                  onSelectCase(c);
                  setActiveView('chat');
                }}
                className="bg-[#1f2020] border border-[#4e4639]/30 hover:border-[#e9c176]/70 p-6 rounded transition-all hover:bg-[#252525] cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#e9c176] tracking-widest uppercase">
                      {c.caseNumber}
                    </span>
                    <span className="text-[9px] font-sans font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-[#4e4639]/40 bg-[#131313] text-[#d1c5b4]">
                      {c.category}
                    </span>
                    <span
                      className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                        isDeclined
                          ? 'bg-red-950/90 text-red-300 border border-red-800/60'
                          : c.threatLevel === 'CRITICAL THREAT'
                          ? 'bg-red-900/60 text-red-200 border border-red-500/30'
                          : 'bg-amber-900/60 text-amber-200 border border-amber-500/30'
                      }`}
                    >
                      {isDeclined ? 'Declined' : c.threatLevel}
                    </span>
                  </div>

                <h3 className="font-serif text-xl font-bold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors">
                  {c.title}
                </h3>

                <p className="font-sans text-xs text-[#d1c5b4]/80 leading-relaxed max-w-3xl">
                  {c.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-[#d1c5b4]/50 pt-1">
                  <span>Location: {c.location}</span>
                  <span>•</span>
                  <span>Modus Operandi: {c.mo}</span>
                  <span>•</span>
                  <span>Filed: {c.filedDate}</span>
                </div>
              </div>

              {/* Progress & Action */}
              <div className="flex md:flex-col items-end justify-between md:justify-center gap-3 border-t md:border-t-0 md:border-l border-[#4e4639]/20 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                <div className="text-right">
                  <div className="text-[9px] font-mono text-[#d1c5b4]/50 uppercase">Investigation Depth</div>
                  <div className="text-sm font-mono font-bold text-[#e9c176]">{c.depth}% Complete</div>
                </div>

                <div className="flex items-center gap-2">
                  {onDeleteCase && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCaseToDelete(c);
                      }}
                      title="Delete Case File"
                      className="p-2 rounded bg-red-950/60 text-red-400 hover:bg-red-900 hover:text-red-200 border border-red-800/50 hover:border-red-600 transition-colors flex items-center justify-center shrink-0"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  )}
                  <button className="bg-[#e9c176]/10 text-[#e9c176] group-hover:bg-[#e9c176] group-hover:text-[#131313] font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded transition-colors flex items-center gap-1">
                    <span>Open File</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
      </div>

      {/* Delete Confirmation Modal */}
      {caseToDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#191919] border border-red-800/60 rounded-lg max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-400 border-b border-red-900/40 pb-3">
              <span className="material-symbols-outlined text-2xl">warning</span>
              <div>
                <h3 className="font-mono text-sm font-bold tracking-wider uppercase text-red-200">
                  CONFIRM DOSSIER EXPUNGE
                </h3>
                <p className="text-[10px] font-mono text-red-400/80 uppercase">
                  CLASSIFIED ACTION
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs font-sans text-[#e4e2e1]">
              <p>
                Are you sure you want to permanently delete case file <strong className="font-mono text-[#e9c176]">{caseToDelete.caseNumber}</strong> ({caseToDelete.title})?
              </p>
              <p className="text-[#d1c5b4]/60 text-[11px]">
                This will purge the dossier from agency archives and remove it from all investigation workspace sidebars.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#4e4639]/30">
              <button
                onClick={() => setCaseToDelete(null)}
                className="px-4 py-2 rounded text-xs font-mono font-bold uppercase text-[#d1c5b4] hover:bg-[#252525] border border-[#4e4639]/50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (onDeleteCase && caseToDelete) {
                    onDeleteCase(caseToDelete.id);
                  }
                  setCaseToDelete(null);
                }}
                className="px-4 py-2 rounded text-xs font-mono font-bold uppercase bg-red-900 hover:bg-red-800 text-red-100 border border-red-600 transition-colors flex items-center gap-1.5 shadow-lg"
              >
                <span className="material-symbols-outlined text-sm">delete_forever</span>
                <span>Permanently Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
