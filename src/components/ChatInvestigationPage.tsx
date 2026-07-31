import React, { useState, useRef, useEffect } from 'react';
import { CaseReport, CaseItem } from '../types';
import { initialReports } from '../mockData';

interface ChatInvestigationPageProps {
  cases: CaseItem[];
  currentCase?: CaseItem | null;
  initialQuery?: string;
  onClearInitialQuery?: () => void;
  onSelectCase: (caseItem: CaseItem) => void;
  onNewCase: () => void;
  onAddReport: (caseId: string | null, report: CaseReport, promptText: string, userImage?: string) => void;
  onToggleCaseStatus: (caseId: string) => void;
}

export const ChatInvestigationPage: React.FC<ChatInvestigationPageProps> = ({
  cases,
  currentCase,
  initialQuery,
  onClearInitialQuery,
  onSelectCase,
  onNewCase,
  onAddReport,
  onToggleCaseStatus,
}) => {
  const [inputText, setInputText] = useState('');
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [investigationStep, setInvestigationStep] = useState('Investigating...');
  const [selectedImage, setSelectedImage] = useState<{ base64: string; mime: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [copiedReportId, setCopiedReportId] = useState<string | null>(null);
  const [userHasScrolledUp, setUserHasScrolledUp] = useState(false);
  const [inspectedExhibit, setInspectedExhibit] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const reports: CaseReport[] = currentCase?.reports || [];
  const activeCaseNumber = currentCase ? currentCase.caseNumber : 'NEW CASE';
  const latestReport = reports.length > 0 ? reports[reports.length - 1] : null;

  const microSteps = [
    'Investigating...',
    'Analyzing Evidence...',
    'Cross-checking Witnesses...',
    'Searching Archives...',
    'Building Timeline...',
    'Forming Deduction...',
  ];

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 120;
    setUserHasScrolledUp(!isAtBottom);
  };

  useEffect(() => {
    if (!userHasScrolledUp) {
      scrollToBottom();
    }
  }, [reports, isInvestigating, investigationStep]);

  // Handle prefilled query from Landing page or case selection
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      handleInvestigate(initialQuery);
      if (onClearInitialQuery) onClearInitialQuery();
    }
  }, [initialQuery]);

  // Micro-step animation cycling while investigating
  useEffect(() => {
    let interval: any;
    if (isInvestigating) {
      let idx = 0;
      interval = setInterval(() => {
        idx = (idx + 1) % microSteps.length;
        setInvestigationStep(microSteps[idx]);
      }, 1400);
    }
    return () => clearInterval(interval);
  }, [isInvestigating]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setSelectedImage({
        base64: result,
        mime: file.type || 'image/jpeg',
      });
    };
    reader.readAsDataURL(file);
  };

  const handleInvestigate = async (overridePrompt?: string) => {
    const textToSend = overridePrompt !== undefined ? overridePrompt : inputText;
    if (!textToSend.trim() && !selectedImage) return;

    setErrorMessage(null);
    setIsInvestigating(true);
    setInvestigationStep('Investigating...');

    const promptText = textToSend;
    const imagePayload = selectedImage;

    setInputText('');
    setSelectedImage(null);

    try {
      const response = await fetch('/api/investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          imageBase64: imagePayload?.base64,
          imageMime: imagePayload?.mime,
          caseNumber: activeCaseNumber,
          category: currentCase?.category || 'Forensics',
        }),
      });

      let data: any = null;
      try {
        data = await response.json();
      } catch (jsonErr) {
        console.warn('Response JSON parse error:', jsonErr);
      }

      const reportData = data?.report;

      if (!reportData) {
        throw new Error(data?.error || 'Case Interrupted. Precinct Alpha node received an invalid payload. Please resubmit your statement.');
      }

      const newReport: CaseReport = {
        id: 'rep-' + Date.now(),
        caseNumber: (reportData.caseNumber && reportData.caseNumber !== 'NEW CASE')
          ? reportData.caseNumber
          : (currentCase && currentCase.caseNumber !== 'NEW CASE')
          ? currentCase.caseNumber
          : `CASE #${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`,
        title: reportData.title || 'Investigation Report',
        category: reportData.category || 'Forensics',
        userStatement: promptText || 'Attached Evidence',
        userImage: imagePayload?.base64,
        evidence: reportData.evidence || 'Evidence submitted.',
        analysis: reportData.analysis || 'Analysis conducted.',
        deduction: reportData.deduction || 'Logical deduction derived.',
        verdict: reportData.verdict || 'Verdict established.',
        status: reportData.status || 'INVESTIGATION ONGOING',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      onAddReport(currentCase ? currentCase.id : null, newReport, promptText, imagePayload?.base64);

      if (newReport.status === 'CASE CLOSED') {
        setSuccessToast('Case Closed Successfully.');
        setTimeout(() => setSuccessToast(null), 4000);
      }
    } catch (err: any) {
      console.error('Investigation error:', err);
      let rawMsg = String(err?.message || err || '');
      let cleanMsg = 'Case Interrupted: Evidence processing encountered a network anomaly. Please resubmit your statement.';

      if (
        rawMsg &&
        !rawMsg.includes('Load failed') &&
        !rawMsg.includes('expected pattern') &&
        !rawMsg.includes('Failed to fetch') &&
        !rawMsg.includes('Unexpected token') &&
        !rawMsg.includes('JSON')
      ) {
        cleanMsg = rawMsg;
      }
      setErrorMessage(cleanMsg);
    } finally {
      setIsInvestigating(false);
    }
  };

  const handleCopyReport = (report: CaseReport) => {
    const text = `
--------------------------------------------------
OFFICIAL CASE FILE: ${report.caseNumber}
TITLE: ${report.title}
STATUS: ${report.status}
--------------------------------------------------
WITNESS STATEMENT:
"${report.userStatement}"

EVIDENCE:
${report.evidence}

ANALYSIS:
${report.analysis}

DEDUCTION:
${report.deduction}

VERDICT:
${report.verdict}
--------------------------------------------------
INVESTIGATOR: Detective Elias Hawthorne
`;
    navigator.clipboard.writeText(text.trim());
    setCopiedReportId(report.id);
    setTimeout(() => setCopiedReportId(null), 2500);
  };

  const handleDownloadReport = (report: CaseReport) => {
    const text = `
DETECTIVE HAWTHORNE AGENCY
CONFIDENTIAL DOSSIER & VERDICT REPORT

CASE NO: ${report.caseNumber}
DATE/TIME: ${report.timestamp}
CATEGORY: ${report.category}
STATUS: ${report.status}

1. SUBMITTED WITNESS STATEMENT:
${report.userStatement}

2. FORENSIC EVIDENCE RECORD:
${report.evidence}

3. STEP-BY-STEP FORENSIC ANALYSIS:
${report.analysis}

4. LOGICAL DEDUCTION:
${report.deduction}

5. FINAL VERDICT & ACTIONABLE RECOMMENDATION:
${report.verdict}

AUTHENTICATED BY: Detective Elias Hawthorne, Lead Specialist
`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.caseNumber.replace(/[^a-zA-Z0-9]/g, '_')}_Report.txt`;
    link.click();
  };

  const toggleCaseStatus = (reportId: string) => {
    if (currentCase) {
      onToggleCaseStatus(currentCase.id);
      const nextStatus = currentCase.status === 'RESOLVED' ? 'INVESTIGATION ONGOING' : 'CASE CLOSED';
      if (nextStatus === 'CASE CLOSED') {
        setSuccessToast('Case Closed Successfully.');
        setTimeout(() => setSuccessToast(null), 4000);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-65px)] overflow-hidden bg-[#131313] text-[#e4e2e1] relative">
      {/* Toast Notification for Success / Error */}
      {successToast && (
        <div className="absolute top-4 right-4 z-50 bg-green-950/90 text-green-200 border border-green-500/50 px-4 py-2.5 rounded shadow-2xl flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-lg">verified</span>
          <span className="font-sans text-xs font-bold uppercase tracking-wider">{successToast}</span>
        </div>
      )}

      {/* Left Sidebar: Dossier & Active Cases List (Fixed Desktop Navigation) */}
      <aside className="hidden lg:flex w-72 border-r border-[#4e4639]/30 bg-[#131313] flex-col p-4 gap-4 overflow-y-auto shrink-0 h-full">
        <div className="flex justify-between items-center mb-1 px-1">
          <div className="text-[10px] uppercase tracking-widest text-[#e9c176] font-mono flex items-center gap-1.5">
            <span>Active Dossiers</span>
            <span className="bg-[#e9c176]/20 text-[#e9c176] px-2 py-0.5 rounded text-[9px] font-bold">
              {cases.length}
            </span>
          </div>

          <button
            onClick={onNewCase}
            className="text-[10px] font-sans font-bold uppercase tracking-wider bg-[#e9c176] text-[#131313] px-2.5 py-1 rounded hover:bg-[#ffdea5] transition-colors flex items-center gap-1 cursor-pointer"
            title="Open New Case"
          >
            <span className="material-symbols-outlined text-xs">add</span>
            <span>New</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 flex-1 overflow-y-auto pr-1">
          {cases.length === 0 ? (
            <div className="p-4 bg-[#1f2020] border border-[#4e4639]/30 rounded text-center text-[11px] text-[#d1c5b4]/60 font-serif space-y-2">
              <p>No active case files.</p>
              <button
                onClick={onNewCase}
                className="text-[10px] text-[#e9c176] underline hover:text-[#ffdea5] font-sans font-bold cursor-pointer uppercase"
              >
                Initiate New Case
              </button>
            </div>
          ) : (
            cases.map((c) => {
              const isSelected = currentCase?.id === c.id;
              const isDeclined =
                c.category === 'Out of Jurisdiction' ||
                c.reports?.some(
                  (r) => r.status === 'JURISDICTION DECLINED' || r.category === 'Out of Jurisdiction'
                );

              return (
                <div
                  key={c.id}
                  onClick={() => onSelectCase(c)}
                  className={`p-3 rounded-sm transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1f2020] border-l-2 border-[#e9c176] shadow-md'
                      : 'bg-[#1f2020]/60 border border-transparent hover:border-[#e9c176]/30 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono mb-1 text-[#e9c176]">
                    <span>{c.caseNumber}</span>
                    <span
                      className={`text-[8px] px-1.5 py-0.5 rounded uppercase font-bold ${
                        isDeclined
                          ? 'bg-red-950/90 text-red-300 border border-red-800/60'
                          : c.status === 'RESOLVED'
                          ? 'bg-green-900/40 text-green-300'
                          : 'bg-amber-900/40 text-amber-300'
                      }`}
                    >
                      {isDeclined ? 'Declined' : c.status}
                    </span>
                  </div>
                  <div className="text-xs font-serif font-bold text-[#e4e2e1] line-clamp-1">
                    {c.title}
                  </div>
                  <div className="text-[10px] text-[#d1c5b4]/50 mt-1 flex items-center justify-between">
                    <span>{c.category}</span>
                    <span>{c.depth}% Depth</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-auto p-3.5 border border-[#4e4639]/40 rounded bg-[#1f2020] text-center shrink-0">
          <div className="text-[10px] uppercase tracking-widest text-[#e9c176] font-bold mb-1">
            Partner Brief
          </div>
          <div className="text-[10px] text-[#d1c5b4]/70 leading-relaxed font-sans">
            Submit witness statements, raw code snippets, or evidence photos directly to Hawthorne.
          </div>
        </div>
      </aside>

      {/* Central Workspace: Independent Scrollable Stream */}
      <section className="flex-1 bg-[#131313] flex flex-col h-full relative overflow-hidden min-w-0">
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#e9c176_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        {/* Scrollable Stream Container */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 relative z-10 scroll-smooth"
        >
          {reports.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-[#d1c5b4]/60 min-h-[400px]">
              <div className="w-16 h-16 rounded-full bg-[#e9c176]/10 border border-[#e9c176]/30 flex items-center justify-center text-[#e9c176] mb-4">
                <span className="material-symbols-outlined text-3xl">search_off</span>
              </div>
              <p className="font-serif text-xl text-[#e4e2e1] mb-2 font-bold">No Active Investigations Recorded</p>
              <p className="font-sans text-xs text-[#d1c5b4]/60 max-w-sm leading-relaxed mb-6">
                Enter a witness statement, technical error, or mystery below to open a live case stream with Detective Hawthorne.
              </p>
              <button
                onClick={onNewCase}
                className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded hover:bg-[#ffdea5] transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">add_box</span>
                <span>Initiate First Inquiry</span>
              </button>
            </div>
          ) : (
            reports.map((rep) => (
              <div key={rep.id} className="w-full max-w-3xl mx-auto space-y-6">
                {/* User Message: Witness Statement */}
                <div className="flex flex-col items-start">
                  <div className="text-[10px] uppercase tracking-widest text-[#d1c5b4]/50 mb-1.5 ml-2 font-mono flex items-center gap-2">
                    <span className="material-symbols-outlined text-xs text-[#e9c176]">record_voice_over</span>
                    <span>Witness Statement • {rep.timestamp}</span>
                  </div>
                  <div className="bg-[#1f2020] border border-[#4e4639]/40 p-5 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl shadow-xl max-w-2xl">
                    <p className="text-sm font-sans italic leading-relaxed text-[#e4e2e1]">
                      "{rep.userStatement}"
                    </p>
                    {rep.userImage && (
                      <div className="mt-3 rounded overflow-hidden border border-[#e9c176]/30 max-w-xs cursor-pointer group relative" onClick={() => setInspectedExhibit(rep.userImage!)}>
                        <img src={rep.userImage} alt="Attached Evidence" className="w-full h-auto object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-xs font-mono text-[#e9c176] font-bold gap-1">
                          <span className="material-symbols-outlined text-sm">zoom_in</span> Inspect Exhibit
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* AI Response: Official Cream Paper Case File */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#e9c176] font-bold font-mono">
                      Detective Hawthorne
                    </span>
                    <div className="h-[1px] flex-1 bg-[#4e4639]/40"></div>
                    <span className="text-[10px] font-mono text-[#d1c5b4]/50">
                      REF: {rep.caseNumber}
                    </span>
                  </div>

                  {/* AI Response: Case Report OR Jurisdiction Notice */}
                  {rep.status === 'JURISDICTION DECLINED' || rep.category === 'Out of Jurisdiction' ? (
                    /* Jurisdiction Declined Card (Non-Technical Query Refusal) */
                    <div className="bg-[#1f2020] text-[#e4e2e1] p-6 md:p-8 rounded border border-[#4e4639]/50 shadow-2xl relative overflow-hidden space-y-5">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900/20 via-red-600/80 to-red-900/20"></div>

                      {/* Card Header */}
                      <div className="flex flex-wrap justify-between items-start gap-3 border-b border-[#4e4639]/40 pb-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded bg-red-950/60 border border-red-800/50 text-red-400 mt-0.5 shadow-inner flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-xl">balance</span>
                          </div>
                          <div>
                            <h3 className="font-serif text-base md:text-lg font-bold text-[#e4e2e1] tracking-tight">
                              Jurisdiction Notice: Non-Technical Inquiry
                            </h3>
                            <span className="text-[10px] font-mono text-[#d1c5b4]/60 uppercase tracking-widest block mt-0.5">
                              REF: {rep.caseNumber} • HAWTHORNE AGENCY DIRECTIVE
                            </span>
                          </div>
                        </div>

                        <span className="bg-red-950/70 text-red-300 border border-red-800/60 font-mono text-[9px] font-bold px-3 py-1 rounded uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                          <span className="material-symbols-outlined text-xs">gavel</span>
                          JURISDICTION DECLINED
                        </span>
                      </div>

                      {/* Declined Body */}
                      <div className="space-y-4 text-xs font-sans">
                        {/* Jurisdictional Ruling / Reason */}
                        <div className="bg-[#131313] border-l-2 border-red-600 p-4 rounded-r space-y-2 shadow-inner">
                          <h4 className="font-mono text-[10px] uppercase font-bold text-red-400 tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-sm">block</span>
                            Agency Jurisdictional Ruling
                          </h4>
                          <p className="text-[#d1c5b4] leading-relaxed text-xs">
                            {rep.analysis ||
                              'A preliminary forensic review indicates this inquiry concerns non-technical subject matter. Detective Hawthorne and the Hawthorne Agency specialize strictly in software engineering, cybersecurity, mathematical logic, computer science, and technical problem investigation.'}
                          </p>
                        </div>

                        {/* Agency Authorized Scope */}
                        <div className="bg-[#131313] p-4 border border-[#4e4639]/40 rounded space-y-3">
                          <h4 className="font-mono text-[10px] uppercase font-bold text-[#e9c176] tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-sm">verified</span>
                            Hawthorne Agency Technical Jurisdiction
                          </h4>
                          <p className="text-[11px] text-[#d1c5b4]/80 leading-relaxed">
                            Detective Hawthorne handles exclusively technical, computational, and digital forensic mysteries:
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] pt-1">
                            <div className="flex items-center gap-2.5 bg-[#1f2020] px-3.5 py-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors">
                              <span className="material-symbols-outlined text-sm text-[#e9c176]">bug_report</span>
                              <span className="text-[#e4e2e1] font-medium">Software Debugging & Code Audits</span>
                            </div>
                            <div className="flex items-center gap-2.5 bg-[#1f2020] px-3.5 py-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors">
                              <span className="material-symbols-outlined text-sm text-[#e9c176]">security</span>
                              <span className="text-[#e4e2e1] font-medium">Cybersecurity & Vulnerabilities</span>
                            </div>
                            <div className="flex items-center gap-2.5 bg-[#1f2020] px-3.5 py-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors">
                              <span className="material-symbols-outlined text-sm text-[#e9c176]">lock</span>
                              <span className="text-[#e4e2e1] font-medium">Cryptography & Cipher Decryption</span>
                            </div>
                            <div className="flex items-center gap-2.5 bg-[#1f2020] px-3.5 py-2.5 rounded border border-[#4e4639]/30 hover:border-[#e9c176]/40 transition-colors">
                              <span className="material-symbols-outlined text-sm text-[#e9c176]">calculate</span>
                              <span className="text-[#e4e2e1] font-medium">Algorithms, Math & Logic Deductions</span>
                            </div>
                          </div>
                        </div>

                        {/* Re-submission Prompt Suggestions */}
                        <div className="pt-1 space-y-2">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#e9c176] font-bold flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-xs">terminal</span>
                            Submit a Valid Technical Mystery or Inquiry:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {[
                              'Debug a React memory leak or state issue',
                              'Audit a SQL injection vulnerability in Express',
                            ].map((samplePrompt) => (
                              <button
                                key={samplePrompt}
                                onClick={() => setInputText(samplePrompt)}
                                className="bg-[#131313] hover:bg-[#28231f] text-[#e9c176] border border-[#e9c176]/30 hover:border-[#e9c176]/60 text-[10px] font-sans px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                              >
                                <span className="material-symbols-outlined text-xs">edit_note</span>
                                <span>{samplePrompt}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* The Cream Paper Case File Card */
                    <div className="paper-texture text-[#1A1A1A] p-6 md:p-8 rounded-sm relative shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-[#e9c176]/40">
                      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#e9c176]"></div>

                      {/* Report Top Row */}
                      <div className="flex justify-between items-start mb-6 border-b border-[#1A1A1A]/15 pb-3">
                        <div>
                          <div className="uppercase text-[11px] font-mono font-bold text-[#1A1A1A]">
                            Case File: {rep.caseNumber}
                          </div>
                          <div className="text-[10px] font-sans text-[#1A1A1A]/60 uppercase tracking-wider">
                            Category: {rep.category}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="confidential-stamp text-[9px] font-bold px-2 py-0.5 font-mono uppercase">
                            CONFIDENTIAL
                          </div>
                          <button
                            onClick={() => toggleCaseStatus(rep.id)}
                            className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase transition-colors cursor-pointer ${
                              rep.status === 'CASE CLOSED'
                                ? 'bg-green-800 text-green-100 border-green-700'
                                : 'bg-amber-800 text-amber-100 border-amber-700'
                            }`}
                            title="Toggle Case Resolution Status"
                          >
                            {rep.status}
                          </button>
                        </div>
                      </div>

                      {/* Report Content Sections */}
                      <div className="space-y-4">
                        {/* Title */}
                        <h3 className="font-serif text-lg font-bold text-[#1A1A1A] tracking-tight">
                          {rep.title}
                        </h3>

                        {/* Evidence Section */}
                        <section>
                          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/90 mb-1 flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-sm text-[#e9c176]">find_in_page</span>
                            Evidence Record
                          </h4>
                          <p className="text-xs font-sans leading-relaxed text-[#1A1A1A]/80 bg-[#1A1A1A]/5 p-2.5 rounded border-l-2 border-[#e9c176]">
                            {rep.evidence}
                          </p>
                        </section>

                        {/* Analysis Section */}
                        <section>
                          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/90 mb-1 flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-sm text-[#e9c176]">analytics</span>
                            Forensic Analysis
                          </h4>
                          <div className="text-xs font-sans leading-relaxed text-[#1A1A1A]/85 whitespace-pre-wrap">
                            {rep.analysis}
                          </div>
                        </section>

                        {/* Deduction Section */}
                        <section className="bg-[#1A1A1A]/5 p-3.5 border-l-2 border-[#1A1A1A] rounded-r">
                          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1 flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-sm text-[#e9c176]">psychology</span>
                            Logical Deduction
                          </h4>
                          <p className="text-xs font-serif font-medium italic text-[#1A1A1A]/90 leading-relaxed">
                            "{rep.deduction}"
                          </p>
                        </section>

                        {/* Verdict Section */}
                        <div className="pt-4 border-t border-[#1A1A1A]/15 mt-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-3">
                          <div className="flex-1">
                            <div className="text-[9px] font-mono uppercase tracking-widest text-[#1A1A1A]/50">
                              Final Verdict
                            </div>
                            <div className="text-sm font-serif font-bold italic text-[#1A1A1A] underline decoration-[#e9c176] underline-offset-4">
                              {rep.verdict}
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopyReport(rep)}
                              className="bg-[#1A1A1A]/10 hover:bg-[#1A1A1A]/20 text-[#1A1A1A] font-sans text-[10px] font-bold px-3 py-1.5 rounded transition-all flex items-center gap-1 cursor-pointer"
                              title="Copy Case Report"
                            >
                              <span className="material-symbols-outlined text-xs">content_copy</span>
                              <span>{copiedReportId === rep.id ? 'Copied!' : 'Copy'}</span>
                            </button>
                            <button
                              onClick={() => handleDownloadReport(rep)}
                              className="bg-[#e9c176] hover:bg-[#ffdea5] text-[#131313] font-sans text-[10px] font-bold px-3 py-1.5 rounded transition-all flex items-center gap-1 cursor-pointer"
                              title="Export Report to Text File"
                            >
                              <span className="material-symbols-outlined text-xs">download</span>
                              <span>Export Dossier</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}

          {/* Thinking Indicator directly in message stream above input */}
          {isInvestigating && (
            <div className="w-full max-w-3xl mx-auto bg-[#1f2020]/95 border border-[#e9c176]/40 p-4 rounded-xl shadow-2xl backdrop-blur-sm flex items-center gap-3 animate-pulse">
              <div className="flex gap-1.5 items-center">
                <div className="w-2.5 h-2.5 bg-[#e9c176] rounded-full animate-bounce"></div>
                <div className="w-2.5 h-2.5 bg-[#e9c176] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2.5 h-2.5 bg-[#e9c176] rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-mono tracking-widest text-[#e9c176] uppercase font-bold">
                  {investigationStep}
                </span>
                <span className="text-[9px] font-sans text-[#d1c5b4]/70">
                  Detective Hawthorne cross-referencing archives & building deduction...
                </span>
              </div>
            </div>
          )}

          {/* Error Message Display */}
          {errorMessage && (
            <div className="w-full max-w-3xl mx-auto bg-red-950/80 border border-red-500/50 p-4 rounded text-red-200 text-xs font-sans flex items-center gap-3 shadow-lg">
              <span className="material-symbols-outlined text-red-400">warning</span>
              <span className="flex-1 font-medium">{errorMessage}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Fixed at Bottom of Workspace */}
        <div className="shrink-0 p-4 md:px-8 bg-[#131313] border-t border-[#4e4639]/30 z-30">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col bg-[#1f2020] border border-[#4e4639]/40 rounded-2xl shadow-2xl focus-within:border-[#e9c176] transition-all p-2">
              {/* Image Attachment Bar */}
              {selectedImage && (
                <div className="flex items-center justify-between bg-[#131313] px-3 py-1.5 rounded-lg mb-2 border border-[#e9c176]/30">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#e9c176] text-sm">image</span>
                    <span className="text-xs font-mono text-[#e4e2e1]/80">Evidence Photo Attached</span>
                  </div>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="text-[#d1c5b4]/60 hover:text-red-400 text-xs"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                {/* File Upload Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-[#e9c176] rounded-full"
                  title="Attach Photo Evidence"
                >
                  <span className="material-symbols-outlined text-xl">attach_file</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {/* Text Input */}
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleInvestigate();
                    }
                  }}
                  placeholder="Submit witness statement or evidence inquiry..."
                  disabled={isInvestigating}
                  className="flex-1 bg-transparent border-none outline-none px-2 text-sm text-[#e4e2e1] placeholder-[#d1c5b4]/40 font-sans"
                />

                {/* Submit Button */}
                <button
                  type="button"
                  onClick={() => handleInvestigate()}
                  disabled={isInvestigating || (!inputText.trim() && !selectedImage)}
                  className="bg-[#e9c176] text-[#131313] px-5 py-2 rounded-xl text-xs uppercase font-bold tracking-wider hover:bg-[#ffdea5] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-md flex items-center gap-1.5"
                >
                  <span>Investigate</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Exhibit Inspection */}
      {inspectedExhibit && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6 cursor-pointer"
          onClick={() => setInspectedExhibit(null)}
        >
          <div className="relative max-w-2xl w-full bg-[#1f2020] border border-[#e9c176] p-4 rounded shadow-2xl space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b border-[#4e4639]/40 pb-2">
              <span className="font-mono text-xs text-[#e9c176] uppercase tracking-wider font-bold">
                EXHIBIT INSPECTION LOCKER
              </span>
              <button
                onClick={() => setInspectedExhibit(null)}
                className="text-[#d1c5b4]/60 hover:text-white cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden rounded border border-white/10">
              <img src={inspectedExhibit} alt="Exhibit Full Scale" className="w-full h-auto object-contain max-h-[65vh] mx-auto" />
            </div>
            <div className="text-right">
              <button
                onClick={() => setInspectedExhibit(null)}
                className="bg-[#e9c176] text-[#131313] font-sans text-xs font-bold px-4 py-1.5 rounded uppercase cursor-pointer hover:bg-[#ffdea5]"
              >
                Close Specimen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
