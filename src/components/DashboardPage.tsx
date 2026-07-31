import React from 'react';
import { CaseItem, HighPriorityAlert, ActivityLog, ActiveView } from '../types';
import { SATELLITE_MAP_URL } from '../mockData';

interface DashboardPageProps {
  cases: CaseItem[];
  alerts: HighPriorityAlert[];
  logs: ActivityLog[];
  evidenceCount?: number;
  setActiveView: (view: ActiveView) => void;
  onSelectCase: (caseItem: CaseItem) => void;
  onNewCase: () => void;
  onDismissAlert?: (alertId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  cases,
  alerts,
  logs,
  evidenceCount = 0,
  setActiveView,
  onSelectCase,
  onNewCase,
  onDismissAlert,
}) => {
  const activeCases = cases.filter((c) => c.status === 'UNRESOLVED');
  const resolvedCases = cases.filter((c) => c.status === 'RESOLVED');
  const criticalThreatsCount = activeCases.filter((c) => c.threatLevel === 'CRITICAL THREAT').length;

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Banner & Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#4e4639]/30 pb-5">
        <div>
          <div className="flex items-center gap-2 text-[#e9c176] mb-1">
            <span className="material-symbols-outlined text-lg">search_insights</span>
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase">
              HAWTHORNE DIGITAL PRECINCT
            </span>
          </div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-[#e4e2e1] tracking-tight">
            Active Case Status & Surveillance
          </h1>
        </div>
      </div>

      {/* High-Priority Alerts Section */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          <div className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#e9c176] uppercase flex items-center gap-2">
            <span className="material-symbols-outlined text-sm animate-pulse text-[#e9c176]">campaign</span>
            <span>AGENCY ALERTS & SYSTEM NOTIFICATIONS ({alerts.length})</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alerts.map((alert) => {
              const type = alert.type;
              const titleUpper = alert.title.toUpperCase();
              const msgUpper = alert.message.toUpperCase();

              // Determine color & icon based on situation
              const isGreen =
                type === 'success' ||
                titleUpper.includes('RESOLVED') ||
                titleUpper.includes('CLOSED') ||
                msgUpper.includes('CLOSED') ||
                msgUpper.includes('RESOLVED');

              const isRed =
                type === 'error' ||
                titleUpper.includes('CRITICAL') ||
                titleUpper.includes('BREACH') ||
                titleUpper.includes('LEAK') ||
                titleUpper.includes('ERROR') ||
                msgUpper.includes('CRITICAL') ||
                msgUpper.includes('BREACH');

              let bgClass = "bg-[#2a1f0c]/70 border-amber-500/40 hover:border-amber-500/70";
              let textClass = "text-amber-300";
              let timeClass = "text-amber-400/70";
              let iconBgClass = "bg-amber-500/15 text-amber-400 border border-amber-500/30";
              let dismissClass = "text-amber-400/50 hover:text-amber-200";
              let iconName = "campaign";
              let badgeText = "SYSTEM NOTICE";

              if (isGreen) {
                bgClass = "bg-[#0a2318]/70 border-emerald-500/40 hover:border-emerald-500/70";
                textClass = "text-emerald-300";
                timeClass = "text-emerald-400/70";
                iconBgClass = "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";
                dismissClass = "text-emerald-400/50 hover:text-emerald-200";
                iconName = "check_circle";
                badgeText = "CASE RESOLVED";
              } else if (isRed) {
                bgClass = "bg-[#2d1214]/70 border-red-500/40 hover:border-red-500/70";
                textClass = "text-red-300";
                timeClass = "text-red-400/70";
                iconBgClass = "bg-red-500/15 text-red-400 border border-red-500/30";
                dismissClass = "text-red-400/50 hover:text-red-200";
                iconName = "report_problem";
                badgeText = "CRITICAL THREAT";
              } else if (titleUpper.includes('READY') || titleUpper.includes('INITIALIZED')) {
                iconName = "sensors";
                badgeText = "INITIALIZED";
              }

              return (
                <div
                  key={alert.id}
                  className={`${bgClass} border p-4 rounded flex items-start gap-3.5 relative group transition-all shadow-md`}
                >
                  <div className={`p-2 rounded ${iconBgClass} mt-0.5 shrink-0 flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-lg">
                      {iconName}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex justify-between items-center mb-1 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <h4 className={`font-sans text-xs font-bold ${textClass} tracking-wide uppercase truncate`}>
                          {alert.title}
                        </h4>
                        <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded font-bold uppercase ${iconBgClass}`}>
                          {badgeText}
                        </span>
                      </div>
                      <span className={`font-sans text-[10px] ${timeClass} font-mono shrink-0`}>
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[#e4e2e1]/85 leading-relaxed">
                      {alert.message}
                    </p>
                  </div>
                  {onDismissAlert && (
                    <button
                      onClick={() => onDismissAlert(alert.id)}
                      className={`absolute top-3 right-3 ${dismissClass} transition-colors p-1 cursor-pointer`}
                      title="Dismiss Alert"
                    >
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Metric Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-5 rounded relative overflow-hidden group hover:border-[#4e4639]/60 transition-colors">
          <div className="text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase mb-2">
            Active Investigations
          </div>
          <div className="font-serif text-3xl font-bold text-[#e9c176]">
            {activeCases.length.toString().padStart(2, '0')}
          </div>
          <div className="text-[10px] font-sans text-[#d1c5b4]/50 mt-1">
            {criticalThreatsCount.toString().padStart(2, '0')} Critical Priority
          </div>
          <div className="absolute top-4 right-4 text-[#e9c176]/20 group-hover:text-[#e9c176]/40 transition-colors">
            <span className="material-symbols-outlined text-3xl">folder_special</span>
          </div>
        </div>

        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-5 rounded relative overflow-hidden group hover:border-[#4e4639]/60 transition-colors">
          <div className="text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase mb-2">
            Evidence Vault Items
          </div>
          <div className="font-serif text-3xl font-bold text-[#e4e2e1]">
            {evidenceCount.toString().padStart(2, '0')}
          </div>
          <div className="text-[10px] font-sans text-green-400 mt-1">
            {evidenceCount > 0 ? `${evidenceCount} Cataloged Artifacts` : 'Awaiting Artifact Upload'}
          </div>
          <div className="absolute top-4 right-4 text-[#d1c5b4]/20 group-hover:text-[#d1c5b4]/40 transition-colors">
            <span className="material-symbols-outlined text-3xl">inventory_2</span>
          </div>
        </div>

        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-5 rounded relative overflow-hidden group hover:border-[#4e4639]/60 transition-colors">
          <div className="text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase mb-2">
            Resolved Cases
          </div>
          <div className="font-serif text-3xl font-bold text-[#e4e2e1]">
            {resolvedCases.length.toString().padStart(2, '0')}
          </div>
          <div className="text-[10px] font-sans text-[#d1c5b4]/50 mt-1">
            {cases.length > 0 ? `${Math.round((resolvedCases.length / cases.length) * 100)}% Clearance Rate` : 'No Resolved Cases Yet'}
          </div>
          <div className="absolute top-4 right-4 text-[#d1c5b4]/20 group-hover:text-[#d1c5b4]/40 transition-colors">
            <span className="material-symbols-outlined text-3xl">task_alt</span>
          </div>
        </div>

        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-5 rounded relative overflow-hidden group hover:border-[#4e4639]/60 transition-colors">
          <div className="text-[10px] font-bold tracking-widest text-[#d1c5b4]/60 uppercase mb-2">
            Clearance Level
          </div>
          <div className="font-serif text-3xl font-bold text-[#e9c176]">
            CLASS-A
          </div>
          <div className="text-[10px] font-sans text-[#d1c5b4]/50 mt-1">
            Lead Detective Authorized
          </div>
          <div className="absolute top-4 right-4 text-[#e9c176]/20 group-hover:text-[#e9c176]/40 transition-colors">
            <span className="material-symbols-outlined text-3xl">verified_user</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Cases (Left) & Surveillance Map/Logs (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Active Cases (2 Cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-4 flex flex-col">
          <div className="flex items-center justify-between h-7">
            <h3 className="font-serif text-lg font-bold text-[#e4e2e1]">
              Active Case Files ({activeCases.length})
            </h3>
            <button
              onClick={() => setActiveView('archive')}
              className="font-sans text-xs text-[#e9c176] uppercase tracking-wider flex items-center gap-1 cursor-pointer group"
            >
              <span className="group-hover:underline">View All Archives</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {activeCases.length === 0 ? (
            <div className="bg-[#1f2020] border border-[#4e4639]/30 rounded divide-y divide-[#4e4639]/20 shadow-lg overflow-hidden">
              {/* Top Empty State Hero */}
              <div className="py-7 px-6 text-center flex flex-col items-center justify-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176]">
                  <span className="material-symbols-outlined text-xl">search_off</span>
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h4 className="font-serif text-base font-bold text-[#e4e2e1]">
                    No Active Investigations Recorded
                  </h4>
                  <p className="font-sans text-xs text-[#d1c5b4]/70 leading-relaxed">
                    Your detective ledger is clear. Submit a statement or mystery to Detective Hawthorne to open your first official investigation file.
                  </p>
                </div>
                <button
                  onClick={onNewCase}
                  className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider px-5 py-2 rounded hover:bg-[#ffdea5] transition-all cursor-pointer shadow-md inline-flex items-center gap-2 mt-1"
                >
                  <span className="material-symbols-outlined text-sm">add_box</span>
                  <span>Open First Investigation</span>
                </button>
              </div>

              {/* Detective Hawthorne Memo */}
              <div className="p-4 bg-[#181919]/60 flex items-start gap-3">
                <div className="p-2 bg-[#e9c176]/10 rounded border border-[#e9c176]/20 text-[#e9c176] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-base">sticky_note_2</span>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 font-mono text-[9px] text-[#e9c176] tracking-wider uppercase font-bold">
                    <span>Detective Hawthorne's Field Note</span>
                    <span className="text-[#d1c5b4]/30">•</span>
                    <span className="text-[#d1c5b4]/50">CONFIDENTIAL</span>
                  </div>
                  <p className="font-serif text-xs text-[#d1c5b4]/85 italic leading-relaxed">
                    "Every crime leaves a digital footprint. Whether it's an encrypted breach or an unexplained anomaly, present the evidence to initiate analysis."
                  </p>
                </div>
              </div>

              {/* Quick Actions Grid */}
              <div className="p-4 bg-[#1f2020] space-y-2.5">
                <div className="text-[10px] font-sans font-bold tracking-widest text-[#d1c5b4]/60 uppercase">
                  Precinct Quick Actions
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={onNewCase}
                    className="p-3 bg-[#131313] border border-[#4e4639]/30 hover:border-[#e9c176]/50 rounded text-left transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="material-symbols-outlined text-base text-[#e9c176] group-hover:scale-110 transition-transform">chat</span>
                      <span className="material-symbols-outlined text-xs text-[#d1c5b4]/40 group-hover:text-[#e9c176]">arrow_forward</span>
                    </div>
                    <div>
                      <div className="font-sans text-[11px] font-bold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors">Start AI Inquiry</div>
                      <div className="font-sans text-[9px] text-[#d1c5b4]/50">Chat with Hawthorne</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveView('evidence')}
                    className="p-3 bg-[#131313] border border-[#4e4639]/30 hover:border-[#e9c176]/50 rounded text-left transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="material-symbols-outlined text-base text-[#e9c176] group-hover:scale-110 transition-transform">add_a_photo</span>
                      <span className="material-symbols-outlined text-xs text-[#d1c5b4]/40 group-hover:text-[#e9c176]">arrow_forward</span>
                    </div>
                    <div>
                      <div className="font-sans text-[11px] font-bold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors">Log Evidence</div>
                      <div className="font-sans text-[9px] text-[#d1c5b4]/50">Upload to Vault 7G</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveView('archive')}
                    className="p-3 bg-[#131313] border border-[#4e4639]/30 hover:border-[#e9c176]/50 rounded text-left transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="material-symbols-outlined text-base text-[#e9c176] group-hover:scale-110 transition-transform">inventory_2</span>
                      <span className="material-symbols-outlined text-xs text-[#d1c5b4]/40 group-hover:text-[#e9c176]">arrow_forward</span>
                    </div>
                    <div>
                      <div className="font-sans text-[11px] font-bold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors">Case Archives</div>
                      <div className="font-sans text-[9px] text-[#d1c5b4]/50">View Dossier History</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Recent Solved Cases */}
              {resolvedCases.length > 0 && (
                <div className="p-4 space-y-2.5 bg-[#1f2020]">
                  <div className="flex items-center justify-between text-[10px] font-sans font-bold tracking-widest text-[#d1c5b4]/60 uppercase">
                    <span>Recently Resolved Dossiers ({resolvedCases.length})</span>
                    <button
                      onClick={() => setActiveView('archive')}
                      className="text-[#e9c176] hover:underline font-mono text-[9px] uppercase tracking-wider cursor-pointer"
                    >
                      View Archive →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {resolvedCases.slice(0, 2).map((c) => {
                      const isDeclined =
                        c.category === 'Out of Jurisdiction' ||
                        c.status === 'JURISDICTION DECLINED' ||
                        c.reports?.some(
                          (r) => r.status === 'JURISDICTION DECLINED' || r.category === 'Out of Jurisdiction'
                        );

                      return (
                        <div
                          key={c.id}
                          onClick={() => onSelectCase(c)}
                          className="p-2.5 bg-[#131313] border border-[#4e4639]/30 hover:border-[#e9c176]/40 rounded flex items-center justify-between cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className={`material-symbols-outlined text-sm ${isDeclined ? 'text-red-400' : 'text-green-400'}`}>
                              {isDeclined ? 'cancel' : 'check_circle'}
                            </span>
                            <div className="min-w-0">
                              <div className="font-serif text-xs font-bold text-[#e4e2e1] truncate">{c.title}</div>
                              <div className="font-mono text-[9px] text-[#d1c5b4]/50">
                                {c.caseNumber} • {isDeclined ? 'Declined' : 'Closed'} {c.filedDate}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-[8px] font-mono px-1.5 py-0.5 rounded uppercase shrink-0 font-bold ${
                              isDeclined
                                ? 'bg-red-950/90 text-red-300 border border-red-800/60'
                                : 'border border-green-500/40 text-green-400 bg-green-500/10'
                            }`}
                          >
                            {isDeclined ? 'DECLINED' : 'RESOLVED'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCases.map((c) => {
                const isDeclined =
                  c.category === 'Out of Jurisdiction' ||
                  c.status === 'JURISDICTION DECLINED' ||
                  c.reports?.some(
                    (r) => r.status === 'JURISDICTION DECLINED' || r.category === 'Out of Jurisdiction'
                  );

                return (
                  <div
                    key={c.id}
                    onClick={() => onSelectCase(c)}
                    className="bg-[#1f2020] border border-[#4e4639]/30 hover:border-[#e9c176]/70 p-5 rounded relative cursor-pointer transition-all hover:bg-[#252525] group flex flex-col justify-between space-y-4"
                  >
                    {/* Header Info */}
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-[10px] font-bold text-[#e9c176] tracking-widest uppercase">
                          {c.caseNumber}
                        </span>
                        <span
                          className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                            isDeclined
                              ? 'bg-red-950/90 text-red-300 border border-red-800/60'
                              : c.threatLevel === 'CRITICAL THREAT'
                              ? 'border-[#ffb4ab]/40 bg-[#ffb4ab]/10 text-[#ffb4ab]'
                              : c.threatLevel === 'ELEVATED THREAT'
                              ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                              : 'border-green-500/40 bg-green-500/10 text-green-400'
                          }`}
                        >
                          {isDeclined ? 'Declined' : c.threatLevel}
                        </span>
                      </div>

                    <h4 className="font-serif text-base font-bold text-[#e4e2e1] group-hover:text-[#e9c176] transition-colors mb-1.5">
                      {c.title}
                    </h4>

                    <p className="font-sans text-xs text-[#d1c5b4]/75 line-clamp-2 leading-relaxed">
                      {c.summary}
                    </p>
                  </div>

                  {/* Progress Depth Meter */}
                  <div className="space-y-1.5 pt-2 border-t border-[#4e4639]/20">
                    <div className="flex justify-between text-[10px] font-sans uppercase text-[#d1c5b4]/60">
                      <span>Investigation Depth</span>
                      <span className="font-mono text-[#e9c176]">{c.depth}%</span>
                    </div>
                    <div className="w-full bg-[#131313] h-1.5 rounded-full overflow-hidden border border-[#4e4639]/30">
                      <div
                        className="bg-[#e9c176] h-full transition-all duration-500"
                        style={{ width: `${c.depth}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Footer Meta & Agents */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="text-[10px] font-mono text-[#d1c5b4]/50">
                      {c.filedDate}
                    </div>
                    <div className="flex items-center -space-x-2">
                      {c.assignedAgents.map((ag, i) => (
                        <img
                          key={i}
                          src={ag.avatar}
                          alt={ag.name}
                          title={ag.name}
                          className="w-5 h-5 rounded-full border border-[#1f2020] object-cover grayscale"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          )}
        </div>

        {/* Right Column: Local Surveillance Map & Activity Log */}
        <div className="space-y-4 flex flex-col h-full">
          {/* Section Header Aligned with Left Side */}
          <div className="flex items-center justify-between h-7">
            <h3 className="font-serif text-lg font-bold text-[#e4e2e1]">
              Precinct Intelligence
            </h3>
            <span className="font-mono text-[9px] text-green-400 animate-pulse uppercase">
              ONLINE
            </span>
          </div>

          {/* Local Surveillance Map Visualizer */}
          <div className="bg-[#1f2020] border border-[#4e4639]/30 p-4 rounded space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-serif text-xs font-bold text-[#e4e2e1] flex items-center gap-1.5 uppercase tracking-wider">
                <span className="material-symbols-outlined text-[#e9c176] text-base">my_location</span>
                <span>Metro Surveillance Grid</span>
              </div>
              <span className="font-mono text-[9px] text-[#e9c176]">SECTOR 7</span>
            </div>

            <div className="relative aspect-[16/9] w-full rounded overflow-hidden border border-[#4e4639]/40 group">
              <img
                src={SATELLITE_MAP_URL}
                alt="Metro Grid Satellite Map"
                className="w-full h-full object-cover grayscale opacity-70 group-hover:scale-105 transition-transform duration-700"
              />
              {/* Radar Grid Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(233,193,118,0.1)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

              {/* Animated Target Pins */}
              <div className="absolute top-1/3 left-1/4 flex items-center justify-center">
                <span className="w-4 h-4 rounded-full bg-[#e9c176]/30 animate-ping absolute"></span>
                <span className="w-2 h-2 rounded-full bg-[#e9c176]"></span>
              </div>
              <div className="absolute bottom-1/4 right-1/3 flex items-center justify-center">
                <span className="w-4 h-4 rounded-full bg-[#ffb4ab]/30 animate-ping absolute"></span>
                <span className="w-2 h-2 rounded-full bg-[#ffb4ab]"></span>
              </div>

              <div className="absolute bottom-2 left-2 bg-[#131313]/90 text-[9px] font-mono text-[#e9c176] px-2 py-0.5 rounded border border-[#4e4639]/40">
                GRID: 40.7128° N, 74.0060° W
              </div>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-[#1f2020] border border-[#4e4639]/30 p-4 rounded space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="font-serif text-xs font-bold text-[#e4e2e1] flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[#e9c176] text-base">history</span>
                  <span>Recent Agency Log</span>
                </div>
                <span className="font-mono text-[9px] text-[#d1c5b4]/50">LAST 4 EVENTS</span>
              </div>

              <div className="space-y-2.5">
                {logs.slice(0, 4).map((log) => (
                  <div key={log.id} className="flex gap-2.5 text-xs items-start border-b border-[#4e4639]/20 pb-2.5 last:border-none last:pb-0">
                    <span className="font-mono text-[9px] text-[#e9c176] pt-0.5 shrink-0">{log.timestamp}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-sans text-[11px] text-[#e4e2e1]/90 leading-snug">
                        {log.action}
                      </p>
                      {log.caseTitle && (
                        <p className="font-sans text-[9px] text-[#d1c5b4]/60 italic mt-0.5">
                          {log.caseTitle}
                        </p>
                      )}
                    </div>
                    {log.tag && (
                      <span
                        className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase shrink-0 ${
                          log.tagType === 'error'
                            ? 'border-red-500/40 text-red-400 bg-red-500/10'
                            : 'border-[#e9c176]/40 text-[#e9c176] bg-[#e9c176]/10'
                        }`}
                      >
                        {log.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
