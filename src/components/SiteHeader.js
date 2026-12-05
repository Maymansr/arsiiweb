import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SiteHeader({ theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate('/', { replace: true });
  }

  const dashboardTo = currentUser?.role === 'professional'
    ? '/professional/dashboard'
    : '/customer/home';

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Serbiny - accueil">
          <img className="brand-logo" src="/images/serbiny-logo.png" alt="Serbiny - Home Services" />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navigation principale">
          <NavLink to="/" end onClick={closeMenu}>Accueil</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/professionals" onClick={closeMenu}>Professionnels</NavLink>
          <NavLink to="/about" onClick={closeMenu}>À propos</NavLink>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onThemeToggle}
              aria-label={theme === 'light' ? 'Activer le thème sombre' : 'Activer le thème clair'}
              title={theme === 'light' ? 'Mode sombre' : 'Mode clair'}
            >
              {theme === 'light' ? '☾' : '☀'}
            </button>
            {isAuthenticated ? (
              <>
                <Link className="nav-login" to={dashboardTo} onClick={closeMenu}>Mon espace</Link>
                <button type="button" className="header-logout" onClick={handleLogout}>Déconnexion</button>
              </>
            ) : (
              <>
                <Link className="nav-login" to="/login" onClick={closeMenu}>Connexion</Link>
                <Link className="button button-small" to="/register" onClick={closeMenu}>Créer un compte <span aria-hidden="true">↗</span></Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
