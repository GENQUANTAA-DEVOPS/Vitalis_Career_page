import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  MapPin,
  Briefcase,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { JobPosting } from "@/lib/types";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const GOOGLE_FORM_URL = "https://forms.gle/SdBzCxdc1FuuMcRG6";

interface JobApplyDrawerProps {
  job: JobPosting | null;
  onClose: () => void;
}

export function JobApplyDrawer({ job, onClose }: JobApplyDrawerProps) {
  return (
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F2024]/40 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E4E4E7] bg-white shadow-2xl"
          >
            <div className="border-b border-[#E4E4E7] px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#A60D1E]">
                      {job.id}
                    </span>
                    <span className="rounded-md bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-semibold text-[#26262A]">
                      {job.department}
                    </span>
                    {job.track && (
                      <span className="rounded-md border border-[#E4E4E7] bg-white px-2 py-0.5 text-[11px] font-medium text-[#52525B]">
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
                  <h2 className="mt-2 font-display text-xl font-bold text-[#1F2024] sm:text-2xl">
                    {job.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#52525B]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#A60D1E]" />
                      {job.location} ({job.workMode})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5 text-[#26262A]" />
                      {job.employmentType} • {job.experience}
                    </span>
                    <span className="font-mono font-semibold text-[#1F2024]">{job.salary}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-[#71717A] transition-colors hover:bg-zinc-100 hover:text-[#1F2024]"
                  aria-label="Close drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="space-y-6"
              >
                {(job.qualification || job.licensingNote) && (
                  <div className="space-y-2 rounded-2xl border border-[#F3C4C9] bg-[#FDF2F3]/60 p-4">
                    {job.qualification && (
                      <div className="flex items-start gap-2 text-xs">
                        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#A60D1E]" />
                        <div>
                          <span className="font-semibold text-[#1F2024]">Required Qualification: </span>
                          <span className="text-[#52525B]">{job.qualification}</span>
                        </div>
                      </div>
                    )}
                    {job.licensingNote && (
                      <div className="flex items-start gap-2 text-xs">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A60D1E]" />
                        <span className="font-medium text-[#A60D1E]">{job.licensingNote}</span>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-[#71717A]">
                    Role Overview
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {job.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-[#71717A]">
                    Key Responsibilities
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {job.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A60D1E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-[#71717A]">
                    Required Skills
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#E4E4E7] bg-[#F5F5F7] px-3 py-1 font-mono text-xs font-medium text-[#1F2024]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F7] p-4">
                  <h3 className="font-display text-sm font-semibold text-[#1F2024]">
                    Perks &amp; Hiring Drive Highlights
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {job.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-center gap-2 text-xs text-[#52525B]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#A60D1E]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[#71717A]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Posted {job.postedDate}</span>
                  </div>
                </div>

                <motion.a
                  href={GOOGLE_FORM_URL}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#A60D1E] py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#850A17]"
                >
                  Apply Now
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </motion.div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
