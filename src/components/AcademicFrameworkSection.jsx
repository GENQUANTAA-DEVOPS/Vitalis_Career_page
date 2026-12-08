import React, { useState } from 'react';
import {
  Clock,
  ShieldCheck,
  Users,
  ClipboardCheck,
  Award,
  AlertTriangle,
  BarChart3,
} from 'lucide-react';
import {
  DAILY_TIMETABLE,
  TIMETABLE_NOTE,
  ACADEMIC_POLICIES,
  QUALITY_ASSURANCE,
  PROGRAMMES,
} from '../data/curriculumData';
import { ScrollReveal } from './ScrollReveal';

const SESSION_COLORS = ['#a51c30', '#192436', '#0f626c', '#c29338', '#5b4b8a', '#68707c'];

export default function AcademicFrameworkSection() {
  const [certProgrammeId, setCertProgrammeId] = useState(1);
  const certProg = PROGRAMMES.find((p) => p.id === certProgrammeId) || PROGRAMMES[0];

  return (
    <>
      <section id="timetable" className="section">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">Section A • Pedagogical Rhythm</div>
            <h2 className="section-title">9-Hour Daily Academic Timetable</h2>
            <p className="section-desc">
              Every classroom cohort follows six structured daily academic sessions designed to
              balance theoretical rigour, guided coding labs, hands-on workshops, live project builds,
              and assessment review.
            </p>
          </ScrollReveal>

          <div className="timetable-visual-grid">
            {DAILY_TIMETABLE.map((row, idx) => (
              <ScrollReveal
                key={row.session}
                variant="up"
                delay={(idx % 3) * 80}
                className="session-block-card"
                style={{ borderTopColor: SESSION_COLORS[idx] }}
              >
                <div className="session-card-head">
                  <span className="session-pill">Session 0{row.session}</span>
                  <span className="session-hours-badge">{row.duration}</span>
                </div>
                <h3 className="session-title">{row.activity}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--hbs-slate)' }}>
                  Accounts for <strong>{Math.round((row.hours / 9) * 100)}%</strong> of the 9-hour
                  daily scheduled curriculum load.
                </p>
              </ScrollReveal>
            ))}
          </div>

          <div className="timetable-summary-banner">
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#f4d38a',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}
              >
                <Clock size={14} /> Daily Allocation Across 9 Scheduled Hours
              </div>
              <h3 style={{ color: '#ffffff', fontSize: '1.35rem', marginBottom: 8 }}>
                67% Applied Technical Training, Labs, Workshops &amp; Live Builds
              </h3>
              <div className="hour-bar-track" aria-label="9-hour daily session split">
                {DAILY_TIMETABLE.map((row, idx) => (
                  <div
                    key={row.session}
                    title={`Session ${row.session}: ${row.activity} (${row.duration})`}
                    style={{
                      width: `${(row.hours / 9) * 100}%`,
                      background: SESSION_COLORS[idx],
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: '0.78rem', color: '#d2d8e2' }}>
                {DAILY_TIMETABLE.map((row, idx) => (
                  <span key={row.session} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: 2,
                        background: SESSION_COLORS[idx],
                      }}
                    />
                    S{row.session}: {row.duration}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: 6,
                padding: '18px 20px',
                fontSize: '0.86rem',
                lineHeight: 1.65,
                color: '#e5e9f0',
              }}
            >
              <strong style={{ color: '#f4d38a', display: 'block', marginBottom: 4 }}>
                Breaks &amp; Learner Support Policy
              </strong>
              {TIMETABLE_NOTE}
            </div>
          </div>

          <div className="editorial-photo-stack" style={{ marginTop: 28 }}>
            <figure className="editorial-photo-frame" style={{ margin: 0 }}>
              <img
                src="/images/classroom-immersion.jpg"
                alt="Instructor mentoring graduate learners in classroom technical workshop"
                style={{ maxHeight: 340 }}
              />
              <figcaption className="photo-caption-pill">
                <strong>Classroom Live Labs • Session 2 &amp; 3</strong>
                Instructor-led technical training and 1:15 practical laboratory supervision
              </figcaption>
            </figure>

            <figure className="editorial-photo-frame" style={{ margin: 0 }}>
              <img
                src="/images/capstone-systems.jpg"
                alt="Medical IoT microcontroller prototype and healthcare telemetry dashboard"
                style={{ maxHeight: 340 }}
              />
              <figcaption className="photo-caption-pill">
                <strong>Workshops &amp; Live Builds • Session 4 &amp; 5</strong>
                Applied FHIR sandboxes, analytics dashboards &amp; medical IoT prototypes
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="quality" className="section section-stone">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Section B • Institutional Delivery &amp; QA</div>
            <h2 className="section-title">Faculty Model, Supervision Ratios &amp; Academic KPIs</h2>
            <p className="section-desc">
              Structured academic governance combining domain advisors, technical faculty, code
              mentors, and low laboratory faculty-to-student ratios.
            </p>
          </div>

          <div className="qa-grid">
            <div className="qa-card">
              <h3>
                <Users size={19} color="#a51c30" /> Recommended Faculty Model
              </h3>
              <div style={{ display: 'grid', gap: 12 }}>
                {QUALITY_ASSURANCE.facultyModel.map((item) => (
                  <div
                    key={item.role}
                    style={{
                      paddingBottom: 10,
                      borderBottom: '1px solid var(--hbs-border)',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--hbs-ink)' }}>
                      {item.role}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--hbs-slate)' }}>
                      {item.responsibility}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="qa-card">
              <h3>
                <BarChart3 size={19} color="#a51c30" /> Suggested Faculty-to-Student Ratios
              </h3>
              <div className="ratio-grid" style={{ marginBottom: 20 }}>
                {QUALITY_ASSURANCE.ratios.map((r) => (
                  <div key={r.activity} className="ratio-box">
                    <div className="ratio-number">{r.ratio}</div>
                    <div className="ratio-label">{r.activity}</div>
                  </div>
                ))}
              </div>

              <h4
                style={{
                  fontSize: '0.82rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: 'var(--hbs-navy)',
                  marginBottom: 10,
                }}
              >
                Common Student Deliverables
              </h4>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  fontSize: '0.86rem',
                  color: 'var(--hbs-slate)',
                  display: 'grid',
                  gap: 5,
                }}
              >
                {QUALITY_ASSURANCE.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="qa-card" style={{ gridColumn: '1 / -1' }}>
              <h3>
                <ClipboardCheck size={19} color="#a51c30" /> Recommended Academic Key Performance
                Indicators (KPIs)
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: 12,
                }}
              >
                {QUALITY_ASSURANCE.kpis.map((kpi, idx) => (
                  <div
                    key={kpi}
                    style={{
                      background: 'var(--hbs-warm)',
                      border: '1px solid var(--hbs-border)',
                      borderLeft: '3px solid var(--hbs-teal)',
                      padding: '13px 15px',
                      borderRadius: 4,
                      fontSize: '0.86rem',
                      fontWeight: 500,
                      color: 'var(--hbs-charcoal)',
                    }}
                  >
                    <span style={{ color: 'var(--hbs-teal)', fontWeight: 700, marginRight: 6 }}>
                      0{idx + 1}.
                    </span>
                    {kpi}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="policies" className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Credential Integrity &amp; Academic Policies</div>
            <h2 className="section-title">Certificate Preview, Safety Boundaries &amp; Policies</h2>
            <p className="section-desc">
              Preview how the Certificate of Completion specifies exact hours and status, alongside
              VITALIS governance rules on attendance, data privacy, and prototype boundaries.
            </p>
          </div>

          <ScrollReveal variant="up" className="certificate-showcase" style={{ marginBottom: 36 }}>
            <div key={certProg.id} className="certificate-frame animate-in" aria-label="Sample VITALIS Certificate Layout">
              <img
                src="/images/vitalis-logo.jpg"
                alt="Vitalis Career Development"
                className="cert-logo-img"
              />
              <div className="cert-heading">Certificate of Completion</div>
              <div className="cert-programme-name">in {certProg.title}</div>
              <p className="cert-body">
                Issued upon completing <strong>{certProg.durationDays} Days</strong> (
                <strong>{certProg.scheduledHours} Scheduled Academic Hours</strong>), achieving at
                least 50% overall assessment score, ≥80% attendance, and passing mandatory capstone
                evaluation.
              </p>
              <div className="cert-meta-strip">
                <span>HYDERABAD • LIVE TRAINING</span>
                <span>{certProg.tierBadge.toUpperCase()}</span>
                <span>CAPSTONE VERIFIED</span>
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  color: 'var(--hbs-crimson)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 8,
                }}
              >
                <Award size={15} /> Interactive Credential Preview
              </div>
              <h3 style={{ fontSize: '1.52rem', marginBottom: 10 }}>
                Accurate Academic Credentialing
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--hbs-slate)', lineHeight: 1.68, marginBottom: 16 }}>
                {QUALITY_ASSURANCE.certificateWording}
              </p>

              <label
                htmlFor="cert-select"
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'var(--hbs-navy)',
                  marginBottom: 6,
                }}
              >
                Preview Certificate For Programme:
              </label>
              <select
                id="cert-select"
                className="sort-select"
                style={{ width: '100%' }}
                value={certProgrammeId}
                onChange={(e) => setCertProgrammeId(Number(e.target.value))}
              >
                {PROGRAMMES.map((p) => (
                  <option key={p.id} value={p.id}>
                    0{p.id}. {p.title} ({p.durationDays}d / {p.scheduledHours}h)
                  </option>
                ))}
              </select>
            </div>
          </ScrollReveal>

          <div className="policies-grid">
            {ACADEMIC_POLICIES.map((pol, idx) => (
              <ScrollReveal key={pol.id} variant="up" delay={(idx % 2) * 70} className="policy-card">
                <h4>
                  <ShieldCheck size={16} color="#a51c30" />
                  {pol.title}
                </h4>
                <p>{pol.detail}</p>
              </ScrollReveal>
            ))}
          </div>

          <div className="implementation-banner">
            <h4
              style={{
                margin: '0 0 6px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.96rem',
                color: '#7a520b',
              }}
            >
              <AlertTriangle size={16} />
              Implementation &amp; Fee Transparency Note
            </h4>
            <p style={{ fontSize: '0.88rem', color: '#4d3a15', lineHeight: 1.62 }}>
              {QUALITY_ASSURANCE.implementationNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
