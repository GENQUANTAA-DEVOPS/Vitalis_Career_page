import React, { createContext, useContext, useEffect, useState } from "react";
import { SEED_APPLICANTS, SEED_JOBS } from "@/lib/seed-data";
import {
  Applicant,
  Department,
  EmploymentType,
  JobPosting,
  JobStatus,
  PipelineStage,
  WorkMode,
} from "@/lib/types";

const JOBS_STORAGE_KEY = "vitalis_careers_jobs_v2";
const APPLICANTS_STORAGE_KEY = "vitalis_careers_applicants_v2";
const ADMIN_AUTH_KEY = "vitalis_careers_admin_auth_v1";

export interface JobInputPayload {
  title: string;
  department: Department;
  track?: JobPosting["track"];
  qualification?: string;
  licensingNote?: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  salary: string;
  experience: string;
  isHiringDrive: boolean;
  skills: string[];
  description: string;
  responsibilities?: string[];
  perks?: string[];
}

export interface ApplyInputPayload {
  job: JobPosting;
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  experience: string;
  portfolioUrl: string;
  resumeName: string;
  aiOptIn: boolean;
}

interface JobsContextValue {
  jobs: JobPosting[];
  applicants: Applicant[];
  isHydrated: boolean;
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
  createJob: (payload: JobInputPayload) => JobPosting;
  updateJob: (jobId: string, updates: Partial<JobPosting>) => void;
  deleteJob: (jobId: string) => void;
  submitApplication: (payload: ApplyInputPayload) => Applicant;
  updateApplicantStage: (applicantId: string, stage: PipelineStage) => void;
  triggerAiCallScreen: (applicantId: string) => Applicant | null;
}

const JobsContext = createContext<JobsContextValue | undefined>(undefined);

/**
 * Provides reactive job & applicant state backed by localStorage.
 * All mutations are isolated behind clean methods so they can be
 * swapped to REST API calls (FastAPI/PostgreSQL) without UI changes.
 */
