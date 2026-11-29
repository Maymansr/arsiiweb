import { useState } from 'react';
import CalendarView from '../../components/CalendarView';
import { useApp } from '../../context/AppContext';

export default function ProfessionalAvailabilityPage() {
  const { availability, setAvailability, availabilityEnabled, setAvailabilityEnabled } = useApp();
  const [view, setView] = useState('week');
  const [date, setDate] = useState(new Date(2026, 10, 29));
  const [selectedType, setSelectedType] = useState('Disponible');
  const [start, setStart] = useState('08:00');
  const [end, setEnd] = useState('12:00');

  function keyForDate() {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function addSlot() {
    const key = keyForDate();
    setAvailability((current) => ({ ...current, [key]: [...(current[key] || []), { id: `slot-${Date.now()}`, start, end, type: selectedType }] }));
  }

  function removeSlot(id) {
    const key = keyForDate();
    setAvailability((current) => ({ ...current, [key]: (current[key] || []).filter((item) => item.id !== id) }));
  }

  function markUnavailable() {
    const key = keyForDate();
    setAvailability((current) => ({ ...current, [key]: [{ id: `slot-${Date.now()}`, start: '00:00', end: '24:00', type: 'Indisponible' }] }));
  }

  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Planning</span><h1>Mes disponibilités</h1></div><button type="button" className={`availability-switch${availabilityEnabled ? ' on' : ''}`} onClick={() => setAvailabilityEnabled(!availabilityEnabled)}><span /><b>{availabilityEnabled ? 'Disponible' : 'Indisponible'}</b></button></div>
      <div className="availability-controls"><label>Début<input type="time" value={start} onChange={(event) => setStart(event.target.value)} /></label><label>Fin<input type="time" value={end} onChange={(event) => setEnd(event.target.value)} /></label><label>Statut<select value={selectedType} onChange={(event) => setSelectedType(event.target.value)}><option>Disponible</option><option>Réservé</option><option>Pause</option><option>Indisponible</option></select></label><button type="button" className="button" onClick={addSlot}>Ajouter</button><button type="button" className="small-button danger" onClick={markUnavailable}>Jour indisponible</button></div>
      <CalendarView view={view} setView={setView} date={date} setDate={setDate} items={availability} itemType="availability" onDayAction={(item) => item.id && removeSlot(item.id)} />
      <div className="availability-legend"><span className="available">Disponible</span><span className="booked">Réservé</span><span className="break">Pause</span><span className="unavailable">Indisponible</span></div>
    </div>
  );
}
