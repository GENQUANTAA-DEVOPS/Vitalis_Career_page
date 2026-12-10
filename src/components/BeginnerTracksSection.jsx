import React from 'react';
import { Calendar, CheckCircle2, Clock, Sparkles, ArrowRight } from 'lucide-react';
import {
  BEGINNER_TRACK_META,
  BEGINNER_COURSES,
  INITIAL_REGISTRATION_FEE_INR,
} from '../data/curriculumData';
import { ScrollReveal } from './ScrollReveal';

export default function BeginnerTracksSection({ onPreRegister }) {
  return (
    <section
      id="beginner-tracks"
      className="section"
      style={{ borderTop: '1px solid var(--hbs-border)' }}
      aria-label="Beginner Level Healthcare Technology Courses"
    >
      <div className="container">
        <ScrollReveal className="section-header" style={{ maxWidth: 880 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
            <span className="tier-pill" style={{ background: '#a51c30', color: '#ffffff' }}>
              <Calendar size={12} style={{ marginRight: 5, verticalAlign: '-1px' }} />
              {BEGINNER_TRACK_META.badge}
            </span>
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>
              {BEGINNER_TRACK_META.brand} • {BEGINNER_TRACK_META.shortLabel}
            </span>
          </div>
          <h2 className="section-title">{BEGINNER_TRACK_META.title}</h2>
          <p className="section-desc">
            Ultra short term 5-day (45-hour) intensive beginner-level courses designed for
            students, freshers, and aspiring healthcare technology professionals starting from
            scratch.
          </p>
        </ScrollReveal>

        <div className="beginner-highlights-grid">
          {BEGINNER_TRACK_META.highlights.map((item, idx) => (
            <ScrollReveal
              key={item}
              variant="up"
              delay={idx * 65}
              className="beginner-highlight-card"
            >
              <CheckCircle2 size={18} color="#0f626c" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{item}</span>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="up" delay={80} className="beginner-table-card">
          <div className="beginner-table-headbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={16} color="#f4d38a" />
              <strong>
                {BEGINNER_TRACK_META.brand} — Ultra Short Term Courses (5 Days / 45 Hours)
              </strong>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#f4d38a', fontWeight: 600 }}>
              <Clock size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
              9 Hours / Day • {BEGINNER_TRACK_META.badge}
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="hbs-table beginner-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>S.No.</th>
                  <th>Course Name</th>
                  <th>Duration</th>
                  <th>Hours</th>
                  <th>Course Fee</th>
                  <th>GST 18%</th>
                  <th>Total Fee</th>
                  <th style={{ textAlign: 'right' }}>Enrollment</th>
                </tr>
              </thead>
              <tbody>
                {BEGINNER_COURSES.map((course) => (
                  <tr key={course.id}>
                    <td style={{ fontWeight: 700, color: '#68707c' }}>0{course.sno}</td>
                    <td style={{ fontWeight: 700, color: '#12151a' }}>{course.title}</td>
                    <td>{course.durationLabel}</td>
                    <td>{course.hours}</td>
                    <td>{course.courseFeeFormatted}</td>
                    <td>{course.gstFormatted}</td>
                    <td style={{ fontWeight: 700, color: '#a51c30' }}>{course.totalFeeFormatted}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn-crimson btn-sm"
                        onClick={() =>
                          onPreRegister({
                            id: course.id,
                            title: `${course.title} (Ultra Short Term • 5 Days)`,
                            durationDays: course.durationDays,
                            feeFormatted: course.courseFeeFormatted,
                            totalFeeFormatted: course.totalFeeFormatted,
                            isBeginner: true,
                          })
                        }
                      >
                        Pre-Register (₹{INITIAL_REGISTRATION_FEE_INR})
                        <ArrowRight size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        <p className="beginner-footnote">{BEGINNER_TRACK_META.footnote}</p>
      </div>
    </section>
  );
}
