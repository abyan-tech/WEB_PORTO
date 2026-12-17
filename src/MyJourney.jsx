import { renderStaggerWords } from './motionUtils';
import OrganizationHistory from './OrganizationHistory';
import AchievementSection from './AchievementSection';

export default function MyJourney({ onNavigate }) {
  return (
    <section id="journey" className="section page-view journey-view">
      <div className="container">
        <header className="journey-header">
          <h1 className="journey-title">
            <span className="sr-only">My Journey</span>
            <span aria-hidden="true">{renderStaggerWords('My Journey', 0)}</span>
          </h1>
          <p className="journey-subtitle">
            Every experience shapes who I am today.
          </p>
          <p className="journey-description">
            A collection of my organizational experiences, leadership roles,
            activities, and achievements throughout my journey.
          </p>
        </header>

        <OrganizationHistory />
        <AchievementSection />

        <nav
          className="page-footer-nav page-stagger"
          style={{ '--step': 1 }}
          aria-label="Navigasi antar halaman"
        >
          <a
            href="#tentang"
            className="page-nav-link page-nav-prev"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('tentang');
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13 8H3M7 4 3 8l4 4" />
            </svg>
            <span>Tentang</span>
          </a>

          <a
            href="#keahlian"
            className="page-nav-link page-nav-next"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('keahlian');
            }}
          >
            <span>Lanjut ke Keahlian</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </nav>
      </div>
    </section>
  );
}
