import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import PageFrame from '../components/PageFrame';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data';

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState('Tout');
  const categories = ['Tout', ...new Set(services.map((service) => service.group))];
  const filteredServices = services.filter((service) => {
    const matchesQuery = `${service.name} ${service.description} ${service.group}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesQuery && (category === 'Tout' || service.group === category);
  });

  function updateQuery(value) {
    setQuery(value);
    if (value) setSearchParams({ q: value }, { replace: true });
    else setSearchParams({}, { replace: true });
  }

  return (
    <PageFrame
      eyebrow="NOS SERVICES"
      title="Le bon savoir-faire,"
      highlight="près de chez vous."
      intro="Un robinet qui fuit, une pièce à rafraîchir ? Trouvez le service qu'il vous faut, simplement."
    >
      <div className="container listing-container">
        <div className="listing-controls">
          <label className="listing-search">
            <span aria-hidden="true">⌕</span>
            <span className="sr-only">Rechercher un service</span>
            <input
              aria-label="Rechercher un service"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Rechercher un service..."
            />
          </label>
          <div className="filter-chips" aria-label="Filtrer par catégorie">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-chip${category === item ? ' active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <p className="results-count">
          {filteredServices.length} service{filteredServices.length > 1 ? 's' : ''} à découvrir
        </p>
        {filteredServices.length ? (
          <div className="service-grid">
            {filteredServices.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        ) : (
          <EmptyState title="Aucun service trouvé" description="Essayez un autre mot-clé ou choisissez une autre catégorie." />
        )}
      </div>
    </PageFrame>
  );
}
