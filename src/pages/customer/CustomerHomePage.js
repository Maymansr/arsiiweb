import { useState } from 'react';
import { Link } from 'react-router-dom';
import { professionals, services } from '../../data';
import { useApp } from '../../context/AppContext';
import CustomerBookingWidget from '../../components/CustomerBookingWidget';

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function CustomerHomePage() {
  const { appointments } = useApp();
  const [selectedService, setSelectedService] = useState(null);
  const upcomingAppointments = appointments
    .filter((appointment) => appointment.date >= localDateKey(new Date()))
    .sort((first, second) => `${first.date} ${first.time}`.localeCompare(`${second.date} ${second.time}`))
    .slice(0, 3);

  return (
    <div className="role-page customer-home">
      <section className="customer-welcome">
        <div><span className="eyebrow">BON RETOUR</span><h1>Bonjour, Amira.</h1><p>Votre maison mérite le meilleur. Que peut-on faire pour vous aujourd’hui ?</p></div>
        <img src="/images/hero-home.jpg" alt="Salon lumineux entretenu avec soin" />
      </section>
      <form className="customer-search" onSubmit={(event) => { event.preventDefault(); window.location.assign('/services?q=' + encodeURIComponent(event.currentTarget.elements.query.value)); }}>
        <span aria-hidden="true">⌕</span>
        <input name="query" aria-label="Rechercher un service" placeholder="Service, professionnel ou besoin..." />
        <button className="button" type="submit">Rechercher</button>
      </form>
      <section className="role-section">
        <div className="role-section-heading"><div><span>Vos besoins</span><h2>Services pour la maison</h2></div><Link to="/services">Tous les services →</Link></div>
        <div className="customer-service-grid">
          {services.slice(0, 6).map((service) => (
            <article key={service.id} className="customer-service-card">
              <Link to={`/services/${service.id}`} className="customer-service-link">
                <img src={`/images/${service.image}`} alt={`${service.name} à domicile`} />
                <div><b>{service.name}</b><span>{service.description}</span><span>À partir de {service.startingPrice} TND · {service.estimatedDuration}</span></div>
              </Link>
              <button type="button" className="button" onClick={() => setSelectedService(service)}>Réserver {service.name}</button>
            </article>
          ))}
        </div>
      </section>
      <div className="customer-columns">
        <section className="role-section">
          <div className="role-section-heading"><div><span>À venir</span><h2>Prochains rendez-vous</h2></div><Link to="/customer/calendar">Voir le calendrier</Link></div>
          {upcomingAppointments.map((item) => (
            <Link className="appointment-row" to="/customer/calendar" key={item.id}>
              <time><b>{item.date.slice(-2)}</b><span>{new Date(`${item.date}T12:00:00`).toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase()}</span></time>
              <div><b>{item.title}</b><span>{item.professional} · {item.time} · {item.estimatedPrice == null ? 'Prix à confirmer' : `À partir de ${item.estimatedPrice} TND`}</span></div>
              <span className="status-pill">{item.status}</span>
            </Link>
          ))}
        </section>
        <section className="role-section">
          <div className="role-section-heading"><div><span>Suggestions</span><h2>Profils recommandés</h2></div></div>
          {professionals.slice(0, 3).map((person) => (
            <Link className="recommended-row" to={`/professionals/${person.id}`} key={person.id}>
              <img src={`/images/${person.image}`} alt={person.name} />
              <div><b>{person.name}</b><span>{person.specialty}</span></div><strong>★ {person.rating}</strong>
            </Link>
          ))}
        </section>
      </div>
      {selectedService && (
        <CustomerBookingWidget
          key={selectedService.id}
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}
