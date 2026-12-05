import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import NotFoundContent from '../components/NotFoundContent';
import ProfessionalCard from '../components/ProfessionalCard';
import SectionHeading from '../components/SectionHeading';
import ServiceAuthPrompt from '../components/ServiceAuthPrompt';
import { useAuth } from '../context/AuthContext';
import { professionals, services } from '../data';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, isAuthenticated } = useAuth();
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const service = services.find((item) => item.id === id);

  if (!service) return <NotFoundContent />;

  const relatedProfessionals = professionals.filter((person) => (
    person.skills.some((skill) => service.related.includes(skill))
  ));

  function handleRequestService() {
    if (!isAuthenticated) {
      setShowAuthPrompt(true);
      return;
    }
    if (currentUser.role === 'professional') {
      setShowAuthPrompt(true);
      return;
    }
    navigate(`/customer/bookings?service=${encodeURIComponent(service.name)}`);
  }

  return (
    <>
      <section className="detail-hero">
        <div className="container detail-hero-inner">
          <Link className="back-link" to="/services">← Tous les services</Link>
          {service.image && <img className="detail-photo" src={`/images/${service.image}`} alt={`Professionnel réalisant un service de ${service.name.toLowerCase()}`} />}
          <div className="eyebrow">{service.group.toUpperCase()}</div>
          <h1>{service.name}</h1>
          <p>{service.longDescription}</p>
          <button className="button" type="button" onClick={handleRequestService}>
            Trouver un professionnel <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
      {showAuthPrompt && (
        <ServiceAuthPrompt
          serviceName={service.name}
          returnTo={`/services/${service.id}`}
          professionalRestricted={isAuthenticated && currentUser.role === 'professional'}
          onClose={() => setShowAuthPrompt(false)}
        />
      )}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="À VOTRE SERVICE"
            title={`Nos pros en ${service.name.toLowerCase()}`}
            description="Découvrez les professionnels disponibles près de chez vous."
            link="/professionals"
            linkLabel="Tous les pros"
          />
          <div className="professional-grid">
            {relatedProfessionals.map((person) => (
              <ProfessionalCard key={person.id} professional={person} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
