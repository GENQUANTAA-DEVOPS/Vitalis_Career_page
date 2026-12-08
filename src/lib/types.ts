export type Department =
  | "Healthcare AI"
  | "Engineering"
  | "Data & Analytics"
  | "Medical IoT"
  | "Cloud & Security"
  | "Operations";

export type WorkMode = "On-site" | "Hybrid" | "Remote";

export type EmploymentType = "Full-time" | "Internship" | "Contract";

export type JobStatus = "Open" | "Paused" | "Closed";

export interface JobPosting {
  id: string;
  title: string;
  department: Department;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  salary: string;
  experience: string;
  postedDate: string;
  isHiringDrive: boolean;
  status: JobStatus;
  skills: string[];
  description: string;
  responsibilities: string[];
  perks: string[];
}

export type PipelineStage =
  | "Applied"
  | "AI Screened"
  | "Shortlisted"
  | "Interview"
  | "Offer / HRMS"
  | "Rejected";

export interface Applicant {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  experience: string;
  portfolioUrl: string;
  resumeName: string;
  aiOptIn: boolean;
  stage: PipelineStage;
  appliedAt: string;
  aiScore?: number;
}
