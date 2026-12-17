import { useRef } from 'react';
import { achievements } from './journeyData';
import { useScrollReveal } from './motionUtils';
import AchievementCard from './AchievementCard';

export default function AchievementSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="about-extra-section journey-subsection achievement-section"
      aria-labelledby="achievement-section-title"
    >
      <header
        className="about-extra-heading journey-subsection-heading about-scroll-reveal"
        data-scroll-reveal
      >
        <p className="about-section-eyebrow">Milestones</p>
        <h2 id="achievement-section-title">Achievements &amp; Recognition</h2>
      </header>
      {achievements.length > 0 ? (
        <div className="about-bento-grid achievement-grid">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>
      ) : (
        <p className="journey-empty-state">
          Achievements and recognition will be added here.
        </p>
      )}
    </section>
  );
}
