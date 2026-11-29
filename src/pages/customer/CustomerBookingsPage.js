import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { professionals, services } from '../../data';
import { useApp } from '../../context/AppContext';

export default function CustomerBookingsPage() {
  const [params] = useSearchParams();
  const professionalId = params.get('professional');
  const initialProfessional = professionals.find((item) => item.id === professionalId);
  const [service, setService] = useState(params.get('service') || 'Plomberie');
  const [professional, setProfessional] = useState(initialProfessional?.name || '');
  const [date, setDate] = useState('2026-12-05');
  const [time, setTime] = useState('10:00');
  const [address, setAddress] = useState('Tunis');
  const [confirmed, setConfirmed] = useState(false);
  const { createAppointment } = useApp();

  function handleSubmit(event) {
    event.preventDefault();
    const selected = professionals.find((item) => item.name === professional);
    createAppointment(service, selected, date, time);
    setConfirmed(true);
  }

  const related = professionals.filter((person) => person.skills.some((skill) => skill === service));

  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Nouvelle demande</span><h1>Réserver une intervention</h1></div></div>
      <div className="booking-layout">
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>Service<select value={service} onChange={(event) => { setService(event.target.value); setProfessional(''); }}>{services.map((item) => <option key={item.id}>{item.name}</option>)}</select></label>
          <label>Professionnel<select value={professional} onChange={(event) => setProfessional(event.target.value)}><option value="">Me proposer un professionnel</option>{related.map((item) => <option key={item.id}>{item.name}</option>)}</select></label>
          <div className="booking-form-row"><label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><label>Heure<input type="time" value={time} onChange={(event) => setTime(event.target.value)} /></label></div>
          <label>Adresse<input value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
          <button className="button" type="submit">Confirmer la demande</button>
          {confirmed && <p className="form-feedback" role="status">Rendez-vous ajouté à votre calendrier.</p>}
        </form>
        <aside className="booking-summary">
          <span>Récapitulatif</span><h2>{service}</h2>
          <p><b>{professional || 'Professionnel à confirmer'}</b></p>
          <p>{new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} · {time}</p>
          <p>{address}</p>
        </aside>
      </div>
    </div>
  );
}
