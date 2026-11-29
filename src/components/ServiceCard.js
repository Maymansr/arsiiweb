import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <Link className="service-card" to={`/services/${service.id}`}>
      {service.image
        ? <img className="service-card-photo" src={`/images/${service.image}`} alt="" />
        : <span className={`service-icon icon-${service.tone}`} aria-hidden="true">{service.icon}</span>}
      <span className="service-card-title">{service.name}</span>
      <span className="service-card-description">{service.description}</span>
      <span className="service-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
