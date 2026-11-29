import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function RoleLayout({ children, role, theme, onThemeToggle }) {
  const navigate = useNavigate();
  const links = role === 'customer'
    ? [
        ['/customer/home', 'Accueil'],
        ['/customer/bookings', 'Mes rendez-vous'],
        ['/customer/calendar', 'Mon calendrier'],
        ['/customer/my-home', 'Ma maison'],
        ['/customer/professionals', 'Mes pros'],
      ]
    : role === 'professional'
      ? [
          ['/professional/dashboard', 'Tableau de bord'],
          ['/professional/availability', 'Disponibilités'],
          ['/professional/bookings', 'Réservations'],
          ['/professional/earnings', 'Revenus'],
          ['/professional/profile', 'Mon profil'],
        ]
      : [
          ['/admin/dashboard', 'Vue générale'],
          ['/admin/requests', 'Demandes'],
          ['/admin/bookings', 'Réservations'],
          ['/admin/customers', 'Clients'],
          ['/admin/professionals', 'Professionnels'],
          ['/admin/payments', 'Paiements'],
          ['/admin/support', 'Support'],
        ];

  return (
    <div className={`role-shell role-${role}`}>
      <aside className="role-sidebar">
        <Link className="brand role-brand" to="/">
          <span className="brand-mark">s</span><span>serbiny<span className="brand-dot">.</span></span>
        </Link>
        <nav aria-label={`Navigation ${role}`}>
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <button className="sidebar-public" type="button" onClick={() => navigate('/')}>Retour au site</button>
      </aside>
      <div className="role-main">
        <header className="role-header">
          <span>{role === 'customer' ? 'Mon espace' : role === 'professional' ? 'Espace professionnel' : 'Administration'}</span>
          <button type="button" className="theme-toggle" onClick={onThemeToggle} aria-label={theme === 'light' ? 'Activer le thème sombre' : 'Activer le thème clair'}>
            {theme === 'light' ? '☾' : '☀'}
          </button>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
