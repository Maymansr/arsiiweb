import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function SiteHeader({ theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Serbiny - accueil">
          <span className="brand-mark">s</span>
          <span>serbiny<span className="brand-dot">.</span></span>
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
            <Link className="nav-login" to="/login" onClick={closeMenu}>Connexion</Link>
            <Link className="button button-small" to="/register" onClick={closeMenu}>Devenir pro <span aria-hidden="true">↗</span></Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
