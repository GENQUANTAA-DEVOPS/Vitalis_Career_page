"use client";

import React from "react";
import { motion } from "framer-motion";
import { Inbox, PhoneCall, Users, FileCheck2 } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STEPS = [
  {
    step: "01",
    title: "Application Received",
    subtext: "Logged in Vitalis HR OS & CRM",
    icon: Inbox,
  },
  {
    step: "02",
    title: "Instant Screening",
    subtext: "Automated AI Calling Agent",
    icon: PhoneCall,
  },
  {
    step: "03",
    title: "Technical & Team Review",
    subtext: "Direct Hiring Manager Interview",
    icon: Users,
  },
  {
    step: "04",
    title: "Seamless Onboarding",
    subtext: "Digital Offer & KYC via Vitalis HRMS",
    icon: FileCheck2,
  },
];

export function HiringProcess() {
  return (
    <section id="process" className="border-t border-[#E4E4E7] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: EASE }}
          className="text-center"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A60D1E]">
            Powered by Vitalis Stack
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#1F2024] sm:text-3xl">
            How We Hire
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#52525B]">
            Four transparent milestones from application submission to Day-1 onboarding.
          </p>
        </motion.div>

        <div className="relative mt-10">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="absolute left-12 right-12 top-10 hidden h-0.5 bg-[#E4E4E7] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#A60D1E] via-[#26262A] to-[#A60D1E]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE }}
                  className="relative flex flex-col items-start rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 shadow-sm lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F3C4C9] bg-white text-[#A60D1E] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-3 font-mono text-[11px] font-semibold text-[#A60D1E]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#1F2024]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    {item.subtext}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
