import { useRef, useState } from 'react';
import { runScopedViewTransition, useScrollReveal } from './motionUtils';
import { skillCategories, skillGroups } from './skillsData';
import SkillCategory from './SkillCategory';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef, activeCategory);

  const visibleGroups =
    activeCategory === 'Semua'
      ? skillGroups
      : skillGroups.filter((group) => group.name === activeCategory);

  function handleCategorySelect(category) {
    if (category === activeCategory) return;
    runScopedViewTransition('skills', () => setActiveCategory(category));
  }

  return (
    <section
      ref={sectionRef}
      className="skills-section"
      aria-labelledby="my-skills-title"
    >
      <header className="skills-intro skills-scroll-reveal" data-scroll-reveal>
        <p className="skills-eyebrow">Kemampuan &amp; kompetensi</p>
        <h1 id="my-skills-title">My Skills</h1>
        <p className="skills-subtitle">
          A combination of technology, creativity, and leadership.
        </p>
        <p className="skills-description">
          Saya menggabungkan teknologi, desain, analisis proses, dan pengalaman
          organisasi untuk mendukung solusi digital yang terstruktur dan mudah
          digunakan.
        </p>
      </header>

      <div className="skills-category-filter" role="group" aria-label="Filter kategori keahlian">
        {skillCategories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`filter-chip ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => handleCategorySelect(category)}
            >
              {isSelected && <span className="chip-active-pill" aria-hidden="true" />}
              <span className="chip-label">{category}</span>
            </button>
          );
        })}
      </div>

      <div className="skills-category-grid" aria-live="polite">
        {visibleGroups.map((category, index) => (
          <SkillCategory
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
