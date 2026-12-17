import SkillItem from './SkillItem';

function CategoryIcon({ type }) {
  if (type === 'design') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m14.5 5.5 4 4M4 20l4.7-1 10.1-10.1a2.1 2.1 0 0 0-3-3L5.7 16 4 20Z" />
        <path d="M4 20h16" />
      </svg>
    );
  }

  if (type === 'leadership') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M16 5.4a3 3 0 0 1 0 5.8M18 14a4.5 4.5 0 0 1 2.5 4.1V20" />
      </svg>
    );
  }

  if (type === 'analysis') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19.5h16M6.5 16v-5M12 16V5M17.5 16v-8" />
        <path d="m5 8 5-3 5 4 4-4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  );
}

export default function SkillCategory({ category, index }) {
  return (
    <article
      className={`skill-category-card skill-category-card--${category.id} ${
        category.featured ? 'is-featured' : ''
      } skills-scroll-reveal`}
      data-scroll-reveal
      style={{ '--reveal-index': index }}
    >
      <header className="skill-category-header">
        <span className="skill-category-icon">
          <CategoryIcon type={category.icon} />
        </span>
        <span className="skill-category-count">
          {String(category.skills.length).padStart(2, '0')} skills
        </span>
      </header>
      <div className="skill-category-copy">
        <h2>{category.name}</h2>
        <p>{category.description}</p>
      </div>
      <ul className="skill-items">
        {category.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </ul>
    </article>
  );
}
