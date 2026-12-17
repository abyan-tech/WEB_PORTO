import { useCallback, useEffect, useRef, useState } from 'react';
import { renderStaggerWords } from './motionUtils';
import { coreSkills, profile } from './profileData';

const bioParagraphs = [
  {
    id: 'intro',
    text: `${profile.firstName} ${profile.lastName}`,
    lead: true,
  },
  {
    id: 'focus',
    text: 'Saya berfokus pada business analysis: menggali kebutuhan, memetakan proses, mengubah permasalahan menjadi kebutuhan yang terstruktur, serta menyusun rekomendasi solusi yang dapat diimplementasikan dan diukur.',
  },
  {
    id: 'approach',
    text: 'Saya tertarik menganalisis kebutuhan bisnis, menyusun dokumentasi yang jelas, dan membantu tim menemukan solusi yang tepat.',
  },
];

const educationList = [
  {
    id: 'uad',
    label: 'Pendidikan saat ini',
    value: 'S1 Sistem Informasi, Universitas Ahmad Dahlan',
  },
  {
    id: 'sma',
    label: 'Latar belakang pendidikan',
    value: 'SMA Muhammadiyah 1 Ponorogo',
  },
];

export default function About({ onNavigate }) {
  const [activeStoryStep, setActiveStoryStep] = useState(0);
  const [storyDirection, setStoryDirection] = useState('forward');
  const storySceneRef = useRef(null);
  const activeStoryStepRef = useRef(0);

  const changeActiveStoryStep = useCallback((index) => {
    const previousIndex = activeStoryStepRef.current;
    if (index === previousIndex) return;

    setStoryDirection(index > previousIndex ? 'forward' : 'backward');
    activeStoryStepRef.current = index;
    setActiveStoryStep(index);
  }, []);

  useEffect(() => {
    const scene = storySceneRef.current;
    if (!scene) return undefined;
    const markers = Array.from(scene.querySelectorAll('[data-story-index]'));

    const updateFromScrollPosition = () => {
      const viewportCenter = window.innerHeight / 2;
      let activeIndex = 0;
      markers.forEach((marker, index) => {
        if (marker.getBoundingClientRect().top <= viewportCenter) {
          activeIndex = index;
        }
      });
      changeActiveStoryStep(activeIndex);
    };

    if (typeof IntersectionObserver !== 'function') {
      updateFromScrollPosition();
      window.addEventListener('scroll', updateFromScrollPosition, { passive: true });
      window.addEventListener('resize', updateFromScrollPosition);
      return () => {
        window.removeEventListener('scroll', updateFromScrollPosition);
        window.removeEventListener('resize', updateFromScrollPosition);
      };
    }

    let observer;
    const observeMarkers = () => {
      if (observer) observer.disconnect();
      const rootInset = Math.round(window.innerHeight * 0.46);
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const index = Number(entry.target.getAttribute('data-story-index'));
            if (Number.isInteger(index)) {
              changeActiveStoryStep(index);
            }
          });
        },
        { rootMargin: `-${rootInset}px 0px -${rootInset}px 0px`, threshold: 0 }
      );

      markers.forEach((marker) => observer.observe(marker));
    };

    observeMarkers();
    window.addEventListener('resize', observeMarkers);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeMarkers);
    };
  }, [changeActiveStoryStep]);

  const activeParagraph = bioParagraphs[activeStoryStep];

  return (
    <section id="tentang" className="section page-view about-view">
      <div className="container">
        <div className="section-heading">
          <h1 className="section-headline">
            <span className="sr-only">Tentang Saya</span>
            <span aria-hidden="true">
              {renderStaggerWords('Tentang', 0)}{' '}
              <span className="headline-accent marker-highlight">
                {renderStaggerWords('Saya', 1)}
              </span>
            </span>
          </h1>
        </div>

        <div
          ref={storySceneRef}
          className="about-story-scene"
          role="region"
          aria-label="Cerita profil. Gulir untuk melihat bagian berikutnya."
        >
          <div className="about-story-sticky">
            <article
              key={activeParagraph.id}
              className={`spotlight-step about-story-step is-${storyDirection}`}
              aria-live="polite"
            >
              <p
                className={`spotlight-text ${activeParagraph.lead ? 'spotlight-lead' : ''}`}
              >
                {activeParagraph.text}
              </p>

              {activeStoryStep === 0 && (
                <dl className="spotlight-edu-strip story-extra">
                  {educationList.map((education) => (
                    <div key={education.id} className="spotlight-edu-item">
                      <dt className="spotlight-edu-label">{education.label}</dt>
                      <dd className="spotlight-edu-value">{education.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {activeStoryStep === bioParagraphs.length - 1 && (
                <ul
                  className="skills-list spotlight-skills story-extra"
                  aria-label="Fokus keahlian inti"
                >
                  {coreSkills.map((skill) => (
                    <li key={skill} className="skill-badge is-core">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </article>
            <div className="about-story-progress" aria-hidden="true">
              <span key={activeStoryStep} className="about-story-count">
                {String(activeStoryStep + 1).padStart(2, '0')} /{' '}
                {String(bioParagraphs.length).padStart(2, '0')}
              </span>
              <div className="spotlight-progress">
                <div
                  className="spotlight-progress-fill"
                  style={{
                    transform: `scaleX(${(activeStoryStep + 1) / bioParagraphs.length})`,
                  }}
                />
              </div>
            </div>
          </div>
          <div className="about-story-markers" aria-hidden="true">
            {bioParagraphs.map((paragraph, index) => (
              <span
                key={paragraph.id}
                className="about-story-marker"
                data-story-index={index}
              />
            ))}
          </div>
        </div>

        <nav
          className="page-footer-nav page-stagger"
          style={{ '--step': 1 }}
          aria-label="Navigasi antar halaman"
        >
          <a
            href="#home"
            className="page-nav-link page-nav-prev"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('home');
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
            <span>Beranda</span>
          </a>

          <a
            href="#journey"
            className="page-nav-link page-nav-next"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('journey');
            }}
          >
            <span>Lanjut ke My Journey</span>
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
