export interface QueueItem {
  id: string;
  priority: "Critical" | "High" | "Normal";
  slaStatus: "Breached" | "At Risk" | "On Time";
  intent: string;
  destination: string;
  memberId: string;
  claimId: string;
  provider: string;
  source: "Fax" | "Portal" | "Email";
  ageHours: number;
  status: "Open" | "In Progress";
  assignee: string;
}

export const queueData: QueueItem[] = [
  {
    id: "1",
    priority: "Critical",
    slaStatus: "Breached",
    intent: "Claims Submission",
    destination: "Claims Processing",
    memberId: "M-2024-8891",
    claimId: "CLM-2024-56789",
    provider: "Dr. Smith Medical Group",
    source: "Fax",
    ageHours: 28,
    status: "Open",
    assignee: "Sarah Johnson",
  },
  {
    id: "2",
    priority: "High",
    slaStatus: "At Risk",
    intent: "Prior Authorization",
    destination: "Prior Auth Team",
    memberId: "M-2024-7654",
    claimId: "CLM-2024-56788",
    provider: "City Hospital",
    source: "Portal",
    ageHours: 18,
    status: "In Progress",
    assignee: "Mike Chen",
  },
  {
    id: "3",
    priority: "Normal",
    slaStatus: "On Time",
    intent: "EOB Request",
    destination: "Member Services",
    memberId: "M-2024-9012",
    claimId: "CLM-2024-56787",
    provider: "Valley Clinic",
    source: "Email",
    ageHours: 6,
    status: "Open",
    assignee: "Unassigned",
  },
  {
    id: "4",
    priority: "High",
    slaStatus: "At Risk",
    intent: "Appeals",
    destination: "Appeals Team",
    memberId: "M-2024-3456",
    claimId: "CLM-2024-56786",
    provider: "Regional Medical Center",
    source: "Fax",
    ageHours: 22,
    status: "In Progress",
    assignee: "Jessica Lee",
  },
  {
    id: "5",
    priority: "Normal",
    slaStatus: "On Time",
    intent: "Claims Submission",
    destination: "Claims Processing",
    memberId: "M-2024-5678",
    claimId: "CLM-2024-56785",
    provider: "North Shore Physicians",
    source: "Portal",
    ageHours: 4,
    status: "Open",
    assignee: "David Park",
  },
  {
    id: "6",
    priority: "Critical",
    slaStatus: "Breached",
    intent: "Prior Authorization",
    destination: "Prior Auth Team",
    memberId: "M-2024-1234",
    claimId: "CLM-2024-56784",
    provider: "Emergency Care Associates",
    source: "Fax",
    ageHours: 32,
    status: "Open",
    assignee: "Unassigned",
  },
  {
    id: "7",
    priority: "Normal",
    slaStatus: "On Time",
    intent: "EOB Request",
    destination: "Member Services",
    memberId: "M-2024-6789",
    claimId: "CLM-2024-56783",
    provider: "Wellness Clinic",
    source: "Email",
    ageHours: 8,
    status: "In Progress",
    assignee: "Amy Rodriguez",
  },
  {
    id: "8",
    priority: "High",
    slaStatus: "At Risk",
    intent: "Claims Submission",
    destination: "Claims Processing",
    memberId: "M-2024-4321",
    claimId: "CLM-2024-56782",
    provider: "Specialty Care Center",
    source: "Portal",
    ageHours: 20,
    status: "Open",
    assignee: "Tom Wilson",
  },
];
