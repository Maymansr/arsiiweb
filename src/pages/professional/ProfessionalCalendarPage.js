import { useMemo, useState } from 'react';
import CalendarView from '../../components/CalendarView';
import { useApp } from '../../context/AppContext';
import { professionals } from '../../data';
import { professionalPeriods } from '../../data/professionalStats';

const currentProfessional = professionals.find((professional) => professional.id === 'karim-ben-salem');

export default function ProfessionalCalendarPage() {
  const { appointments } = useApp();
  const [period, setPeriod] = useState('week');
  const [view, setView] = useState('month');
  const [date, setDate] = useState(() => new Date());
  const stats = professionalPeriods[period];
  const ownAppointments = useMemo(() => appointments
    .filter((appointment) => appointment.professional === currentProfessional.name)
    .sort((first, second) => `${first.date} ${first.time}`.localeCompare(`${second.date} ${second.time}`)),
  [appointments]);
  const calendarItems = useMemo(() => ownAppointments.reduce((itemsByDate, appointment) => {
    itemsByDate[appointment.date] = [...(itemsByDate[appointment.date] || []), appointment];
    return itemsByDate;
  }, {}), [ownAppointments]);

  return (
    <div className="role-page">
      <div className="role-page-heading">
        <div><span>Organisation et activité</span><h1>Mon calendrier</h1></div>
        <div className="period-selector" aria-label="Période des statistiques">
          {Object.keys(professionalPeriods).map((item) => (
            <button type="button" key={item} className={period === item ? 'active' : ''} onClick={() => setPeriod(item)}>
              {item === 'week' ? 'Semaine' : item === 'month' ? 'Mois' : 'Année'}
            </button>
          ))}
        </div>
      </div>

      <section aria-label="Statistiques de votre activité">
        <div className="stat-grid">
          <article><span>Réservations</span><strong>{stats.bookings}</strong></article>
          <article><span>Revenus générés</span><strong>{stats.earned.toLocaleString('fr-TN')} TND</strong></article>
          <article><span>Note moyenne</span><strong>★ {stats.rating}</strong></article>
          <article><span>Familles servies</span><strong>{stats.families}</strong></article>
        </div>
      </section>

      <section className="role-section">
        <div className="role-section-heading">
          <div><span>Travail effectué</span><h2>Activité sur la période</h2></div>
        </div>
        <div className="activity-chart" aria-label="Nombre d'interventions par période">
          {stats.activity.map((value, index) => (
            <div key={index}>
              <span title={`${value} interventions`} style={{ height: `${Math.max(18, value * 3)}px` }} />
              <small>{index + 1}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="role-section">
        <div className="role-section-heading">
          <div><span>Planification</span><h2>Mes rendez-vous</h2></div>
        </div>
        <CalendarView view={view} setView={setView} date={date} setDate={setDate} items={calendarItems} />
        <div className="calendar-appointments">
          <h2>Interventions planifiées</h2>
          {ownAppointments.length ? ownAppointments.map((appointment) => (
            <div className="appointment-row" key={appointment.id}>
              <time><b>{appointment.date.slice(-5).replace('-', '/')}</b><span>{appointment.time}</span></time>
              <div><b>{appointment.title}</b><span>{appointment.address} · {appointment.service}</span></div>
              <span className="status-pill">{appointment.status}</span>
            </div>
          )) : <p>Aucun rendez-vous planifié pour le moment.</p>}
        </div>
      </section>
    </div>
  );
}
