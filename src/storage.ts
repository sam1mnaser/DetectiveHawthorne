import { CaseItem, EvidenceItem, ActivityLog, HighPriorityAlert } from './types';
import { initialAlerts, initialActivityLogs, initialEvidence } from './mockData';

const CASES_KEY = 'hawthorne_cases_v2';
const EVIDENCE_KEY = 'hawthorne_evidence_v2';
const LOGS_KEY = 'hawthorne_logs_v2';
const ALERTS_KEY = 'hawthorne_alerts_v2';

export const loadCases = (): CaseItem[] => {
  try {
    const saved = localStorage.getItem(CASES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
};

export const saveCases = (cases: CaseItem[]) => {
  try {
    localStorage.setItem(CASES_KEY, JSON.stringify(cases));
  } catch (e) {}
};

export const loadEvidence = (): EvidenceItem[] => {
  try {
    const saved = localStorage.getItem(EVIDENCE_KEY);
    if (saved === null) return initialEvidence;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialEvidence;
  } catch (e) {
    return initialEvidence;
  }
};

export const saveEvidence = (evidence: EvidenceItem[]) => {
  try {
    localStorage.setItem(EVIDENCE_KEY, JSON.stringify(evidence));
  } catch (e) {}
};

export const loadLogs = (): ActivityLog[] => {
  try {
    const saved = localStorage.getItem(LOGS_KEY);
    return saved ? JSON.parse(saved) : initialActivityLogs;
  } catch (e) {
    return initialActivityLogs;
  }
};

export const saveLogs = (logs: ActivityLog[]) => {
  try {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  } catch (e) {}
};

export const loadAlerts = (): HighPriorityAlert[] => {
  try {
    const saved = localStorage.getItem(ALERTS_KEY);
    return saved ? JSON.parse(saved) : initialAlerts;
  } catch (e) {
    return initialAlerts;
  }
};

export const saveAlerts = (alerts: HighPriorityAlert[]) => {
  try {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
  } catch (e) {}
};
