import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Clock,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  ChevronDown,
} from "lucide-react";
import { Department, JobPosting, RecruitmentTrack } from "@/lib/types";
import { useJobs } from "@/context/JobsContext";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const GOOGLE_FORM_URL = "https://forms.gle/SdBzCxdc1FuuMcRG6";

export type DepartmentFilter = "All Departments" | Department;
export type TrackFilter = "All Programs" | RecruitmentTrack;

const DEPARTMENT_TABS: DepartmentFilter[] = [
  "All Departments",
  "Medical & Doctors",
  "Nursing Workforce",
  "Diagnostics & Lab",
  "Pharmacy",
  "Clinic & Hospital Ops",
  "Healthcare AI & Tech",
  "Home & Support Care",
];

const TRACK_TABS: TrackFilter[] = [
  "All Programs",
  "CuraQuantis Clinics",
  "CuraQuantis AI & Tech",
  "Partner Hospitals",
  "Vitalis Graduate Pipeline",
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
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>("All Programs");
  const [showAll, setShowAll] = useState(false);

  const openJobs = useMemo(() => jobs.filter((job) => job.status === "Open"), [jobs]);

  const filteredJobs = useMemo(() => {
    return openJobs.filter((job) => {
      if (selectedDepartment !== "All Departments" && job.department !== selectedDepartment) {
        return false;
      }

      if (selectedTrack !== "All Programs" && job.track !== selectedTrack) {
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
        const hay = `${job.title} ${job.department} ${job.track || ""} ${
          job.qualification || ""
        } ${job.location} ${job.skills.join(" ")} ${job.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [openJobs, selectedDepartment, selectedTrack, locationFilter, workTypeFilter, searchQuery]);

  const hasActiveFilter =
    selectedDepartment !== "All Departments" ||
    selectedTrack !== "All Programs" ||
    locationFilter !== "All Locations" ||
    workTypeFilter !== "All Types" ||
    Boolean(searchQuery.trim());

  const visibleJobs =
    showAll || hasActiveFilter ? filteredJobs : filteredJobs.slice(0, 10);

  return (
    <section id="jobs" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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

        {/* Department Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {DEPARTMENT_TABS.map((dept) => {
            const isActive = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => onSelectDepartment(dept)}
                className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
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

        {/* Recruitment Track Filter Strip */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-[#E4E4E7] pb-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
            Sourcing Track:
          </span>
          {TRACK_TABS.map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#1F2024] bg-[#1F2024] text-white"
                    : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A60D1E]/40 hover:text-[#A60D1E]"
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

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
                Adjust your keyword, location, department, or track filter to view more roles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack("All Programs");
                  onResetFilters();
                }}
                className="mt-5 rounded-xl bg-[#A60D1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#850A17]"
              >
                Reset All Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedDepartment}-${selectedTrack}-${locationFilter}-${workTypeFilter}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-8 space-y-3.5"
            >
              {visibleJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3), ease: EASE }}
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
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-[#71717A]">
                          {job.id}
                        </span>
                        <span className="rounded-md bg-[#F4F4F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#26262A]">
                          {job.department}
                        </span>
                        {job.track && (
                          <span className="rounded-md border border-[#E4E4E7] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#52525B]">
                            {job.track}
                          </span>
                        )}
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

                      {job.qualification && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#52525B]">
                          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#A60D1E]" />
                          <span>{job.qualification}</span>
                        </p>
                      )}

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
                          href={GOOGLE_FORM_URL}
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

              {!hasActiveFilter && filteredJobs.length > 10 && !showAll && (
                <div className="pt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4E7] bg-white px-6 py-3 text-sm font-semibold text-[#1F2024] shadow-sm transition-colors hover:border-[#A60D1E]/40 hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
                  >
                    Show All {filteredJobs.length} Open Roles
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
