export default function OrganizationCard({ organization, index }) {
  return (
    <article
      className={`about-bento-card organization-card about-scroll-reveal ${
        organization.featured ? 'is-featured' : ''
      }`}
      data-scroll-reveal
      style={{ '--reveal-index': index }}
    >
      <span className="about-card-index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="organization-card-content">
        <p className="about-card-kicker">Organisasi</p>
        <h3>{organization.name}</h3>
        <p className="organization-position">{organization.position}</p>
      </div>
      <span className="organization-period">{organization.period}</span>
    </article>
  );
}
