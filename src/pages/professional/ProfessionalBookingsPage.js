import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ProfessionalBookingsPage() {
  const { appointments, updateAppointment } = useApp();
  const [filter, setFilter] = useState('Tous');
  const visible = appointments.filter((item) => filter === 'Tous' || item.status === filter);
  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Planification</span><h1>Mes réservations</h1></div></div>
      <div className="filter-chips">{['Tous', 'Confirmé', 'À confirmer'].map((item) => <button type="button" key={item} className={`filter-chip${filter === item ? ' active' : ''}`} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <div className="booking-table">{visible.map((item) => <article key={item.id}><time>{item.date}<b>{item.time}</b></time><div><b>{item.title}</b><span>{item.address}</span></div><span className="status-pill">{item.status}</span><button type="button" className="small-button" onClick={() => updateAppointment(item.id, { status: item.status === 'Confirmé' ? 'À confirmer' : 'Confirmé' })}>{item.status === 'Confirmé' ? 'Mettre en attente' : 'Confirmer'}</button></article>)}</div>
    </div>
  );
}
