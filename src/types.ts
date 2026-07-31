export type ActiveView = 
  | 'landing' 
  | 'dashboard' 
  | 'chat' 
  | 'evidence' 
  | 'archive' 
  | 'dossier' 
  | 'settings';

export interface CaseReport {
  id: string;
  caseNumber: string;
  title: string;
  category: string;
  evidence: string;
  analysis: string;
  deduction: string;
  verdict: string;
  status: 'INVESTIGATION ONGOING' | 'CASE CLOSED' | 'JURISDICTION DECLINED';
  timestamp: string;
  userStatement: string;
  userImage?: string;
}

export interface CaseItem {
  id: string;
  caseNumber: string;
  title: string;
  summary: string;
  threatLevel: 'CRITICAL THREAT' | 'ELEVATED THREAT' | 'LOW THREAT';
  depth: number;
  status: 'UNRESOLVED' | 'RESOLVED' | 'SUSPENDED';
  filedDate: string;
  category: string;
  location: string;
  mo: string;
  fieldNotes: string[];
  assignedAgents: { name: string; avatar: string }[];
  reports?: CaseReport[];
}

export interface EvidenceItem {
  id: string;
  itemNumber: string;
  title: string;
  category: 'Ballistics' | 'Surveillance' | 'Forensics' | 'Personal Items' | 'Archive';
  priority: 'Hot' | 'Cold' | 'Archived';
  description: string;
  imageUrl: string;
  timestamp: string;
  caseId?: string;
  rotation?: number;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  caseTitle?: string;
  tag?: string;
  tagType?: 'primary' | 'error' | 'neutral';
}

export interface HighPriorityAlert {
  id: string;
  type: 'error' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
}
