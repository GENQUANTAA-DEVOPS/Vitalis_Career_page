import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export function Navbar() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-0 z-30 w-full border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-[#F3C4C9] bg-[#FDF2F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A60D1E]">
            Careers &amp; Recruitment Portal
          </span>
        </div>

        <nav className="flex items-center gap-2" aria-label="Careers Section Navigation">
          <button
            type="button"
            onClick={() => scrollToSection("jobs")}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#52525B] transition-colors hover:bg-[#FDF2F3] hover:text-[#A60D1E] sm:text-sm"
          >
            Open Roles
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("process")}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#52525B] transition-colors hover:bg-[#FDF2F3] hover:text-[#A60D1E] sm:text-sm"
          >
            Hiring Process
          </button>
          <Link
            to="/careers/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-[#1F2024] transition-colors hover:border-[#A60D1E] hover:text-[#A60D1E]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#A60D1E]" />
            <span>Recruiter Console</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
