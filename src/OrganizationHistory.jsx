import { useRef } from 'react';
import { organizations } from './journeyData';
import { useScrollReveal } from './motionUtils';
import OrganizationCard from './OrganizationCard';

export default function OrganizationHistory() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="about-extra-section journey-subsection organization-history"
      aria-labelledby="organizational-experience-title"
    >
      <header
        className="about-extra-heading journey-subsection-heading about-scroll-reveal"
        data-scroll-reveal
      >
        <p className="about-section-eyebrow">Leadership &amp; Community</p>
        <h2 id="organizational-experience-title">Organizational Experience</h2>
        <p>Pengalaman organisasi, kolaborasi, dan kepemimpinan.</p>
      </header>
      <div className="about-bento-grid organization-grid">
        {organizations.map((organization, index) => (
          <OrganizationCard
            key={organization.id}
            organization={organization}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
