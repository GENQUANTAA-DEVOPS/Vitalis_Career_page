"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Image
              src="/vitalis-brand-logo.jpg"
              alt="Vitalis — HR, Placement, Career Development"
              width={168}
              height={56}
              className="h-10 w-auto object-contain mix-blend-multiply"
            />
            <p className="mt-3 text-xs leading-relaxed text-[#52525B]">
              Building autonomous recruitment and clinical AI infrastructure across Hyderabad and
              remote engineering hubs.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs font-medium text-[#1F2024]">
              <MapPin className="h-3.5 w-3.5 text-[#A60D1E]" />
              <span>Hyderabad &amp; Remote</span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A60D1E]">
              Careers Portal
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#52525B]">
              <li>
                <Link href="/#jobs" className="hover:text-[#A60D1E]">
                  Open Roles
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-[#A60D1E]">
                  Our Hiring Process
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A60D1E]">
              Vitalis Recruitment Stack
            </h3>
            <div className="mt-3 rounded-2xl border border-[#E4E4E7] bg-white p-4 text-xs leading-relaxed text-[#52525B]">
              <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#1F2024]">
                <ShieldCheck className="h-4 w-4 text-[#A60D1E]" />
                <span>DPDP Compliant &amp; Transparent</span>
              </div>
              Powered by Vitalis HR OS, HRMS, CRM, GTM Engine, and opt-in AI Calling Agent voice
              screening.
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#E4E4E7] pt-6 text-xs text-[#71717A] sm:flex-row">
          <p>© {new Date().getFullYear()} Vitalis Workforce. All rights reserved.</p>
          <p className="font-mono">HR OS • HRMS • CRM • GTM • AI Calling Agent</p>
        </div>
      </div>
    </footer>
  );
}
