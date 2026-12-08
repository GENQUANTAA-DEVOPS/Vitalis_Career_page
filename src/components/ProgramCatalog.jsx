import React from 'react';
import { Search, Clock, BookOpen, ArrowRight, CheckSquare, Square, Layers } from 'lucide-react';
import { INITIAL_REGISTRATION_FEE_INR } from '../data/curriculumData';
import { ScrollReveal } from './ScrollReveal';

export default function ProgramCatalog({
  programmes,
  allDomains,
  trackFilter,
  setTrackFilter,
  domainFilter,
  setDomainFilter,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onSelectProgramme,
  onPreRegister,
  compareIds,
  onToggleCompare,
  onOpenCompare,
}) {
  return (
    <section id="catalog" className="section">
      <div className="container">
        <ScrollReveal className="section-header">
          <div className="section-eyebrow">Curriculum Portfolio</div>
          <h2 className="section-title">Explore 9 Healthcare Technology Programmes</h2>
          <p className="section-desc">
            Filter between 90-day Specialised Programmes (810 scheduled academic hours) and 45-day
            Professional Certifications (405 scheduled academic hours), compare tracks side-by-side,
            or inspect any module-by-module syllabus.
          </p>
        </ScrollReveal>

        <div className="catalog-controls" role="region" aria-label="Filter programmes">
          <div className="controls-top-row">
            <div className="track-tabs" role="tablist" aria-label="Track tier filter">
              {[
                { id: 'all', label: 'All Programmes (9)' },
                { id: 'Specialised Programme', label: 'Specialised Programmes · 90 Days (3)' },
                {
                  id: 'Professional Certification',
                  label: 'Professional Certifications · 45 Days (6)',
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={trackFilter === tab.id}
                  className={`track-tab ${trackFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setTrackFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="search-sort-group">
              <div className="search-box">
                <Search size={15} />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search modules, tools, careers..."
                  aria-label="Search programmes"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <select
                className="sort-select"
                aria-label="Sort programmes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="order">Sort: Curriculum Order (1–9)</option>
                <option value="fee-asc">Tuition: Low to High</option>
                <option value="fee-desc">Tuition: High to Low</option>
                <option value="duration-desc">Duration: 90 Days First</option>
              </select>
            </div>
          </div>

          <div className="domain-chips-row">
            <span className="domain-chip-label">Focus Area:</span>
            <button
              type="button"
              className={`domain-chip ${domainFilter === 'all' ? 'active' : ''}`}
              onClick={() => setDomainFilter('all')}
            >
              All Focus Areas
            </button>
            {allDomains.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`domain-chip ${domainFilter === tag ? 'active' : ''}`}
                onClick={() => setDomainFilter(domainFilter === tag ? 'all' : tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {programmes.length === 0 ? (
          <div
            style={{
              padding: '44px 24px',
              textAlign: 'center',
              background: 'var(--hbs-stone)',
              border: '1px solid var(--hbs-border)',
              borderRadius: 6,
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: 10 }}>
              No programmes matched your current filters.
            </p>
            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              onClick={() => {
                setTrackFilter('all');
                setDomainFilter('all');
                setSearchQuery('');
              }}
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="programmes-grid">
            {programmes.map((prog, idx) => {
              const isCert = prog.category === 'Professional Certification';
              const isCompared = compareIds.includes(prog.id);

              return (
                <ScrollReveal
                  key={prog.id}
                  as="article"
                  variant="up"
                  delay={(idx % 3) * 80}
                  className={`programme-card ${isCert ? 'certification-tier' : ''}`}
                >
                  <div>
                    <div className="card-visual-banner">
                      <div className="card-banner-grid-overlay" aria-hidden="true" />
                      <div className="card-banner-top">
                        <span className="tier-pill">
                          0{prog.id} • {prog.tierBadge}
                        </span>
                        <span className="card-fee-badge">
                          {prog.feeFormatted}
                          <span className="card-gst-tag">+ 18% GST</span>
                        </span>
                      </div>
                      <h3 className="card-title-on-banner">{prog.title}</h3>
                    </div>

                    <div className="card-body">
                      <p className="card-objective">{prog.objective}</p>

                      <div className="card-metrics-row">
                        <div>
                          <div className="card-metric-label">Duration</div>
                          <div className="card-metric-val">
                            <Clock size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
                            {prog.durationDays} Days
                          </div>
                        </div>
                        <div>
                          <div className="card-metric-label">Academic Load</div>
                          <div className="card-metric-val">
                            <BookOpen size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
                            {prog.scheduledHours} Hrs
                          </div>
                        </div>
                        <div>
                          <div className="card-metric-label">Modules</div>
                          <div className="card-metric-val">
                            <Layers size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
                            {prog.modules.length} Units
                          </div>
                        </div>
                      </div>

                      <div className="card-module-preview">
                        <div className="card-module-preview-label">Core Module Highlights</div>
                        <ul>
                          {prog.modules.slice(0, 3).map((m) => (
                            <li key={m.title}>
                              {m.title} <strong>({m.days}d)</strong>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="card-tags">
                        {prog.domainTags.map((tag) => (
                          <span key={tag} className="card-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="card-footer">
                    <label className="compare-checkbox">
                      <input
                        type="checkbox"
                        checked={isCompared}
                        onChange={() => onToggleCompare(prog.id)}
                        style={{ display: 'none' }}
                      />
                      {isCompared ? (
                        <CheckSquare size={16} color="#a51c30" />
                      ) : (
                        <Square size={16} color="#666d76" />
                      )}
                      <span>Compare</span>
                    </label>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={() => onSelectProgramme(prog.id)}
                      >
                        Syllabus
                      </button>
                      <button
                        type="button"
                        className="btn btn-crimson btn-sm"
                        onClick={() => onPreRegister(prog)}
                      >
                        Pre-Register (₹{INITIAL_REGISTRATION_FEE_INR})
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>

      {compareIds.length > 0 && (
        <div className="compare-floating-bar" role="status">
          <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            {compareIds.length} / 3 programmes selected for comparison
          </span>
          <button
            type="button"
            className="btn btn-crimson btn-sm"
            onClick={onOpenCompare}
            disabled={compareIds.length < 2}
            style={{ opacity: compareIds.length < 2 ? 0.6 : 1 }}
          >
            Compare Side-by-Side
          </button>
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={() => compareIds.forEach((id) => onToggleCompare(id))}
          >
            Clear
          </button>
        </div>
      )}
    </section>
  );
}
