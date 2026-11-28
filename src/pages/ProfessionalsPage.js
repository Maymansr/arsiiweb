import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import PageFrame from '../components/PageFrame';
import ProfessionalCard from '../components/ProfessionalCard';
import { professionals } from '../data';

export default function ProfessionalsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [city, setCity] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [minimumRating, setMinimumRating] = useState('');
  const specialties = [...new Set(professionals.map((person) => person.specialty))];
  const cities = [...new Set(professionals.map((person) => person.city))];
  const filtered = professionals.filter((person) => {
    const searchText = `${person.name} ${person.specialty} ${person.city} ${person.description} ${person.skills.join(' ')}`
      .toLowerCase();
    return searchText.includes(query.toLowerCase())
      && (!city || person.city === city)
      && (!specialty || person.specialty === specialty)
      && (!minimumRating || person.rating >= Number(minimumRating));
  });

  return (
    <PageFrame
      eyebrow="LES TALENTS SERBINY"
      title="Des mains en or,"
      highlight="près de vous."
      intro="Découvrez des professionnels passionnés, recommandés par leur communauté."
    >
      <div className="container listing-container">
        <div className="professional-filters">
          <label className="listing-search">
            <span aria-hidden="true">⌕</span>
            <span className="sr-only">Rechercher un professionnel</span>
            <input
              aria-label="Rechercher un professionnel"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nom, service ou ville..."
            />
          </label>
          <label className="select-label">
            <span className="sr-only">Tous les métiers</span>
            <select value={specialty} onChange={(event) => setSpecialty(event.target.value)}>
              <option value="">Tous les métiers</option>
              {specialties.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="select-label">
            <span className="sr-only">Toutes les villes</span>
            <select value={city} onChange={(event) => setCity(event.target.value)}>
              <option value="">Toutes les villes</option>
              {cities.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="select-label">
            <span className="sr-only">Note minimum</span>
            <select value={minimumRating} onChange={(event) => setMinimumRating(event.target.value)}>
              <option value="">Toutes les notes</option>
              <option value="4.8">4,8 ★ et plus</option>
              <option value="4.5">4,5 ★ et plus</option>
              <option value="4">4 ★ et plus</option>
            </select>
          </label>
        </div>
        <p className="results-count">
          {filtered.length} professionnel{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
        </p>
        {filtered.length ? (
          <div className="professional-grid">
            {filtered.map((person) => <ProfessionalCard key={person.id} professional={person} />)}
          </div>
        ) : (
          <EmptyState title="Aucun professionnel trouvé" description="Modifiez vos filtres pour découvrir d'autres talents." />
        )}
      </div>
    </PageFrame>
  );
}
