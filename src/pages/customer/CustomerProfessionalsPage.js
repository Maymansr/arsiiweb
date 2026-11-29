import { Link } from 'react-router-dom';
import { professionals } from '../../data';

export default function CustomerProfessionalsPage() {
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Votre carnet</span><h1>Mes professionnels</h1></div><Link className="button" to="/professionals">Découvrir des pros</Link></div>
      <div className="professional-grid">
        {professionals.slice(0, 4).map((person) => (
          <article className="professional-card" key={person.id}>
            <div className="pro-card-top"><img className="pro-card-photo" src={`/images/${person.image}`} alt={person.name} /><span className="verified-badge">✓ Vérifié</span></div>
            <div className="pro-info"><div className="pro-name-row"><h3>{person.name}</h3><span className="rating">★ {person.rating}</span></div><p className="pro-specialty">{person.specialty}</p><p className="pro-location">⌖ {person.city}</p><Link className="button button-card" to={`/professionals/${person.id}`}>Voir le profil</Link></div>
          </article>
        ))}
      </div>
    </div>
  );
}
