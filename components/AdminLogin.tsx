"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, AlertCircle } from "lucide-react";
import { useJobs } from "@/context/JobsContext";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AdminLogin() {
  const { loginAdmin } = useJobs();
  const [email, setEmail] = useState("admin@vitalis.com");
  const [password, setPassword] = useState("vitalis2026");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(email, password);
    if (!ok) {
      setError("Invalid credentials. Use admin@vitalis.com / vitalis2026 for demo access.");
    } else {
      setError(null);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="w-full max-w-md"
      >
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] transition-colors hover:text-[#A60D1E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Vitalis Careers
        </Link>

        <div className="rounded-2xl border border-[#E4E4E7] bg-white p-7 shadow-md sm:p-8">
          <div className="border-b border-[#E4E4E7] pb-5">
            <Image
              src="/vitalis-brand-logo.jpg"
              alt="Vitalis — HR, Placement, Career Development"
              width={168}
              height={56}
              priority
              className="h-11 w-auto object-contain mix-blend-multiply"
            />
            <h1 className="mt-4 font-display text-xl font-bold text-[#1F2024]">
              Admin Portal Sign In
            </h1>
            <p className="mt-0.5 text-xs text-[#52525B]">
              Manage job postings, HR OS pipelines &amp; AI Calling Agent screens.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                Admin Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1F2024] outline-none transition-colors focus:border-[#A60D1E] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#52525B]">
                Password
              </label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] px-3.5 py-2.5 font-mono text-sm text-[#1F2024] outline-none transition-colors focus:border-[#A60D1E] focus:bg-white"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="rounded-xl border border-[#F3C4C9] bg-[#FDF2F3] p-3 text-[11px] text-[#52525B]">
              <div className="flex items-center gap-1.5 font-semibold text-[#A60D1E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Demo Credentials Pre-filled
              </div>
              <p className="mt-1 font-mono text-[#1F2024]">
                admin@vitalis.com / vitalis2026
              </p>
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-[#A60D1E] py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#850A17]"
            >
              Sign In to Admin Console
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
