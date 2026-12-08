"use client";

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, Clock, ArrowUpRight, Sparkles } from "lucide-react";
import { Department, JobPosting } from "@/lib/types";
import { useJobs } from "@/context/JobsContext";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type DepartmentFilter = "All Departments" | Department;

const DEPARTMENT_TABS: DepartmentFilter[] = [
  "All Departments",
  "Healthcare AI",
  "Engineering",
  "Data & Analytics",
  "Medical IoT",
  "Cloud & Security",
  "Operations",
];

interface JobListProps {
  searchQuery: string;
  locationFilter: string;
  workTypeFilter: string;
  selectedDepartment: DepartmentFilter;
  onSelectDepartment: (dept: DepartmentFilter) => void;
  onSelectJob: (job: JobPosting) => void;
  onResetFilters: () => void;
}

export function JobList({
  searchQuery,
  locationFilter,
  workTypeFilter,
  selectedDepartment,
  onSelectDepartment,
  onSelectJob,
  onResetFilters,
}: JobListProps) {
  const { jobs } = useJobs();

  const openJobs = useMemo(() => jobs.filter((job) => job.status === "Open"), [jobs]);

  const filteredJobs = useMemo(() => {
    return openJobs.filter((job) => {
      if (selectedDepartment !== "All Departments" && job.department !== selectedDepartment) {
        return false;
      }

      if (locationFilter !== "All Locations") {
        const locHay = `${job.location} ${job.workMode}`.toLowerCase();
        if (!locHay.includes(locationFilter.toLowerCase())) {
          return false;
        }
      }

      if (workTypeFilter === "Hiring Drive" && !job.isHiringDrive) {
        return false;
      } else if (
        workTypeFilter !== "All Types" &&
        workTypeFilter !== "Hiring Drive" &&
        job.employmentType !== workTypeFilter
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${job.title} ${job.department} ${job.location} ${job.skills.join(" ")} ${
          job.description
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [openJobs, selectedDepartment, locationFilter, workTypeFilter, searchQuery]);

  return (
    <section id="jobs" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A60D1E]">
              Open Positions
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#1F2024] sm:text-3xl">
              Live Roles &amp; Hiring Drives
            </h2>
          </div>
          <p className="font-mono text-xs text-[#52525B]">
            Showing <strong className="text-[#A60D1E]">{filteredJobs.length}</strong> of{" "}
            {openJobs.length} open roles
          </p>
        </motion.div>

        {/* Animated layoutId Department Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {DEPARTMENT_TABS.map((dept) => {
            const isActive = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => onSelectDepartment(dept)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive ? "text-white" : "text-[#52525B] hover:text-[#A60D1E]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="deptFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#A60D1E]"
                  />
                )}
                <span className="relative z-10">{dept}</span>
              </button>
            );
          })}
        </div>

        {/* Job Rows / Cards */}
        <AnimatePresence mode="wait">
          {filteredJobs.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-8 rounded-2xl border border-[#E4E4E7] bg-white p-12 text-center shadow-sm"
            >
              <p className="font-display text-lg font-semibold text-[#1F2024]">
                No open positions match your filters
              </p>
              <p className="mt-1 text-sm text-[#52525B]">
                Adjust your keyword, location, or department filter to view more roles.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-5 rounded-xl bg-[#A60D1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#850A17]"
              >
                Reset All Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedDepartment}-${locationFilter}-${workTypeFilter}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-8 space-y-3.5"
            >
              {filteredJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: idx * 0.05, ease: EASE }}
                  whileHover={{ y: -2 }}
                  onClick={() => onSelectJob(job)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectJob(job);
                    }
                  }}
                  className="group cursor-pointer rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-sm transition-all hover:border-[#A60D1E]/40 hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    {/* Left Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-[#71717A]">
                          {job.id}
                        </span>
                        <span className="rounded-md bg-[#F4F4F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#26262A]">
                          {job.department}
                        </span>
                        {job.isHiringDrive && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#F3C4C9] bg-[#FDF2F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#A60D1E]">
                            <Sparkles className="h-3 w-3 text-[#A60D1E]" />
                            Active Hiring Drive
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-[#1F2024] transition-colors group-hover:text-[#A60D1E] sm:text-xl">
                        {job.title}
                      </h3>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#52525B]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#A60D1E]" />
                          {job.location} • {job.workMode}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-[#26262A]" />
                          {job.employmentType} • {job.experience}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#71717A]">
                          <Clock className="h-3.5 w-3.5" />
                          Posted {job.postedDate}
                        </span>
                      </div>
                    </div>

                    {/* Right Compensation & CTA */}
                    <div className="flex items-center justify-between gap-4 border-t border-[#E4E4E7] pt-3 lg:border-t-0 lg:pt-0">
                      <div className="lg:text-right">
                        <p className="font-mono text-base font-bold text-[#1F2024]">
                          {job.salary}
                        </p>
                        <p className="text-[11px] text-[#71717A]">Annual Compensation</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectJob(job);
                          }}
                          className="rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1F2024] transition-colors hover:border-[#A60D1E]/40 hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
                        >
                          Details
                        </button>
                        <a
                          href="https://forms.gle/SdBzCxdc1FuuMcRG6"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#A60D1E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#850A17]"
                        >
                          Apply
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
