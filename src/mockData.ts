import { CaseItem, EvidenceItem, ActivityLog, HighPriorityAlert, CaseReport } from './types';

export const HAWTHORNE_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuDGP34OpWeD9BJ5IqXaSwfY80CmhE6bvdclt49hJ89auPdoQyNBY9SF9wZb2UCNC-8lXUzoYcJ2PXKmkYTLVO9pVHX9cJ3PKtL_mPBtpNBtCB9n2KToSYXfBProLlwevu-66Ne55UOx4scvFEVSqR1Da2DTz47KBtHo2hDVuXkESXdLbk0lCuwgd8D_aIvU3e0T2k5IL7SKXwaSD5EvpoYrB5lIYVRLr0bA74zrT3deexF_w0qZlLk";

export const DOSSIER_PORTRAIT = "https://lh3.googleusercontent.com/aida-public/AB6AXuBctfyunyjwYpI9c23eFLfPbu54-xHPi9YX0dcyoAQjBPaJd8N4OMKLfTXhYmFi544BMVmriTJHBCgx6dTx4u5redHA9od34La2-FQPruHznlpDNqosL-LSYprggywKIzagtVaqPXEQewtpJqG1P85Nauga0-wow2q1BZ6llk1zfFsix2T8HUYU5yUNs5KLJfXGJbQdyFrSr1UeApM2nynAUMOuwQIteaYGaMJqDdTwh6aSOBankzk";

export const SATELLITE_MAP_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuCrBhi3sUQte-U2ndpTwHjEKDYR92O9FHvIY3LgdiBQtab3OOnfZy9TH4IzkCzNQiRzqct7M_UOIYeb_cgG_xyRgKf0g2n9gM0xhcck_JaUszQB717wT-AK4LkvAFhTqlX8qCJOoJ-MWkOTERDVgZ88meztFep-JVLHVPPjpwFKNHsB9alq-zahR9TBTb-eSA4KoDYZNxKi0HZyPPvNq0aCvwR9ADKajss6y8ZyY78yDb1e1A4bOLQ";

export const initialAlerts: HighPriorityAlert[] = [
  {
    id: 'alt-init-1',
    type: 'info',
    title: 'PRECINCT TERMINAL READY',
    message: 'Agency Terminal DH-882-J initialized. Awaiting case statement from Lead Investigator.',
    timestamp: 'Just now',
  },
];

export const initialCases: CaseItem[] = [];

export const initialEvidence: EvidenceItem[] = [
  {
    id: 'ev-101',
    itemNumber: 'Item #EV-804',
    title: 'Encrypted Flash Drive & Cyber Key',
    category: 'Forensics',
    priority: 'Hot',
    description: 'Recovered from the Cipher Ring server room node. Contains encrypted packet logs and maritime shipping routing tables.',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800',
    timestamp: '10:42 AM',
    rotation: -1,
  },
  {
    id: 'ev-102',
    itemNumber: 'Item #EV-412',
    title: 'Acoustic Resonator Device',
    category: 'Surveillance',
    priority: 'Hot',
    description: 'Discovered near St. Jude Clocktower. Uses low-frequency thermal harmonics to dampen ambient sound waves.',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800',
    timestamp: '02:15 PM',
    rotation: 2,
  },
  {
    id: 'ev-103',
    itemNumber: 'Item #EV-109',
    title: 'Spent Brass Shell Casing',
    category: 'Ballistics',
    priority: 'Cold',
    description: 'Recovered from Blackwood Vault perimeter. Microscopic groove analysis matches a custom match-grade firing pin.',
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800',
    timestamp: '08:30 AM',
    rotation: -2,
  },
  {
    id: 'ev-104',
    itemNumber: 'Item #EV-305',
    title: 'Engraved Horologist Pocket Watch',
    category: 'Personal Items',
    priority: 'Archived',
    description: 'Belonged to Sterling Vance. Stopped precisely at 11:42 PM; thermal imaging shows residual acoustic vibration signature.',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800',
    timestamp: '11:42 PM',
    rotation: 1,
  },
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'act-init-1',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    action: 'Hawthorne Agency terminal booted and authenticated.',
    caseTitle: 'Precinct System Active',
    tag: 'ONLINE',
    tagType: 'primary',
  },
];

export const initialReports: CaseReport[] = [];
