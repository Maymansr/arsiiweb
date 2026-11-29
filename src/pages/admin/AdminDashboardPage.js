import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function AdminDashboardPage() {
  const { requests, appointments } = useApp();
  return (
    <div className="role-page admin-dashboard">
      <div className="role-page-heading"><div><span>Pilotage SERBINY</span><h1>Vue générale</h1></div></div>
      <div className="admin-stat-grid">{[['Demandes', requests.length], ['Réservations', appointments.length], ['Professionnels actifs', '24'], ['Volume du mois', '18 420 TND']].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
      <div className="admin-columns">
        <section className="role-section"><div className="role-section-heading"><div><span>Temps réel</span><h2>Demandes entrantes</h2></div><Link to="/admin/requests">Gérer les demandes</Link></div>{requests.map((item) => <div className="admin-request-row" key={item.id}><div><b>{item.service}</b><span>{item.customer} · {item.city}</span></div><time>{item.date}<b>{item.time}</b></time><span className="status-pill">{item.status}</span></div>)}</section>
        <section className="role-section"><div className="role-section-heading"><div><span>Activité</span><h2>Réservations à venir</h2></div><Link to="/admin/bookings">Voir tout</Link></div>{appointments.slice(0, 3).map((item) => <div className="pro-appointment" key={item.id}><time>{item.time}</time><div><b>{item.title}</b><span>{item.professional}</span></div></div>)}</section>
      </div>
    </div>
  );
}
