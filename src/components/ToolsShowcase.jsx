import React, { useState } from 'react';
import { REAL_TOOL_LOGOS } from '../data/curriculumData';
import { ScrollReveal } from './ScrollReveal';

export default function ToolsShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Python & Data', 'AI, ML & NLP', 'Imaging & Big Data', 'Cloud & Deployment'];

  const visibleTools =
    activeCategory === 'All'
      ? REAL_TOOL_LOGOS
      : REAL_TOOL_LOGOS.filter((t) => t.category === activeCategory);

  return (
    <section id="tools" className="section" aria-label="Technology Stack and Tools">
      <div className="container">
        <ScrollReveal className="tools-header-flex">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-eyebrow">Industry Toolchain &amp; Platforms</div>
            <h2 className="section-title">Real Tools &amp; Frameworks Covered</h2>
            <p className="section-desc">
              Hands-on classroom training across open-source data science, medical imaging, NLP,
              deep learning, and cloud deployment ecosystems.
            </p>
          </div>

          <div className="tools-filter-bar" role="tablist" aria-label="Tool category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`domain-chip ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="tools-logo-grid">
          {visibleTools.map((tool, idx) => (
            <ScrollReveal
              key={tool.name}
              variant="scale"
              delay={(idx % 6) * 45}
              className="tool-logo-card"
            >
              <div className="tool-logo-frame">
                <img src={tool.src} alt={`${tool.name} logo`} className="tool-logo-img" />
              </div>
              <div className="tool-logo-name">{tool.name}</div>
              <div className="tool-logo-cat">{tool.category}</div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
