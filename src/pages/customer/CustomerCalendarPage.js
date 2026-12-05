import { useMemo, useState } from 'react';
import CalendarView from '../../components/CalendarView';
import { useApp } from '../../context/AppContext';

export default function CustomerCalendarPage() {
  const { appointments, updateAppointment, cancelAppointment } = useApp();
  const [view, setView] = useState('month');
  const [date, setDate] = useState(() => new Date());
  const [selected, setSelected] = useState(null);
  const sortedAppointments = [...appointments].sort((first, second) => `${first.date} ${first.time}`.localeCompare(`${second.date} ${second.time}`));
  const items = useMemo(() => sortedAppointments.reduce((result, item) => {
    result[item.date] = [...(result[item.date] || []), item];
    return result;
  }, {}), [sortedAppointments]);

  function handleAction(item) {
    setSelected(item);
  }

  return (
    <div className="role-page">
      <div className="role-page-heading"><div><span>Organisation</span><h1>Mon calendrier</h1></div></div>
      <CalendarView view={view} setView={setView} date={date} setDate={setDate} items={items} onDayAction={handleAction} />
      <div className="calendar-appointments">
        <h2>Mes interventions</h2>
        {sortedAppointments.map((item) => (
          <div className="appointment-row" key={item.id}>
            <time><b>{item.date.slice(-5).replace('-', '/')}</b><span>{item.time}</span></time>
            <div><b>{item.title}</b><span>{item.professional} · {item.address}</span><span>{item.estimatedPrice == null ? 'Prix à confirmer' : `À partir de ${item.estimatedPrice} TND`} · Durée estimée : {item.estimatedDuration || 'à confirmer'}</span></div>
            <span className="status-pill">{item.status}</span>
            <button type="button" className="small-button" onClick={() => setSelected(item)}>Modifier</button>
            <button type="button" className="small-button danger" onClick={() => cancelAppointment(item.id)}>Annuler</button>
          </div>
        ))}
      </div>
      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <div className="modal-card" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Fermer">×</button>
            <span className="eyebrow">MODIFIER LE RENDEZ-VOUS</span>
            <h2>{selected.title}</h2>
            <p>Prix initial estimé : {selected.estimatedPrice == null ? 'à confirmer' : `à partir de ${selected.estimatedPrice} TND`}</p>
            <p>Durée probable : {selected.estimatedDuration || 'à confirmer'}</p>
            <label>Date<input type="date" value={selected.date} onChange={(event) => setSelected({ ...selected, date: event.target.value })} /></label>
            <label>Heure<input type="time" value={selected.time} onChange={(event) => setSelected({ ...selected, time: event.target.value })} /></label>
            <button type="button" className="button" onClick={() => { updateAppointment(selected.id, selected); setSelected(null); }}>Enregistrer</button>
          </div>
        </div>
      )}
    </div>
  );
}
