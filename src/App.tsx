import React, { useState, useEffect } from 'react';
import { ActiveView, CaseItem, CaseReport, EvidenceItem, ActivityLog, HighPriorityAlert } from './types';
import { HAWTHORNE_AVATAR } from './mockData';
import {
  loadCases,
  saveCases,
  loadEvidence,
  saveEvidence,
  loadLogs,
  saveLogs,
  loadAlerts,
  saveAlerts,
} from './storage';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { DashboardPage } from './components/DashboardPage';
import { ChatInvestigationPage } from './components/ChatInvestigationPage';
import { EvidenceVaultPage } from './components/EvidenceVaultPage';
import { CaseArchivePage } from './components/CaseArchivePage';
import { DossierPage } from './components/DossierPage';
import { SettingsPage } from './components/SettingsPage';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [cases, setCases] = useState<CaseItem[]>(() => loadCases());
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(() => loadEvidence());
  const [alerts, setAlerts] = useState<HighPriorityAlert[]>(() => loadAlerts());
  const [logs, setLogs] = useState<ActivityLog[]>(() => loadLogs());
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(() => {
    const loaded = loadCases();
    return loaded.length > 0 ? loaded[0].id : null;
  });
  const [initialQuery, setInitialQuery] = useState<string>('');

  // Sync state to local storage
  useEffect(() => {
    saveCases(cases);
  }, [cases]);

  useEffect(() => {
    saveEvidence(evidenceList);
  }, [evidenceList]);

  useEffect(() => {
    saveLogs(logs);
  }, [logs]);

  useEffect(() => {
    saveAlerts(alerts);
  }, [alerts]);

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || null;

  const handleSelectCase = (caseItem: CaseItem) => {
    setSelectedCaseId(caseItem.id);
    setActiveView('chat');
  };

  const handleStartInquiry = (query: string) => {
    setInitialQuery(query);
    setActiveView('chat');
  };

  const handleNewCase = () => {
    setSelectedCaseId(null);
    setInitialQuery('');
    setActiveView('chat');
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const handleAddEvidence = (item: EvidenceItem) => {
    setEvidenceList((prev) => [item, ...prev]);

    // Log Activity
    const newLog: ActivityLog = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action: `Log New Evidence: ${item.itemNumber} (${item.title}) cataloged in Vault 7G.`,
      tag: item.category.toUpperCase(),
      tagType: 'primary',
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  const handleDeleteEvidence = (evidenceId: string) => {
    const itemToDelete = evidenceList.find((e) => e.id === evidenceId);
    setEvidenceList((prev) => prev.filter((e) => e.id !== evidenceId));

    if (itemToDelete) {
      const newLog: ActivityLog = {
        id: 'log-' + Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: `Expunged Evidence: ${itemToDelete.itemNumber} (${itemToDelete.title}) removed from Vault 7G.`,
        tag: 'EXPUNGED',
        tagType: 'error',
      };
      setLogs((prev) => [newLog, ...prev]);
    }
  };

  const handleDeleteCase = (caseId: string) => {
    const caseToDelete = cases.find((c) => c.id === caseId);
    setCases((prev) => prev.filter((c) => c.id !== caseId));

    if (selectedCaseId === caseId) {
      setSelectedCaseId(null);
    }

    if (caseToDelete) {
      const newLog: ActivityLog = {
        id: 'log-' + Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: `Expunged Case Dossier: ${caseToDelete.caseNumber} (${caseToDelete.title}) permanently deleted.`,
        tag: 'EXPUNGED',
        tagType: 'error',
      };
      setLogs((prev) => [newLog, ...prev]);
    }
  };

  const handleToggleCaseStatus = (caseId: string) => {
    setCases((prevCases) =>
      prevCases.map((c) => {
        if (c.id === caseId) {
          const nextStatus = c.status === 'RESOLVED' ? 'UNRESOLVED' : 'RESOLVED';
          const nextDepth = nextStatus === 'RESOLVED' ? 100 : c.depth;
          const updatedReports = (c.reports || []).map((r) => ({
            ...r,
            status: nextStatus === 'RESOLVED' ? 'CASE CLOSED' : 'INVESTIGATION ONGOING',
          }));

          // Log Activity & Alert
          const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const newLog: ActivityLog = {
            id: 'log-' + Date.now(),
            timestamp: nowStr,
            action: `Case ${c.caseNumber} status updated to ${nextStatus}.`,
            caseTitle: c.title,
            tag: c.caseNumber,
            tagType: nextStatus === 'RESOLVED' ? 'neutral' : 'primary',
          };
          setLogs((l) => [newLog, ...l]);

          if (nextStatus === 'RESOLVED') {
            const newAlert: HighPriorityAlert = {
              id: 'alt-' + Date.now(),
              title: 'CASE FILE RESOLVED',
              message: `${c.caseNumber} (${c.title}) has been formally closed and archived.`,
              timestamp: nowStr,
              type: 'success',
            };
            setAlerts((a) => [newAlert, ...a]);
          }

          return {
            ...c,
            status: nextStatus,
            depth: nextDepth,
            reports: updatedReports,
          };
        }
        return c;
      })
    );
  };

  const handleAddReport = (
    caseId: string | null,
    report: CaseReport,
    promptText: string,
    userImage?: string
  ) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let targetCaseId = caseId;

    if (!targetCaseId || !cases.some((c) => c.id === targetCaseId)) {
      // Create a brand new case file from user interaction!
      const rawCaseNum = report.caseNumber;
      const newCaseNumber = (rawCaseNum && rawCaseNum !== 'NEW CASE')
        ? rawCaseNum
        : `CASE #${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`;
      const isCritical =
        promptText.toLowerCase().includes('leak') ||
        promptText.toLowerCase().includes('breach') ||
        promptText.toLowerCase().includes('urgent') ||
        promptText.toLowerCase().includes('error');

      const isClosedOrDeclined =
        report.status === 'CASE CLOSED' ||
        report.status === 'JURISDICTION DECLINED' ||
        report.category === 'Out of Jurisdiction';

      const newCase: CaseItem = {
        id: 'case-' + Date.now(),
        caseNumber: newCaseNumber,
        title: report.title || 'Inquiry Investigation',
        summary: promptText || report.evidence,
        threatLevel: isClosedOrDeclined ? 'LOW THREAT' : isCritical ? 'CRITICAL THREAT' : 'ELEVATED THREAT',
        depth: isClosedOrDeclined ? 100 : 75,
        status: isClosedOrDeclined ? 'RESOLVED' : 'UNRESOLVED',
        filedDate: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }).toUpperCase(),
        category: report.category || 'Forensics',
        location: 'Precinct Node Alpha',
        mo: 'Witness Statement Analysis',
        fieldNotes: [report.deduction, report.verdict],
        assignedAgents: [{ name: 'Detective Hawthorne', avatar: HAWTHORNE_AVATAR }],
        reports: [report],
      };

      setCases((prev) => [newCase, ...prev]);
      setSelectedCaseId(newCase.id);
      targetCaseId = newCase.id;

      // Agency Alert
      const alert: HighPriorityAlert = {
        id: 'alt-' + Date.now(),
        title: 'NEW INVESTIGATION RECORDED',
        message: `${newCaseNumber} (${newCase.title}) opened automatically from witness statement.`,
        timestamp: nowStr,
        type: isCritical ? 'error' : 'warning',
      };
      setAlerts((prev) => [alert, ...prev]);

      // Activity Log
      const log: ActivityLog = {
        id: 'log-' + Date.now(),
        timestamp: nowStr,
        action: `Initiated ${newCaseNumber}: "${newCase.title}"`,
        caseTitle: newCase.title,
        tag: newCaseNumber,
        tagType: 'primary',
      };
      setLogs((prev) => [log, ...prev]);
    } else {
      // Append report to existing case
      setCases((prevCases) =>
        prevCases.map((c) => {
          if (c.id === targetCaseId) {
            const updatedReports = [...(c.reports || []), report];
            const isClosed =
              report.status === 'CASE CLOSED' ||
              report.status === 'JURISDICTION DECLINED' ||
              report.category === 'Out of Jurisdiction';
            const newStatus = isClosed ? 'RESOLVED' : c.status;
            const newDepth = isClosed ? 100 : Math.min(100, (c.depth || 50) + 20);

            return {
              ...c,
              title: report.title || c.title,
              summary: report.verdict || c.summary,
              status: newStatus,
              depth: isClosed ? 100 : newDepth,
              reports: updatedReports,
              fieldNotes: [...c.fieldNotes, report.deduction],
            };
          }
          return c;
        })
      );

      // Activity Log
      const log: ActivityLog = {
        id: 'log-' + Date.now(),
        timestamp: nowStr,
        action: `Hawthorne Analysis added to ${report.caseNumber}`,
        caseTitle: report.title,
        tag: report.caseNumber,
        tagType: 'primary',
      };
      setLogs((prev) => [log, ...prev]);
    }

    // If user attached an image, automatically log evidence item in vault!
    if (userImage) {
      const evItem: EvidenceItem = {
        id: 'ev-' + Date.now(),
        itemNumber: `Item #EV-${Math.floor(100 + Math.random() * 900)}`,
        title: `${report.title} Photo Evidence`,
        category: report.category === 'Ballistics' ? 'Ballistics' : report.category === 'Surveillance' ? 'Surveillance' : 'Forensics',
        priority: 'Hot',
        description: `Attached photo evidence from witness statement for ${report.caseNumber}`,
        imageUrl: userImage,
        timestamp: nowStr,
        rotation: Math.floor(Math.random() * 5) - 2,
        caseId: targetCaseId || undefined,
      };
      setEvidenceList((prev) => [evItem, ...prev]);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#131313] text-[#e4e2e1] font-sans antialiased relative">
      {/* Noise Overlay Filter */}
      <div className="noise-overlay"></div>

      {/* Shared Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        onNewCase={handleNewCase}
        unreadAlertsCount={alerts.length}
      />

      {/* Main View Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* View Switcher */}
        <main className="flex-1 flex flex-col relative">
          {activeView === 'landing' && (
            <LandingPage
              setActiveView={setActiveView}
              onStartInquiry={handleStartInquiry}
            />
          )}

          {activeView === 'dashboard' && (
            <DashboardPage
              cases={cases}
              alerts={alerts}
              logs={logs}
              evidenceCount={evidenceList.length}
              setActiveView={setActiveView}
              onSelectCase={handleSelectCase}
              onNewCase={handleNewCase}
              onDismissAlert={handleDismissAlert}
            />
          )}

          {activeView === 'chat' && (
            <ChatInvestigationPage
              cases={cases}
              currentCase={selectedCase}
              initialQuery={initialQuery}
              onClearInitialQuery={() => setInitialQuery('')}
              onSelectCase={handleSelectCase}
              onNewCase={handleNewCase}
              onAddReport={handleAddReport}
              onToggleCaseStatus={handleToggleCaseStatus}
            />
          )}

          {activeView === 'evidence' && (
            <EvidenceVaultPage
              evidenceList={evidenceList}
              onAddEvidence={handleAddEvidence}
              onDeleteEvidence={handleDeleteEvidence}
            />
          )}

          {activeView === 'archive' && (
            <CaseArchivePage
              cases={cases}
              onSelectCase={handleSelectCase}
              onDeleteCase={handleDeleteCase}
              setActiveView={setActiveView}
            />
          )}

          {activeView === 'dossier' && <DossierPage />}

          {activeView === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
