export interface ExceptionItem {
  id: string;
  exceptionType: "OCR Confidence Low" | "Missing Data" | "Routing Failure" | "Validation Error";
  description: string;
  intent: string;
  destination: string;
  memberId: string;
  claimId: string;
  vendor: string;
  attempts: number;
  lastAttempt: string;
}

export const exceptionKpiData = {
  openExceptions: 127,
  avgAge: "8.2 hrs",
  newToday: 34,
};

export const exceptionData: ExceptionItem[] = [
  {
    id: "1",
    exceptionType: "OCR Confidence Low",
    description: "Handwritten form - text recognition below 70%",
    intent: "Claims Submission",
    destination: "Claims Processing",
    memberId: "M-2024-8891",
    claimId: "CLM-2024-56789",
    vendor: "ScanTech Pro",
    attempts: 3,
    lastAttempt: "2 hrs ago",
  },
  {
    id: "2",
    exceptionType: "Missing Data",
    description: "Required field 'Date of Service' not detected",
    intent: "Prior Authorization",
    destination: "Prior Auth Team",
    memberId: "M-2024-7654",
    claimId: "CLM-2024-56788",
    vendor: "DocuScan",
    attempts: 2,
    lastAttempt: "4 hrs ago",
  },
  {
    id: "3",
    exceptionType: "Routing Failure",
    description: "Unable to determine destination queue",
    intent: "Unknown",
    destination: "Triage",
    memberId: "M-2024-9012",
    claimId: "CLM-2024-56787",
    vendor: "FaxFlow",
    attempts: 1,
    lastAttempt: "1 hr ago",
  },
  {
    id: "4",
    exceptionType: "Validation Error",
    description: "Member ID format mismatch",
    intent: "EOB Request",
    destination: "Member Services",
    memberId: "INVALID-ID",
    claimId: "CLM-2024-56786",
    vendor: "SmartRoute",
    attempts: 4,
    lastAttempt: "30 mins ago",
  },
  {
    id: "5",
    exceptionType: "OCR Confidence Low",
    description: "Poor image quality - blur detected",
    intent: "Claims Submission",
    destination: "Claims Processing",
    memberId: "M-2024-3456",
    claimId: "CLM-2024-56785",
    vendor: "ScanTech Pro",
    attempts: 2,
    lastAttempt: "3 hrs ago",
  },
  {
    id: "6",
    exceptionType: "Missing Data",
    description: "Provider NPI not found in document",
    intent: "Appeals",
    destination: "Appeals Team",
    memberId: "M-2024-5678",
    claimId: "CLM-2024-56784",
    vendor: "DocuScan",
    attempts: 3,
    lastAttempt: "5 hrs ago",
  },
];
