import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Briefcase, Sparkles } from "lucide-react";
import {
  Department,
  EmploymentType,
  JobPosting,
  RecruitmentTrack,
  WorkMode,
} from "@/lib/types";
import { useJobs } from "@/context/JobsContext";

const DEPARTMENTS: Department[] = [
  "Medical & Doctors",
  "Nursing Workforce",
  "Diagnostics & Lab",
  "Pharmacy",
  "Clinic & Hospital Ops",
  "Healthcare AI & Tech",
  "Home & Support Care",
];

const TRACKS: RecruitmentTrack[] = [
  "CuraQuantis Clinics",
  "CuraQuantis AI & Tech",
  "Partner Hospitals",
  "Vitalis Graduate Pipeline",
];

const WORK_MODES: WorkMode[] = ["Hybrid", "On-site", "Remote"];
const EMPLOYMENT_TYPES: EmploymentType[] = ["Full-time", "Internship", "Contract"];

interface PostJobModalProps {
  isOpen: boolean;
  editingJob: JobPosting | null;
  onClose: () => void;
  onSaved?: (message: string) => void;
}

export function PostJobModal({ isOpen, editingJob, onClose, onSaved }: PostJobModalProps) {
  const { createJob, updateJob } = useJobs();

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState<Department>("Healthcare AI & Tech");
  const [track, setTrack] = useState<RecruitmentTrack>("CuraQuantis Clinics");
  const [qualification, setQualification] = useState("");
  const [location, setLocation] = useState("Hyderabad");
  const [workMode, setWorkMode] = useState<WorkMode>("Hybrid");
  const [employmentType, setEmploymentType] = useState<EmploymentType>("Full-time");
  const [salary, setSalary] = useState("₹8–12 LPA");
  const [experience, setExperience] = useState("0–2 Years");
  const [isHiringDrive, setIsHiringDrive] = useState(true);
  const [skillsInput, setSkillsInput] = useState("Python, HL7 FHIR, Clinical NLP");
  const [description, setDescription] = useState("");
  const [responsibilitiesInput, setResponsibilitiesInput] = useState("");

  useEffect(() => {
    if (editingJob) {
      setTitle(editingJob.title);
      setDepartment(editingJob.department);
      setTrack(editingJob.track || "CuraQuantis Clinics");
      setQualification(editingJob.qualification || "");
      setLocation(editingJob.location);
      setWorkMode(editingJob.workMode);
      setEmploymentType(editingJob.employmentType);
      setSalary(editingJob.salary);
      setExperience(editingJob.experience);
      setIsHiringDrive(editingJob.isHiringDrive);
      setSkillsInput(editingJob.skills.join(", "));
      setDescription(editingJob.description);
      setResponsibilitiesInput(editingJob.responsibilities.join("\n"));
    } else {
      setTitle("");
      setDepartment("Healthcare AI & Tech");
      setTrack("CuraQuantis Clinics");
      setQualification("");
      setLocation("Hyderabad");
      setWorkMode("Hybrid");
      setEmploymentType("Full-time");
      setSalary("₹8–12 LPA");
      setExperience("0–2 Years");
      setIsHiringDrive(true);
      setSkillsInput("Python, HL7 FHIR, Clinical NLP");
      setDescription("");
      setResponsibilitiesInput("");
    }
  }, [editingJob, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const skills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const responsibilities = responsibilitiesInput
      .split("\n")
      .map((r) => r.trim())
      .filter(Boolean);

    if (editingJob) {
      updateJob(editingJob.id, {
        title: title.trim(),
        department,
        track,
        qualification: qualification.trim() || editingJob.qualification,
        location: location.trim() || "Hyderabad",
        workMode,
        employmentType,
        salary: salary.trim() || "₹8–12 LPA",
        experience: experience.trim() || "0–2 Years",
        isHiringDrive,
        skills: skills.length > 0 ? skills : editingJob.skills,
        description: description.trim() || editingJob.description,
        responsibilities:
          responsibilities.length > 0 ? responsibilities : editingJob.responsibilities,
      });
      onSaved?.(`Updated "${title.trim()}" and synced to live Careers page.`);
    } else {
      const created = createJob({
        title,
        department,
        track,
        qualification,
        location,
        workMode,
        employmentType,
        salary,
        experience,
        isHiringDrive,
        skills,
        description:
          description.trim() ||
          `Join Vitalis Workforce's ${department} division to support CuraQuantis & partner healthcare institutions.`,
        responsibilities,
      });
      onSaved?.(`Published "${created.title}" (${created.id}) to live Careers page.`);
    }

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F2024]/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between border-b border-[#E4E4E7] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F3] text-[#A60D1E]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1F2024]">
                    {editingJob ? `Edit Job • ${editingJob.id}` : "Post New Job Opening"}
                  </h2>
                  <p className="text-xs text-[#52525B]">
                    Changes sync immediately to the public Vitalis Careers page.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-[#71717A] hover:bg-zinc-100 hover:text-[#1F2024]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Job Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., General Physician / AI Engineer"
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as Department)}
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Sourcing Track
                  </label>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value as RecruitmentTrack)}
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  >
                    {TRACKS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Required Qualification
                  </label>
                  <input
                    type="text"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="e.g., MBBS / B.Sc. Nursing / B.Tech CSE"
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Hyderabad"
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Work Mode
                  </label>
                  <select
                    value={workMode}
                    onChange={(e) => setWorkMode(e.target.value as WorkMode)}
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  >
                    {WORK_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Employment Type
                  </label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  >
                    {EMPLOYMENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="₹8–12 LPA"
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 font-mono text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                    Experience Required
                  </label>
                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="0–2 Years"
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                  Required Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="Python, FastAPI, HL7 FHIR, TypeScript"
                  className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                  Job Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the role impact, clinical/engineering context, and team goals..."
                  className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                  Key Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={responsibilitiesInput}
                  onChange={(e) => setResponsibilitiesInput(e.target.value)}
                  placeholder={"Conduct OPD consultations\nMaintain accurate EHR documentation"}
                  className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none focus:border-[#A60D1E] focus:bg-white"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#F3C4C9] bg-[#FDF2F3]/80 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#A60D1E]" />
                  <div>
                    <p className="text-xs font-semibold text-[#A60D1E]">
                      Mark as Active Hiring Drive
                    </p>
                    <p className="text-[11px] text-[#52525B]">
                      Highlights role on the Careers portal with fast-track AI voice screening.
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isHiringDrive}
                  onChange={(e) => setIsHiringDrive(e.target.checked)}
                  className="h-4 w-4 accent-[#A60D1E]"
                />
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#E4E4E7] px-4 py-2.5 text-sm font-medium text-[#52525B] hover:bg-zinc-50"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="rounded-xl bg-[#A60D1E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#850A17]"
                >
                  {editingJob ? "Save Changes" : "Publish Job"}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
