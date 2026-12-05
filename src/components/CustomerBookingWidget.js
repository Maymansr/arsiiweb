import { useState } from 'react';
import { Link } from 'react-router-dom';
import { professionals } from '../data';
import { useApp } from '../context/AppContext';

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function CustomerBookingWidget({ service, initialProfessional, onClose }) {
  const { createAppointment } = useApp();
  const [professional, setProfessional] = useState(initialProfessional?.name || '');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return toDateInputValue(tomorrow);
  });
  const [time, setTime] = useState('10:00');
  const [address, setAddress] = useState('Tunis');
  const [confirmed, setConfirmed] = useState(false);
  const today = toDateInputValue(new Date());
  const relatedProfessionals = professionals.filter((person) => (
    person.skills.some((skill) => service.related.includes(skill))
  ));

  function handleSubmit(event) {
    event.preventDefault();
    const selectedProfessional = relatedProfessionals.find((person) => person.name === professional);
    createAppointment(service.name, selectedProfessional, date, time, {
      address,
      estimatedPrice: service.startingPrice,
      estimatedDuration: service.estimatedDuration,
    });
    setConfirmed(true);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal-card customer-booking-widget"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-widget-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fermer">×</button>
        {confirmed ? (
          <>
            <span className="eyebrow">RÉSERVATION AJOUTÉE</span>
            <h2 id="booking-widget-title">{service.name}</h2>
            <p className="form-feedback" role="status">Votre intervention a été ajoutée à votre calendrier.</p>
            <Link className="button" to="/customer/calendar" onClick={onClose}>Voir mon calendrier</Link>
          </>
        ) : (
          <>
            <span className="eyebrow">NOUVELLE RÉSERVATION</span>
            <h2 id="booking-widget-title">Réserver {service.name}</h2>
            <form className="booking-form booking-widget-form" onSubmit={handleSubmit}>
              <label>Professionnel
                <select value={professional} onChange={(event) => setProfessional(event.target.value)}>
                  <option value="">Me proposer un professionnel</option>
                  {relatedProfessionals.map((person) => <option key={person.id} value={person.name}>{person.name}</option>)}
                </select>
              </label>
              <div className="booking-form-row">
                <label>Date souhaitée<input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} required /></label>
                <label>Heure souhaitée<input type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></label>
              </div>
              <label>Adresse d’intervention<input value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
              <div className="booking-widget-estimate">
                <span>Prix initial estimé</span><strong>À partir de {service.startingPrice} TND</strong>
                <span>Durée probable</span><strong>{service.estimatedDuration}</strong>
              </div>
              <p className="booking-widget-note">Le prix et la durée sont indicatifs. Le professionnel confirmera le tarif définitif.</p>
              <button className="button" type="submit">Confirmer et ajouter à mon calendrier</button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
