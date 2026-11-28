import { Link } from 'react-router-dom';
import Avatar from './Avatar';

export default function ProfessionalCard({ professional }) {
  return (
    <article className="professional-card">
      <div className="pro-card-top">
        <Avatar professional={professional} />
        <span className="verified-badge" title="Profil de démonstration vérifié">✓ Vérifié</span>
      </div>
      <div className="pro-info">
        <div className="pro-name-row">
          <h3>{professional.name}</h3>
          <span className="rating"><span>★</span> {professional.rating}</span>
        </div>
        <p className="pro-specialty">{professional.specialty}</p>
        <p className="pro-location"><span aria-hidden="true">⌖</span> {professional.city}</p>
        <p className="pro-description">{professional.description}</p>
        <div className="pro-card-bottom">
          <span className="review-count">{professional.reviews} avis</span>
          <Link className="button button-card" to={`/professionals/${professional.id}`}>
            Voir le profil <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
