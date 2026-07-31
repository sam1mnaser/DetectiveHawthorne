import React from 'react';
import { DOSSIER_PORTRAIT, HAWTHORNE_AVATAR } from '../mockData';

export const DossierPage: React.FC = () => {
  return (
    <div className="p-6 md:p-12 space-y-10 max-w-7xl mx-auto w-full min-h-[calc(100vh-65px)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#4e4639]/30 pb-6">
        <div>
          <div className="flex items-center gap-2 text-[#e9c176] mb-1">
            <span className="material-symbols-outlined text-lg">account_balance</span>
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase">
              CONFIDENTIAL PERSONNEL DOSSIER #882-J
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#e4e2e1] tracking-tight">
            Detective Elias J. Hawthorne
          </h1>
        </div>

        <div className="flex items-center gap-2 bg-[#e9c176]/10 text-[#e9c176] border border-[#e9c176]/30 px-3 py-1.5 rounded font-mono text-xs uppercase font-bold">
          <span className="material-symbols-outlined text-sm">verified</span>
          <span>CLASS-A LEAD SPECIALIST</span>
        </div>
      </div>

      {/* Main Dossier Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Master Personnel Dossier Card */}
        <div className="bg-[#1f2020] border border-[#4e4639]/30 p-6 rounded relative overflow-hidden space-y-6 shadow-xl flex flex-col justify-between">
          {/* Top Portrait Block */}
          <div className="space-y-4 text-center">
            <div className="relative aspect-[3/4] w-full rounded overflow-hidden border border-[#e9c176]/30 shadow-2xl group">
              <img
                src={DOSSIER_PORTRAIT}
                alt="Detective Elias Hawthorne"
                className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-4 left-4 text-left">
                <div className="font-mono text-[10px] text-[#e9c176] uppercase tracking-widest">
                  SPECIALIST ID: DH-882-J
                </div>
                <div className="font-serif text-lg font-bold text-[#e4e2e1]">
                  Elias J. Hawthorne
                </div>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 font-mono text-left">
              <div className="bg-[#131313] p-3 rounded border border-[#4e4639]/30">
                <div className="text-[9px] text-[#d1c5b4]/50 uppercase">Conviction Rate</div>
                <div className="text-xl font-bold text-[#e9c176]">98.4%</div>
              </div>
              <div className="bg-[#131313] p-3 rounded border border-[#4e4639]/30">
                <div className="text-[9px] text-[#d1c5b4]/50 uppercase">Closed Cases</div>
                <div className="text-xl font-bold text-[#e4e2e1]">412</div>
              </div>
            </div>
          </div>

          {/* Integrated Investigative Profile & Disposition */}
          <div className="pt-5 border-t border-[#4e4639]/40 space-y-3 font-sans">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xs font-bold text-[#e4e2e1] uppercase tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#e9c176]">psychology</span>
                <span>Investigative Profile & Disposition</span>
              </h3>
              <span className="font-mono text-[9px] text-[#e9c176]/60 uppercase">EVALUATED</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <div className="bg-[#131313] p-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors flex items-start gap-2.5">
                <span className="material-symbols-outlined text-sm text-[#e9c176] mt-0.5">query_stats</span>
                <span className="text-xs text-[#d1c5b4]/90 font-medium leading-tight">
                  Master of Forensic Logic & Deductive Reasoning
                </span>
              </div>

              <div className="bg-[#131313] p-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors flex items-start gap-2.5">
                <span className="material-symbols-outlined text-sm text-[#e9c176] mt-0.5">shield</span>
                <span className="text-xs text-[#d1c5b4]/90 font-medium leading-tight">
                  Unflappable Composure in High-Threat Scenarios
                </span>
              </div>

              <div className="bg-[#131313] p-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors flex items-start gap-2.5">
                <span className="material-symbols-outlined text-sm text-[#e9c176] mt-0.5">terminal</span>
                <span className="text-xs text-[#d1c5b4]/90 font-medium leading-tight">
                  Specialized in Cyber-Encryption & Sub-Bit Spoofing
                </span>
              </div>

              <div className="bg-[#131313] p-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors flex items-start gap-2.5">
                <span className="material-symbols-outlined text-sm text-[#e9c176] mt-0.5">balance</span>
                <span className="text-xs text-[#d1c5b4]/90 font-medium leading-tight">
                  Dry Wit & Uncompromising Analytical Discipline
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Milestones & Commendations (2 Cols wide) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Commendation Badges */}
          <div className="bg-[#1f2020] border border-[#4e4639]/30 p-6 rounded space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#e4e2e1]">
              Agency Commendations & Honors
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-[#131313] p-4 rounded border border-[#e9c176]/30 text-center space-y-2 group hover:border-[#e9c176]">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#e9c176]/10 flex items-center justify-center text-[#e9c176]">
                  <span className="material-symbols-outlined text-xl">military_tech</span>
                </div>
                <div className="font-serif text-xs font-bold text-[#e4e2e1]">Valor of Shield</div>
                <div className="font-sans text-[9px] text-[#d1c5b4]/60">1948 Solved Incident</div>
              </div>

              <div className="bg-[#131313] p-4 rounded border border-[#e9c176]/30 text-center space-y-2 group hover:border-[#e9c176]">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#e9c176]/10 flex items-center justify-center text-[#e9c176]">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </div>
                <div className="font-serif text-xs font-bold text-[#e4e2e1]">Falcon's Gaze</div>
                <div className="font-sans text-[9px] text-[#d1c5b4]/60">Sub-Bit Forensics</div>
              </div>

              <div className="bg-[#131313] p-4 rounded border border-[#e9c176]/30 text-center space-y-2 group hover:border-[#e9c176]">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#e9c176]/10 flex items-center justify-center text-[#e9c176]">
                  <span className="material-symbols-outlined text-xl">workspace_premium</span>
                </div>
                <div className="font-serif text-xs font-bold text-[#e4e2e1]">Iron Loyalty</div>
                <div className="font-sans text-[9px] text-[#d1c5b4]/60">25 Yrs Service</div>
              </div>

              <div className="bg-[#131313] p-4 rounded border border-[#e9c176]/30 text-center space-y-2 group hover:border-[#e9c176]">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#e9c176]/10 flex items-center justify-center text-[#e9c176]">
                  <span className="material-symbols-outlined text-xl">archive</span>
                </div>
                <div className="font-serif text-xs font-bold text-[#e4e2e1]">Archival Master</div>
                <div className="font-sans text-[9px] text-[#d1c5b4]/60">Vault 7G Curator</div>
              </div>
            </div>
          </div>

          {/* Career Timeline */}
          <div className="bg-[#1f2020] border border-[#4e4639]/30 p-6 rounded space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#e4e2e1]">
              Career Milestones & Major Cases
            </h3>

            <div className="space-y-6 relative border-l border-[#e9c176]/30 ml-4 pl-6">
              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#e9c176] ring-4 ring-[#1f2020]"></span>
                <div className="font-mono text-xs text-[#e9c176] font-bold">FEBRUARY 2026</div>
                <h4 className="font-serif text-base font-bold text-[#e4e2e1] mt-0.5">
                  The Cipher Ring Infiltration
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/80 mt-1 leading-relaxed">
                  Discovered an automated packet-spoofing ring attempting to manipulate maritime shipping manifests across global precinct nodes.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#4e4639] ring-4 ring-[#1f2020]"></span>
                <div className="font-mono text-xs text-[#d1c5b4]/60 font-bold">OCTOBER 2024</div>
                <h4 className="font-serif text-base font-bold text-[#e4e2e1] mt-0.5">
                  Appointed Lead Investigator on Project: Midnight Veil
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/80 mt-1 leading-relaxed">
                  Assigned to investigate high-level corporate espionage and quantum sub-bit key spoofing across international nodes.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#4e4639] ring-4 ring-[#1f2020]"></span>
                <div className="font-mono text-xs text-[#d1c5b4]/60 font-bold">JANUARY 2023</div>
                <h4 className="font-serif text-base font-bold text-[#e4e2e1] mt-0.5">
                  The St. Jude Clocktower Disappearance
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/80 mt-1 leading-relaxed">
                  Solved the sudden vanishing of master horologist Sterling Vance through acoustic vibration logs and thermal footprint reconstruction.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#4e4639] ring-4 ring-[#1f2020]"></span>
                <div className="font-mono text-xs text-[#d1c5b4]/60 font-bold">JUNE 2021</div>
                <h4 className="font-serif text-base font-bold text-[#e4e2e1] mt-0.5">
                  Resolution of the Blackwood Vault Heist
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/80 mt-1 leading-relaxed">
                  Recovered 14 missing artifacts using forensic handwriting analysis and molecular residue tracing.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#4e4639] ring-4 ring-[#1f2020]"></span>
                <div className="font-mono text-xs text-[#d1c5b4]/60 font-bold">AUGUST 2018</div>
                <h4 className="font-serif text-base font-bold text-[#e4e2e1] mt-0.5">
                  Exposing the Amber Ledger Syndicate
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/80 mt-1 leading-relaxed">
                  Uncovered a multi-decade double-entry bookkeeping conspiracy in the Maritime Guild using ink degradation spectroscopy.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#4e4639] ring-4 ring-[#1f2020]"></span>
                <div className="font-mono text-xs text-[#d1c5b4]/60 font-bold">MARCH 2015</div>
                <h4 className="font-serif text-base font-bold text-[#e4e2e1] mt-0.5">
                  Established Hawthorne Confidential Precinct
                </h4>
                <p className="font-sans text-xs text-[#d1c5b4]/80 mt-1 leading-relaxed">
                  Founded the specialized digital precinct combining classic detective methodology with server-side AI reasoning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
