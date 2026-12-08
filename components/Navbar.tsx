"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Vitalis Crimson & Charcoal Logo + Careers badge */}
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/vitalis-brand-logo.jpg"
            alt="Vitalis — HR, Placement, Career Development"
            width={168}
            height={56}
            priority
            className="h-10 w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.02] sm:h-11"
          />
          <span className="hidden rounded-full border border-[#F3C4C9] bg-[#FDF2F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A60D1E] sm:inline-flex">
            Careers
          </span>
        </Link>

        {/* Right: Anchor links */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Careers Navigation">
          <button
            type="button"
            onClick={() => scrollToSection("jobs")}
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#52525B] transition-colors hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
          >
            Open Roles
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("process")}
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#52525B] transition-colors hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
          >
            Our Hiring Process
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#1F2024] md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E4E4E7] bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              <button
                type="button"
                onClick={() => scrollToSection("jobs")}
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#52525B] hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
              >
                Open Roles
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("process")}
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#52525B] hover:bg-[#FDF2F3] hover:text-[#A60D1E]"
              >
                Our Hiring Process
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