export function JobsProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<JobPosting[]>(SEED_JOBS);
  const [applicants, setApplicants] = useState<Applicant[]>(SEED_APPLICANTS);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedJobs = window.localStorage.getItem(JOBS_STORAGE_KEY);
      if (storedJobs) {
        const parsed = JSON.parse(storedJobs);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setJobs(parsed);
        }
      } else {
        window.localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(SEED_JOBS));
      }

      const storedApplicants = window.localStorage.getItem(APPLICANTS_STORAGE_KEY);
      if (storedApplicants) {
        const parsedApps = JSON.parse(storedApplicants);
        if (Array.isArray(parsedApps)) {
          setApplicants(parsedApps);
        }
      } else {
        window.localStorage.setItem(APPLICANTS_STORAGE_KEY, JSON.stringify(SEED_APPLICANTS));
      }

      const authFlag = window.localStorage.getItem(ADMIN_AUTH_KEY);
      if (authFlag === "true") {
        setIsAdminAuthenticated(true);
      }
    } catch {
      // Ignore storage access failures
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(jobs));
    } catch {
      // Ignore quota errors
    }
  }, [jobs, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(APPLICANTS_STORAGE_KEY, JSON.stringify(applicants));
    } catch {
      // Ignore quota errors
    }
  }, [applicants, isHydrated]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === JOBS_STORAGE_KEY && e.newValue) {
        try {
          setJobs(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
      if (e.key === APPLICANTS_STORAGE_KEY && e.newValue) {
        try {
          setApplicants(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
      if (e.key === ADMIN_AUTH_KEY) {
        setIsAdminAuthenticated(e.newValue === "true");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const loginAdmin = (email: string, password: string): boolean => {
    const valid =
      email.trim().toLowerCase() === "admin@vitalis.com" && password === "vitalis2026";
    if (valid) {
      setIsAdminAuthenticated(true);
      try {
        window.localStorage.setItem(ADMIN_AUTH_KEY, "true");
      } catch {
        // ignore
      }
    }
    return valid;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // ignore
    }
  };

  const createJob = (payload: JobInputPayload): JobPosting => {
    const randomNum = Math.floor(200 + Math.random() * 799);
    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const newJob: JobPosting = {
      id: `VIT-JOB-${randomNum}`,
      title: payload.title.trim(),
      department: payload.department,
      track: payload.track || "CuraQuantis Clinics",
      qualification: payload.qualification?.trim() || undefined,
      licensingNote: payload.licensingNote?.trim() || undefined,
      location: payload.location.trim() || "Hyderabad",
      workMode: payload.workMode,
      employmentType: payload.employmentType,
      salary: payload.salary.trim() || "₹8–12 LPA",
      experience: payload.experience.trim() || "1–3 Years",
      postedDate: today,
      isHiringDrive: payload.isHiringDrive,
      status: "Open" as JobStatus,
      skills: payload.skills.length > 0 ? payload.skills : ["Healthcare Tech", "Python"],
      description: payload.description.trim(),
      responsibilities:
        payload.responsibilities && payload.responsibilities.length > 0
          ? payload.responsibilities
          : [
              "Collaborate across clinical engineering and product teams to ship high-reliability solutions.",
              "Participate in structured technical reviews and Vitalis HR OS hiring benchmarks.",
            ],
      perks:
        payload.perks && payload.perks.length > 0
          ? payload.perks
          : [
              "Fast-track 3-minute AI Calling Agent screening option",
              "Comprehensive medical insurance & hybrid flexibility",
            ],
    };

    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  };

  const updateJob = (jobId: string, updates: Partial<JobPosting>) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === jobId ? { ...job, ...updates } : job))
    );
  };

  const deleteJob = (jobId: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
  };

  const submitApplication = (payload: ApplyInputPayload): Applicant => {
    const ticketNum = Math.floor(1000 + Math.random() * 8999);
    const nowLabel = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const newApplicant: Applicant = {
      id: `VIT-2026-${ticketNum}`,
      jobId: payload.job.id,
      jobTitle: payload.job.title,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      currentLocation: payload.currentLocation.trim() || payload.job.location,
      experience: payload.experience.trim() || "1 Year",
      portfolioUrl: payload.portfolioUrl.trim(),
      resumeName:
        payload.resumeName || `${payload.fullName.trim().replace(/\s+/g, "_")}_Resume.pdf`,
      aiOptIn: payload.aiOptIn,
      stage: payload.aiOptIn ? "AI Screened" : "Applied",
      appliedAt: `${nowLabel} • Just now`,
      aiScore: payload.aiOptIn ? Math.floor(88 + Math.random() * 9) : undefined,
    };

    setApplicants((prev) => [newApplicant, ...prev]);
    return newApplicant;
  };

  const updateApplicantStage = (applicantId: string, stage: PipelineStage) => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === applicantId ? { ...app, stage } : app))
    );
  };

  const triggerAiCallScreen = (applicantId: string): Applicant | null => {
    let updated: Applicant | null = null;
    const score = Math.floor(86 + Math.random() * 11);
    setApplicants((prev) =>
      prev.map((app) => {
        if (app.id !== applicantId) return app;
        updated = {
          ...app,
          aiOptIn: true,
          stage: app.stage === "Applied" ? "AI Screened" : app.stage,
          aiScore: app.aiScore ?? score,
        };
        return updated;
      })
    );
    return updated;
  };

  return (
    <JobsContext.Provider
      value={{
        jobs,
        applicants,
        isHydrated,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        createJob,
        updateJob,
        deleteJob,
        submitApplication,
        updateApplicantStage,
        triggerAiCallScreen,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
}

export function useJobs() {
  const ctx = useContext(JobsContext);
  if (!ctx) {
    throw new Error("useJobs must be used within a JobsProvider");
  }
  return ctx;
}
