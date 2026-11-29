import { Link, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar';
import NotFoundContent from '../components/NotFoundContent';
import { professionals, services } from '../data';

export default function ProfessionalProfilePage() {
  const { id } = useParams();
  const professional = professionals.find((person) => person.id === id);

  if (!professional) return <NotFoundContent />;

  const offeredServices = services.filter((service) => (
    service.related.some((skill) => professional.skills.includes(skill))
  ));

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <Link className="back-link" to="/professionals">← Tous les professionnels</Link>
          <div className="profile-card">
            <Avatar professional={professional} large />
            <div className="profile-intro">
              <span className="verified-badge">✓ Profil de démonstration</span>
              <h1>{professional.name}</h1>
              <p className="pro-specialty">{professional.specialty}</p>
              <p className="pro-location">
                <span aria-hidden="true">⌖</span> {professional.city} · {professional.experience} ans d'expérience
              </p>
              <p className="profile-bio">{professional.bio}</p>
              <div className="profile-rating">
                <span>★ {professional.rating}</span>
                <span>{professional.reviews} avis clients</span>
              </div>
            </div>
            <div className="profile-contact">
              <Link className="button" to={`/customer/bookings?professional=${professional.id}&service=${encodeURIComponent(professional.specialty.split(' · ')[0])}`}>
                Réserver une intervention <span aria-hidden="true">→</span>
              </Link>
              <a className="button" href={`tel:${professional.phone.replace(/\s/g, '')}`}>
                Appeler {professional.firstName} <span aria-hidden="true">↗</span>
              </a>
              <small>Contact direct · appel téléphonique</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container profile-content">
          <div>
            <div className="eyebrow">SON SAVOIR-FAIRE</div>
            <h2>Services proposés</h2>
            <div className="profile-skills">
              {offeredServices.map((service) => (
                <Link className="skill-tag" to={`/services/${service.id}`} key={service.id}>
                  {service.icon} {service.name} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            <div className="review-heading">
              <div className="eyebrow">ILS EN PARLENT</div>
              <h2>Avis de la communauté</h2>
            </div>
            {professional.testimonial && (
              <blockquote className="testimonial">
                <div className="rating"><span>★</span> {professional.rating}</div>
                <p>« {professional.testimonial} »</p>
                <cite>Un client satisfait · Avis de démonstration</cite>
              </blockquote>
            )}
          </div>
          <aside className="profile-facts">
            <h3>En quelques mots</h3>
            <p><span>⌖</span><span><small>Ville</small><b>{professional.city}</b></span></p>
            <p><span>✦</span><span><small>Expérience</small><b>{professional.experience} ans</b></span></p>
            <p><span>★</span><span><small>Note moyenne</small><b>{professional.rating} / 5 · {professional.reviews} avis</b></span></p>
          </aside>
        </div>
      </section>
    </>
  );
}
