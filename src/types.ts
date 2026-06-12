export interface InterviewRound {
  id: string;
  round: string;
  panel: string;
  date: string;
  feedback: string;
  rating: number;
  status: 'pass' | 'fail' | 'pending';
}

export interface CandidateTimelineEvent {
  id: string;
  event: string;
  date: string;
  user: string;
  comments?: string;
  important?: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  domain: string; // e.g. Frontend, Backend, DevOps, Data Science
  status: 'Applied' | 'Shortlisted' | 'Screening' | 'Interviewing' | 'Selected' | 'Offered' | 'Rejected';
  dateApplied: string;
  rating: number; // 1-5
  experience: number; // years
  currentCompany?: string;
  location: string; // e.g. "Chennai Hub", "Bangalore", "Singapore"
  photoUrl?: string;
  summary: string;
  education: {
    degree: string;
    university: string;
    year: string;
  };
  skills: string[];
  timeline: CandidateTimelineEvent[];
  interviewHistory: InterviewRound[];
  resumeText?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  employeeId: string;
  role: string;
  department: string;
  joinDate: string;
  location: string;
  status: 'Active' | 'Onboarding' | 'On Leave';
  manager: string;
  anniversaryDay: string; // e.g., "June 18"
  avatarUrl?: string;
}

export interface Interview {
  id: string;
  candidateId: string;
  candidateName: string;
  role: string;
  roundName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  duration: number; // minutes
  panels: string[];
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

export interface ImportJob {
  id: string;
  fileName: string;
  importDate: string;
  parsedCount: number;
  status: 'completed' | 'failed' | 'processing';
  importedBy: string;
  department: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  event: string;
  user: string;
  status: 'Success' | 'Warning' | 'Error';
  category: string;
  ipAddress: string;
}

export interface Notification {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  unread: boolean;
}
