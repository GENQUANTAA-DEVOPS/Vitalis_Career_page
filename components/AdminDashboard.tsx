"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  ArrowUpRight,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  PhoneCall,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useJobs } from "@/context/JobsContext";
import { JobPosting, JobStatus } from "@/lib/types";
import { AdminLogin } from "@/components/AdminLogin";
import { PostJobModal } from "@/components/PostJobModal";
import { ApplicantsTable } from "@/components/ApplicantsTable";

type AdminSection = "Overview" | "Manage Jobs" | "Applicants";

function getStatusPill(status: JobStatus) {
  if (status === "Open") return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (status === "Paused") return "bg-[#FDF2F3] text-[#A60D1E] border-[#F3C4C9]";
  return "bg-zinc-100 text-zinc-600 border-zinc-200";
}

export function AdminDashboard() {
  const {
    jobs,
    applicants,
    isAdminAuthenticated,
    logoutAdmin,
    updateJob,
    deleteJob,
  } = useJobs();

  const [section, setSection] = useState<AdminSection>("Overview");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPosting | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 3600);
  };

  const kpis = useMemo(() => {
    const activeJobs = jobs.filter((j) => j.status === "Open").length;
    const totalApplicants = applicants.length;
    const aiScreened = applicants.filter(
      (a) => a.aiOptIn || a.stage === "AI Screened"
    ).length;
    const shortlisted = applicants.filter(
      (a) => a.stage === "Shortlisted" || a.stage === "Interview" || a.stage === "Offer / HRMS"
    ).length;
    return { activeJobs, totalApplicants, aiScreened, shortlisted };
  }, [jobs, applicants]);

  const applicantCountByJob = useMemo(() => {
    const map: Record<string, number> = {};
    applicants.forEach((a) => {
      map[a.jobId] = (map[a.jobId] || 0) + 1;
    });
    return map;
  }, [applicants]);

  if (!isAdminAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-50 flex max-w-md items-center gap-2.5 rounded-2xl border border-[#F3C4C9] bg-white px-4 py-3 text-xs font-medium text-[#1F2024] shadow-lg"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A60D1E]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8 lg:py-8">
        {/* Left Sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-4 shadow-sm lg:sticky lg:top-6">
            <div className="border-b border-[#E4E4E7] pb-4">
              <Image
                src="/vitalis-brand-logo.jpg"
                alt="Vitalis — HR, Placement, Career Development"
                width={150}
                height={50}
                className="h-9 w-auto object-contain mix-blend-multiply"
              />
              <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A60D1E]">
                Admin Console
              </p>
              <p className="mt-0.5 text-[11px] text-[#71717A]">
                HR OS • HRMS • CRM • GTM • AI Agent
              </p>
            </div>

            <nav className="mt-3 flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {(
                [
                  { label: "Overview", icon: LayoutDashboard },
                  { label: "Manage Jobs", icon: Briefcase },
                  { label: "Applicants", icon: Users },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = section === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSection(item.label)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? "bg-[#FDF2F3] text-[#A60D1E]"
                        : "text-[#52525B] hover:bg-zinc-50 hover:text-[#1F2024]"
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#A60D1E]" : ""}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <Link
                href="/"
                className="flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-[#52525B] transition-colors hover:bg-zinc-50 hover:text-[#A60D1E] sm:text-sm"
              >
                <span>View Live Careers Page</span>
                <ArrowUpRight className="h-4 w-4 text-[#A60D1E]" />
              </Link>
            </nav>

            <div className="mt-4 border-t border-[#E4E4E7] pt-3">
              <button
                type="button"
                onClick={logoutAdmin}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#52525B] transition-colors hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Admin Workspace */}
        <div className="min-w-0 flex-1 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <div>
              <h1 className="font-display text-xl font-bold text-[#1F2024] sm:text-2xl">
                {section}
              </h1>
              <p className="mt-0.5 text-xs text-[#52525B] sm:text-sm">
                Live recruitment control synced instantaneously with the public Careers portal.
              </p>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setEditingJob(null);
                setIsPostModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A60D1E] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#850A17]"
            >
              <Plus className="h-4 w-4" />
              Post New Job
            </motion.button>
          </div>

          {/* Top KPI Row */}
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#71717A]">
                <span>Active Jobs</span>
                <Briefcase className="h-4 w-4 text-[#A60D1E]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#1F2024] sm:text-3xl">
                {kpis.activeJobs}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">
                {jobs.length} total posted roles
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#71717A]">
                <span>Total Applicants</span>
                <Users className="h-4 w-4 text-[#26262A]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#1F2024] sm:text-3xl">
                {kpis.totalApplicants}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">Logged in HR OS &amp; CRM</p>
            </div>

            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#71717A]">
                <span>AI-Screened Candidates</span>
                <PhoneCall className="h-4 w-4 text-[#A60D1E]" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#1F2024] sm:text-3xl">
                {kpis.aiScreened}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">AI Calling Agent active</p>
            </div>

            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#71717A]">
                <span>Shortlisted</span>
                <Sparkles className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[#1F2024] sm:text-3xl">
                {kpis.shortlisted}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">Ready for team / HRMS</p>
            </div>
          </div>

          {/* Section Content */}
          {section === "Overview" && (
            <div className="space-y-6">
              {/* Stack Readiness Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  { name: "HR OS", status: "Pipeline Synced" },
                  { name: "AI Calling Agent", status: "Voice Ready" },
                  { name: "CRM", status: "Auto Follow-ups" },
                  { name: "GTM Engine", status: "Careers Live" },
                  { name: "HRMS", status: "KYC & Offers" },
                ].map((mod) => (
                  <div
                    key={mod.name}
                    className="rounded-xl border border-[#E4E4E7] bg-white p-3.5 shadow-sm"
                  >
                    <p className="font-mono text-[11px] font-semibold text-[#A60D1E]">
                      {mod.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1F2024]">{mod.status}</p>
                  </div>
                ))}
              </div>

              <ApplicantsTable onNotify={showToast} />
            </div>
          )}

          {section === "Manage Jobs" && (
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1F2024]">
                    Job Postings ({jobs.length})
                  </h2>
                  <p className="text-xs text-[#52525B]">
                    Pause or close roles to hide them from the public Careers portal instantly.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E4E4E7] text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                      <th className="pb-3 pr-4">Role &amp; ID</th>
                      <th className="pb-3 pr-4">Department</th>
                      <th className="pb-3 pr-4">Location &amp; Comp</th>
                      <th className="pb-3 pr-4">Applicants</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4E7]">
                    {jobs.map((job) => {
                      const count = applicantCountByJob[job.id] || 0;
                      return (
                        <tr key={job.id} className="hover:bg-[#F5F5F7]/70">
                          <td className="py-4 pr-4">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-[#1F2024]">
                                {job.title}
                              </span>
                              {job.isHiringDrive && (
                                <span className="rounded-full border border-[#F3C4C9] bg-[#FDF2F3] px-2 py-0.5 text-[10px] font-semibold text-[#A60D1E]">
                                  Hiring Drive
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 font-mono text-[11px] text-[#71717A]">
                              {job.id} • {job.employmentType} • Posted {job.postedDate}
                            </p>
                          </td>

                          <td className="py-4 pr-4 text-[#52525B]">{job.department}</td>

                          <td className="py-4 pr-4">
                            <p className="text-[#1F2024]">
                              {job.location} ({job.workMode})
                            </p>
                            <p className="font-mono text-[11px] text-[#52525B]">
                              {job.salary} • {job.experience}
                            </p>
                          </td>

                          <td className="py-4 pr-4 font-mono text-sm font-bold text-[#A60D1E]">
                            {count}
                          </td>

                          <td className="py-4 pr-4">
                            <select
                              value={job.status}
                              onChange={(e) => {
                                const status = e.target.value as JobStatus;
                                updateJob(job.id, { status });
                                showToast(`"${job.title}" marked as ${status}.`);
                              }}
                              aria-label={`Status for ${job.title}`}
                              className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none ${getStatusPill(
                                job.status
                              )}`}
                            >
                              <option value="Open">Open</option>
                              <option value="Paused">Paused</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>

                          <td className="py-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingJob(job);
                                  setIsPostModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#1F2024] hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
                                title="Edit job"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteJob(job.id);
                                  showToast(`Deleted "${job.title}".`);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#A60D1E] hover:bg-[#FDF2F3]"
                                title="Delete job"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === "Applicants" && <ApplicantsTable onNotify={showToast} />}
        </div>
      </div>

      <PostJobModal
        isOpen={isPostModalOpen}
        editingJob={editingJob}
        onClose={() => {
          setIsPostModalOpen(false);
          setEditingJob(null);
        }}
        onSaved={showToast}
      />
    </div>
  );
}
