"use client";

import React, { useMemo, useState } from "react";
import { PhoneCall, FileText, ExternalLink, MapPin } from "lucide-react";
import { PipelineStage } from "@/lib/types";
import { useJobs } from "@/context/JobsContext";

const PIPELINE_STAGES: PipelineStage[] = [
  "Applied",
  "AI Screened",
  "Shortlisted",
  "Interview",
  "Offer / HRMS",
  "Rejected",
];

function getStageBadgeClass(stage: PipelineStage): string {
  switch (stage) {
    case "Shortlisted":
    case "Offer / HRMS":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "AI Screened":
      return "bg-[#FDF2F3] text-[#A60D1E] border-[#F3C4C9]";
    case "Interview":
      return "bg-[#F4F4F5] text-[#1F2024] border-[#D4D4D8]";
    case "Rejected":
      return "bg-zinc-100 text-zinc-600 border-zinc-200";
    default:
      return "bg-zinc-50 text-[#52525B] border-[#E4E4E7]";
  }
}

interface ApplicantsTableProps {
  onNotify: (msg: string) => void;
}

export function ApplicantsTable({ onNotify }: ApplicantsTableProps) {
  const { jobs, applicants, updateApplicantStage, triggerAiCallScreen } = useJobs();
  const [jobFilter, setJobFilter] = useState<string>("All Jobs");
  const [stageFilter, setStageFilter] = useState<string>("All Stages");

  const filteredApplicants = useMemo(() => {
    return applicants.filter((app) => {
      if (jobFilter !== "All Jobs" && app.jobTitle !== jobFilter) return false;
      if (stageFilter !== "All Stages" && app.stage !== stageFilter) return false;
      return true;
    });
  }, [applicants, jobFilter, stageFilter]);

  const uniqueJobTitles = useMemo(() => {
    const titles = new Set<string>(jobs.map((j) => j.title));
    applicants.forEach((a) => titles.add(a.jobTitle));
    return Array.from(titles);
  }, [jobs, applicants]);

  return (
    <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E7] pb-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1F2024]">
            Candidate Applications ({filteredApplicants.length})
          </h2>
          <p className="text-xs text-[#52525B]">
            Manage HR OS pipeline stages and dispatch Vitalis AI Calling Agent screens.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            aria-label="Filter by job title"
            className="rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3 py-2 text-xs font-medium text-[#1F2024] outline-none focus:border-[#A60D1E]"
          >
            <option value="All Jobs">All Jobs</option>
            {uniqueJobTitles.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            aria-label="Filter by pipeline stage"
            className="rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3 py-2 text-xs font-medium text-[#1F2024] outline-none focus:border-[#A60D1E]"
          >
            <option value="All Stages">All Stages</option>
            {PIPELINE_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredApplicants.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm font-medium text-[#1F2024]">No applicants match your filters.</p>
          <p className="mt-1 text-xs text-[#52525B]">
            Clear the job or stage filter to view incoming candidates.
          </p>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#E4E4E7] text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                <th className="pb-3 pr-4">Candidate</th>
                <th className="pb-3 pr-4">Role &amp; Resume</th>
                <th className="pb-3 pr-4">AI Calling Agent</th>
                <th className="pb-3 pr-4">Pipeline Stage</th>
                <th className="pb-3 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {filteredApplicants.map((app) => (
                <tr key={app.id} className="hover:bg-[#F5F5F7]/70">
                  <td className="py-4 pr-4 align-top">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#1F2024]">{app.fullName}</span>
                      <span className="font-mono text-[10px] text-[#71717A]">{app.id}</span>
                    </div>
                    <p className="mt-0.5 text-[#52525B]">
                      {app.email} • {app.phone}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-[#71717A]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#A60D1E]" />
                        {app.currentLocation}
                      </span>
                      <span>•</span>
                      <span>{app.experience}</span>
                      {app.portfolioUrl && (
                        <>
                          <span>•</span>
                          <a
                            href={app.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 font-medium text-[#A60D1E] hover:underline"
                          >
                            Profile <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        </>
                      )}
                    </div>
                  </td>

                  <td className="py-4 pr-4 align-top">
                    <p className="font-medium text-[#1F2024]">{app.jobTitle}</p>
                    <div className="mt-1 inline-flex items-center gap-1 rounded-md border border-[#E4E4E7] bg-[#F5F5F7] px-2 py-0.5 text-[11px] text-[#52525B]">
                      <FileText className="h-3 w-3 text-[#A60D1E]" />
                      <span className="max-w-[180px] truncate">{app.resumeName}</span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[#71717A]">{app.appliedAt}</p>
                  </td>

                  <td className="py-4 pr-4 align-top">
                    {app.aiOptIn ? (
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F3] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#A60D1E]">
                          <PhoneCall className="h-3 w-3" />
                          Opted In
                        </span>
                        {app.aiScore && (
                          <p className="font-mono text-[11px] font-semibold text-[#1F2024]">
                            Match Score: {app.aiScore}%
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] text-[#71717A]">
                        Standard Review
                      </span>
                    )}
                  </td>

                  <td className="py-4 pr-4 align-top">
                    <select
                      value={app.stage}
                      onChange={(e) => {
                        const next = e.target.value as PipelineStage;
                        updateApplicantStage(app.id, next);
                        onNotify(`Updated ${app.fullName} to "${next}".`);
                      }}
                      aria-label={`Pipeline stage for ${app.fullName}`}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none ${getStageBadgeClass(
                        app.stage
                      )}`}
                    >
                      {PIPELINE_STAGES.map((stage) => (
                        <option key={stage} value={stage}>
                          {stage}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="py-4 text-right align-top">
                    <button
                      type="button"
                      onClick={() => {
                        triggerAiCallScreen(app.id);
                        onNotify(
                          `Vitalis AI Calling Agent dispatched to ${app.fullName} (${app.phone}). Stage updated to AI Screened.`
                        );
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#F3C4C9] bg-[#FDF2F3] px-3 py-2 text-xs font-semibold text-[#A60D1E] transition-colors hover:bg-[#A60D1E] hover:text-white"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Trigger AI Call Screen
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
