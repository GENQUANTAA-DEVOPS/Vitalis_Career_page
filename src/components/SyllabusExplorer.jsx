import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Wrench,
  Briefcase,
  CheckCircle2,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { REAL_TOOL_LOGOS } from '../data/curriculumData';

const findMatchingToolLogo = (toolLabel) => {
  const lower = toolLabel.toLowerCase();
  const matchers = [
    ['python', '/images/tools/python.png'],
    ['pandas', '/images/tools/pandas.png'],
    ['numpy', '/images/tools/numpy.png'],
    ['matplotlib', '/images/tools/matplotlib.png'],
    ['scikit-learn', '/images/tools/scikit-learn.png'],
    ['tensorflow', '/images/tools/tensorflow.png'],
    ['streamlit', '/images/tools/streamlit.png'],
    ['aws', '/images/tools/aws.png'],
    ['gcp', '/images/tools/google-cloud.png'],
    ['deep-learning', '/images/tools/keras.png'],
    ['llm', '/images/tools/hugging-face.png'],
  ];
  const hit = matchers.find(([key]) => lower.includes(key));
  if (hit) return hit[1];
  const direct = REAL_TOOL_LOGOS.find((t) => lower.includes(t.name.toLowerCase()));
  return direct ? direct.src : null;
};

const SEGMENT_COLORS = ['#a51c30', '#192436', '#0f626c', '#c29338', '#5b4b8a', '#68707c'];

function AssessmentDonut({ items }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let offsetAccumulator = 0;

  return (
    <svg width="156" height="156" viewBox="0 0 156 156" aria-label="Assessment weight chart">
      <g transform="rotate(-90 78 78)">
        {items.map((item, idx) => {
          const dashLength = (item.weight / 100) * circumference;
          const dashArray = `${dashLength} ${circumference - dashLength}`;
          const dashOffset = -offsetAccumulator;
          offsetAccumulator += dashLength;
          return (
            <circle
              key={item.label}
              cx="78"
              cy="78"
              r={radius}
              fill="transparent"
              stroke={SEGMENT_COLORS[idx % SEGMENT_COLORS.length]}
              strokeWidth="22"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
            />
          );
        })}
      </g>
      <text
        x="78"
        y="74"
        textAnchor="middle"
        fontFamily="Source Serif 4, Georgia, serif"
        fontSize="20"
        fontWeight="700"
        fill="#12151a"
      >
        50%
      </text>
      <text
        x="78"
        y="93"
        textAnchor="middle"
        fontFamily="IBM Plex Sans, sans-serif"
        fontSize="10"
        fontWeight="600"
        fill="#68707c"
      >
        MIN PASS
      </text>
    </svg>
  );
}

