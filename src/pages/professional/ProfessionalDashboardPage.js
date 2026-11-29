import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const periods = {
  week: { earned: 860, target: 1200, bookings: 18, rating: 4.9, streak: 12, families: 31, activity: [3, 5, 4, 7, 6, 2, 1] },
  month: { earned: 3420, target: 4500, bookings: 64, rating: 4.8, streak: 12, families: 58, activity: [12, 18, 15, 19] },
  year: { earned: 28450, target: 36000, bookings: 482, rating: 4.9, streak: 12, families: 220, activity: [38, 44, 49, 46, 53, 58] },
};

export default function ProfessionalDashboardPage() {
  const [period, setPeriod] = useState('week');
  const stats = periods[period];
  const { appointments } = useApp();
  return (
    <div className="role-page pro-dashboard">
      <div className="role-page-heading"><div><span>Bonjour Karim</span><h1>Votre activité</h1></div><div className="period-selector">{Object.keys(periods).map((item) => <button type="button" key={item} className={period === item ? 'active' : ''} onClick={() => setPeriod(item)}>{item === 'week' ? 'Semaine' : item === 'month' ? 'Mois' : 'Année'}</button>)}</div></div>
      <section className="earnings-card">
        <div><span>Objectif de revenus</span><strong>{stats.earned.toLocaleString('fr-TN')} TND</strong><small>sur {stats.target.toLocaleString('fr-TN')} TND</small></div>
        <div className="progress-track"><span style={{ width: `${Math.min(100, stats.earned / stats.target * 100)}%` }} /></div>
      </section>
      <div className="stat-grid">
        {[['Réservations', stats.bookings], ['Note moyenne', `★ ${stats.rating}`], ['Jours consécutifs', stats.streak], ['Familles servies', stats.families]].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}
      </div>
      <div className="pro-dashboard-columns">
        <section className="role-section"><div className="role-section-heading"><div><span>Activité</span><h2>Travail effectué</h2></div></div><div className="activity-chart">{stats.activity.map((value, index) => <div key={index}><span style={{ height: `${Math.max(18, value * 3)}px` }} /><small>{index + 1}</small></div>)}</div></section>
        <section className="role-section"><div className="role-section-heading"><div><span>À venir</span><h2>Prochains rendez-vous</h2></div><Link to="/professional/bookings">Tous les rendez-vous</Link></div>{appointments.slice(0, 3).map((item) => <div className="pro-appointment" key={item.id}><time>{item.time}</time><div><b>{item.title}</b><span>{item.address}</span></div></div>)}</section>
      </div>
    </div>
  );
}
