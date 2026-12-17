function AchievementIcon({ type }) {
  if (type === 'essay') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4M9 2h6v2H9z" />
    </svg>
  );
}

export default function AchievementCard({ achievement, index }) {
  return (
    <article
      className={`about-bento-card achievement-card about-scroll-reveal ${
        achievement.featured ? 'is-featured' : ''
      }`}
      data-scroll-reveal
      style={{ '--reveal-index': index }}
    >
      <div className="achievement-card-top">
        <span className="achievement-icon">
          <AchievementIcon type={achievement.type} />
        </span>
        <span className="achievement-category">{achievement.category}</span>
      </div>
      <div className="achievement-card-content">
        <p className="achievement-result">
          {achievement.title}
          <span>
            {achievement.year || 'Tahun belum dicantumkan'}
          </span>
        </p>
        <h3>{achievement.event}</h3>
        <p className="achievement-description">{achievement.description}</p>
      </div>
    </article>
  );
}