export default function SyllabusExplorer({
  programmes,
  selectedId,
  onSelectId,
  onOpenInquiry,
}) {
  const activeProgramme = programmes.find((p) => p.id === selectedId) || programmes[0];
  const [expandedModules, setExpandedModules] = useState([0, 1]);
  const [activeTab, setActiveTab] = useState('curriculum');
  const [highlightedModule, setHighlightedModule] = useState(0);

  useEffect(() => {
    setExpandedModules([0, 1]);
    setHighlightedModule(0);
  }, [activeProgramme.id]);

  const toggleModule = (idx) => {
    setHighlightedModule(idx);
    setExpandedModules((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const focusModuleFromTimeline = (idx) => {
    setActiveTab('curriculum');
    setHighlightedModule(idx);
    setExpandedModules((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const allExpanded = expandedModules.length === activeProgramme.modules.length;
  const toggleExpandAll = () => {
    setExpandedModules(allExpanded ? [] : activeProgramme.modules.map((_, i) => i));
  };

  const totalModuleDays = activeProgramme.modules.reduce((acc, m) => acc + m.days, 0);

  return (
    <section id="syllabus" className="section section-stone">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Interactive Curriculum Deep-Dive</div>
          <h2 className="section-title">Module-by-Module Syllabus &amp; Capstone Explorer</h2>
          <p className="section-desc">
            Inspect proportional day-by-day pacing, practical laboratories, expected deliverables,
            technical stack, and assessment weighting across all 9 VITALIS programmes.
          </p>
        </div>

        <div className="explorer-shell">
          <aside className="explorer-sidebar" aria-label="Programme Index">
            <div className="explorer-sidebar-header">9 Programmes • Select to Inspect</div>
            <div className="explorer-list">
              {programmes.map((prog) => (
                <button
                  key={prog.id}
                  type="button"
                  className={`explorer-list-btn ${prog.id === activeProgramme.id ? 'active' : ''}`}
                  onClick={() => onSelectId(prog.id)}
                >
                  <div className="explorer-btn-title">
                    {prog.id}. {prog.shortTitle}
                  </div>
                  <div className="explorer-btn-meta">
                    <span>
                      {prog.durationDays} days • {prog.scheduledHours} hrs
                    </span>
                    <span style={{ fontWeight: 700, color: '#a51c30' }}>{prog.feeWithGst}</span>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          <div className="explorer-detail-card">
            <div className="explorer-detail-banner">
              <div className="detail-badges-row">
                <span className="detail-badge">{activeProgramme.tierBadge}</span>
                <span className="detail-badge detail-badge-subtle">
                  {activeProgramme.durationDays} Days • {activeProgramme.scheduledHours} Academic Hours
                </span>
                <span className="detail-badge detail-badge-subtle">
                  {activeProgramme.modules.length} Modules ({totalModuleDays} instructional days)
                </span>
              </div>

              <h3 className="detail-title">
                {activeProgramme.id}. {activeProgramme.title}
              </h3>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 14,
                  marginTop: 12,
                }}
              >
                <span className="detail-fee-line">{activeProgramme.feeNote}</span>
                <button
                  type="button"
                  className="btn btn-crimson btn-sm"
                  onClick={() => onOpenInquiry(activeProgramme)}
                >
                  Pre-Register Track 0{activeProgramme.id} (₹1,200)
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div className="module-timeline-ribbon">
              <div className="timeline-ribbon-label">
                <span>Proportional {totalModuleDays}-Day Curriculum Pacing</span>
                <span>Click any module block to inspect</span>
              </div>
              <div className="timeline-segments-row">
                {activeProgramme.modules.map((mod, idx) => (
                  <button
                    key={mod.title}
                    type="button"
                    title={`${mod.title} (${mod.days} days)`}
                    className={`timeline-segment-btn ${highlightedModule === idx ? 'active' : ''}`}
                    style={{ flex: mod.days }}
                    onClick={() => focusModuleFromTimeline(idx)}
                  >
                    M{idx + 1} · {mod.days}d
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-tabs-bar" role="tablist">
              {[
                { id: 'curriculum', label: `Curriculum & Modules (${activeProgramme.modules.length})` },
                { id: 'capstone', label: 'Capstone & Tool Stack' },
                { id: 'outcomes', label: 'Assessment & Career Pathways' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`detail-tab-btn ${activeTab === t.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div key={activeTab} className="detail-content animate-in">
              {activeTab === 'curriculum' && (
                <>
                  <div className="detail-two-col">
                    <div className="info-callout-box">
                      <h4>Programme Objective</h4>
                      <p>{activeProgramme.objective}</p>
                    </div>
                    <div
                      className="info-callout-box"
                      style={{ borderLeftColor: 'var(--hbs-navy)' }}
                    >
                      <h4 style={{ color: 'var(--hbs-navy)' }}>Who Should Enroll (Entry Criteria)</h4>
                      <p>{activeProgramme.entryRequirements}</p>
                    </div>
                  </div>

                  <div>
                    <div className="modules-header-bar">
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Layers size={19} color="#a51c30" />
                        Detailed Module-Wise Curriculum
                      </h3>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={toggleExpandAll}
                      >
                        {allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}
                      </button>
                    </div>

                    <div className="module-accordion-list">
                      {activeProgramme.modules.map((mod, idx) => {
                        const isOpen = expandedModules.includes(idx);
                        return (
                          <div key={mod.title} className="module-accordion-item">
                            <button
                              type="button"
                              className="module-accordion-trigger"
                              aria-expanded={isOpen}
                              onClick={() => toggleModule(idx)}
                            >
                              <div className="module-trigger-left">
                                <span className="module-num-badge">M{idx + 1}</span>
                                <span className="module-title-text">{mod.title}</span>
                              </div>
                              <div className="module-trigger-right">
                                <span className="module-days-pill">{mod.days} days</span>
                                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                              </div>
                            </button>

                            {isOpen && (
                              <div className="module-accordion-body">
                                <div>
                                  <div className="module-detail-block-label">
                                    Detailed Topics &amp; Practical Work
                                  </div>
                                  <p className="module-detail-text">{mod.topics}</p>
                                </div>
                                <div className="evidence-box">
                                  <div
                                    className="module-detail-block-label"
                                    style={{ color: 'var(--hbs-teal)' }}
                                  >
                                    Expected Evidence / Deliverable
                                  </div>
                                  <p className="module-detail-text">{mod.evidence}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'capstone' && (
                <>
                  <div
                    style={{
                      background: '#131b27',
                      color: '#ffffff',
                      borderRadius: 6,
                      padding: '24px 28px',
                      borderLeft: '4px solid var(--hbs-crimson)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.74rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.11em',
                        color: '#f4d38a',
                        fontWeight: 700,
                        marginBottom: 8,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                      }}
                    >
                      <Award size={16} />
                      Capstone / Final Practical Project Specification
                    </div>
                    <p style={{ fontSize: '0.96rem', lineHeight: 1.7, color: '#e6eaf0' }}>
                      {activeProgramme.capstone}
                    </p>
                  </div>

                  <div>
                    <h4
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 14,
                        fontSize: '1.04rem',
                      }}
                    >
                      <Wrench size={17} color="#a51c30" />
                      Recommended Tools &amp; Learning Environment
                    </h4>
                    <div className="pill-list">
                      {activeProgramme.tools.map((tool) => {
                        const logoSrc = findMatchingToolLogo(tool);
                        return (
                          <span key={tool} className="tool-pill tool-pill-with-logo">
                            {logoSrc && (
                              <img src={logoSrc} alt="" className="tool-pill-thumb" aria-hidden="true" />
                            )}
                            <span>{tool}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'outcomes' && (
                <>
                  <div>
                    <h4
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 6,
                        fontSize: '1.05rem',
                      }}
                    >
                      <CheckCircle2 size={17} color="#0f626c" />
                      Assessment &amp; Completion Breakdown
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--hbs-slate)', marginBottom: 16 }}>
                      {activeProgramme.passRule}
                    </p>

                    <div className="assessment-visual-wrap">
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <AssessmentDonut items={activeProgramme.assessmentBreakdown} />
                      </div>
                      <div className="assessment-legend">
                        {activeProgramme.assessmentBreakdown.map((item, idx) => (
                          <div key={item.label} className="legend-item">
                            <span
                              className="legend-swatch"
                              style={{ background: SEGMENT_COLORS[idx % SEGMENT_COLORS.length] }}
                            />
                            <span>
                              <strong>{item.weight}%</strong> {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 12,
                        fontSize: '1.05rem',
                      }}
                    >
                      <Briefcase size={17} color="#a51c30" />
                      Indicative Career Pathways
                    </h4>
                    <div className="pill-list">
                      {activeProgramme.careers.map((career) => (
                        <span key={career} className="career-pill">
                          {career}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
