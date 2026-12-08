import React from 'react';
import { Clock, Users, ShieldCheck, Layers } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export default function LearningPillars() {
  const pillars = [
    {
      icon: <Clock size={20} />,
      title: 'Intensive 9-Hour Daily Classroom Rhythm',
      desc: 'Each day integrates 2 hours of concepts, 2 hours of technical training, 2 hours of practical labs, 1 hour of workshop, 1 hour of live build, and 1 hour of review.',
    },
    {
      icon: <Users size={20} />,
      title: 'High-Touch Faculty & AI Mentoring (1:10)',
      desc: 'Guided by domain advisors, technical faculty, and project mentors maintaining 1:25 theory, 1:15 lab, and 1:5–10 small-group supervision ratios.',
    },
    {
      icon: <Layers size={20} />,
      title: 'Verified Capstone & Portfolio Deliverables',
      desc: 'Graduates complete architecture specs, working repositories, test reports, evaluation dossiers, live demonstrations, and formal viva assessments.',
    },
    {
      icon: <ShieldCheck size={20} />,
      title: 'Strict Clinical Safety & Data Governance',
      desc: 'Every lab and prototype operates exclusively on synthetic, public, or authorised datasets with explicit non-diagnostic AI and medical IoT guardrails.',
    },
  ];

  return (
    <section className="section section-stone" aria-label="Why Choose VITALIS">
      <div className="container">
        <ScrollReveal className="section-header">
          <div className="section-eyebrow">The Active Classroom &amp; Career Model</div>
          <h2 className="section-title">
            Why Learners Choose VITALIS Classroom Live Training
          </h2>
          <p className="section-desc">
            Inspired by executive case-based pedagogy, our Hyderabad live classroom combines
            structured technical immersion with personalised career guidance, mentoring, interview
            preparation, and placement support.
          </p>
        </ScrollReveal>

        <div className="pillars-grid">
          <ScrollReveal variant="left" delay={60}>
            <figure className="why-vitalis-frame">
              <img
                src="/images/why-choose-vitalis.jpg"
                alt="Why Choose Vitalis: Personalized Career Guidance, Expert Career Mentors, Practical Interview Preparation, Skill Development, and Placement Support"
                className="why-vitalis-img"
              />
            </figure>
          </ScrollReveal>

          <div className="pillar-cards-list">
            {pillars.map((p, idx) => (
              <ScrollReveal key={p.title} variant="right" delay={idx * 90}>
                <div className="pillar-row">
                  <div className="pillar-icon-box" aria-hidden="true">
                    {p.icon}
                  </div>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
