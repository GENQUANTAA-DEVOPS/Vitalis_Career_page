"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Briefcase } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  locationFilter: string;
  onLocationChange: (value: string) => void;
  workTypeFilter: string;
  onWorkTypeChange: (value: string) => void;
}

export function Hero({
  searchQuery,
  onSearchChange,
  locationFilter,
  onLocationChange,
  workTypeFilter,
  onWorkTypeChange,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E4E4E7] bg-white pb-14 pt-14 sm:pb-20 sm:pt-20">
      {/* Subtle architectural grid with warm crimson tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#A60D1E0C_1px,transparent_1px),linear-gradient(to_bottom,#A60D1E0C_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-[#FDF2F3] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#F3C4C9] bg-[#FDF2F3] px-4 py-1.5 text-xs font-semibold text-[#A60D1E] shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A60D1E] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#A60D1E]" />
            </span>
            <span>We&apos;re Hiring • Hyderabad &amp; Remote</span>
          </motion.div>

          {/* Headline — high-contrast Charcoal & Crimson Red */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-[#1F2024] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            Build the Future of{" "}
            <span className="text-[#A60D1E] underline decoration-[#A60D1E]/35 decoration-4 underline-offset-8">
              Healthcare &amp; AI
            </span>{" "}
            at Vitalis.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg"
          >
            Explore open roles and active hiring drives. Fast, transparent applications powered by
            our internal AI Calling Agent and HR OS.
          </motion.p>
        </div>

        {/* Floating Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18, ease: EASE }}
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[#E4E4E7] bg-white p-2.5 shadow-md"
        >
          <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:items-center">
            {/* Search Input */}
            <div className="flex items-center gap-2.5 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 md:col-span-6">
              <Search className="h-4 w-4 shrink-0 text-[#A60D1E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by role, skill, or keyword..."
                aria-label="Search roles"
                className="w-full bg-transparent text-sm text-[#1F2024] placeholder:text-[#71717A] focus:outline-none"
              />
            </div>

            {/* Location Dropdown */}
            <div className="flex items-center gap-2 rounded-xl bg-[#F5F5F7] px-3 py-2.5 md:col-span-3">
              <MapPin className="h-4 w-4 shrink-0 text-[#A60D1E]" />
              <select
                value={locationFilter}
                onChange={(e) => onLocationChange(e.target.value)}
                aria-label="Filter by location"
                className="w-full bg-transparent text-sm text-[#1F2024] focus:outline-none"
              >
                <option value="All Locations">All Locations</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            {/* Work Type Dropdown */}
            <div className="flex items-center gap-2 rounded-xl bg-[#F5F5F7] px-3 py-2.5 md:col-span-3">
              <Briefcase className="h-4 w-4 shrink-0 text-[#26262A]" />
              <select
                value={workTypeFilter}
                onChange={(e) => onWorkTypeChange(e.target.value)}
                aria-label="Filter by work type"
                className="w-full bg-transparent text-sm text-[#1F2024] focus:outline-none"
              >
                <option value="All Types">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Hiring Drive">Hiring Drive</option>
              </select>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
