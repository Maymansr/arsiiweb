import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { professionals, services } from '../../data';
import CustomerBookingWidget from '../../components/CustomerBookingWidget';

export default function CustomerBookingsPage() {
  const [params] = useSearchParams();
  const professionalId = params.get('professional');
  const initialProfessional = professionals.find((item) => item.id === professionalId);
  const requestedService = params.get('service');
  const initialService = services.find((item) => item.id === requestedService || item.name === requestedService)
    || services.find((item) => initialProfessional && item.related.some((skill) => initialProfessional.skills.includes(skill)))
    || services[0];
  const [service, setService] = useState(initialService);
  const [widgetOpen, setWidgetOpen] = useState(Boolean(requestedService || professionalId));

  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Nouvelle demande</span><h1>Réserver une intervention</h1></div></div>
      <section className="role-section">
        <label className="customer-service-select">Service à réserver
          <select value={service.id} onChange={(event) => setService(services.find((item) => item.id === event.target.value))}>
            {services.map((item) => <option key={item.id} value={item.id}>{item.name} · dès {item.startingPrice} TND · {item.estimatedDuration}</option>)}
          </select>
        </label>
        <p>Prix et durée indicatifs, à confirmer avec le professionnel.</p>
        <button type="button" className="button" onClick={() => setWidgetOpen(true)}>Choisir une date et une heure</button>
      </section>
      {widgetOpen && <CustomerBookingWidget key={service.id} service={service} initialProfessional={initialProfessional} onClose={() => setWidgetOpen(false)} />}
    </div>
  );
}
