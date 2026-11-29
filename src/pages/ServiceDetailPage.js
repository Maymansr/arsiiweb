import { Link, useParams } from 'react-router-dom';
import NotFoundContent from '../components/NotFoundContent';
import ProfessionalCard from '../components/ProfessionalCard';
import SectionHeading from '../components/SectionHeading';
import { professionals, services } from '../data';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const service = services.find((item) => item.id === id);

  if (!service) return <NotFoundContent />;

  const relatedProfessionals = professionals.filter((person) => (
    person.skills.some((skill) => service.related.includes(skill))
  ));

  return (
    <>
      <section className="detail-hero">
        <div className="container detail-hero-inner">
          <Link className="back-link" to="/services">← Tous les services</Link>
          {service.image && <img className="detail-photo" src={`/images/${service.image}`} alt={`Professionnel réalisant un service de ${service.name.toLowerCase()}`} />}
          <div className="eyebrow">{service.group.toUpperCase()}</div>
          <h1>{service.name}</h1>
          <p>{service.longDescription}</p>
          <Link className="button" to={`/professionals?q=${encodeURIComponent(service.name)}`}>
            Trouver un professionnel <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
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
