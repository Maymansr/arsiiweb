import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark">s</span><span>serbiny<span className="brand-dot">.</span></span>
          </Link>
          <p>Les bons pros, près de chez vous.<br />Un quotidien plus simple, partout en Tunisie.</p>
        </div>
        <div>
          <h3>Découvrir</h3>
          <Link to="/services">Tous les services</Link>
          <Link to="/professionals">Nos professionnels</Link>
          <Link to="/about">Comment ça marche</Link>
        </div>
        <div>
          <h3>À votre écoute</h3>
          <Link to="/contact">Nous contacter</Link>
          <a href="mailto:bonjour@serbiny.tn">bonjour@serbiny.tn</a>
          <span>Tunis, Tunisie</span>
        </div>
        <div className="footer-note">
          <span className="footer-leaf">✳</span>
          <p>Les petites réparations<br />font les grandes journées.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Serbiny. Fait avec soin en Tunisie.</span>
        <span>Une vitrine de démonstration — les demandes ne sont pas envoyées.</span>
      </div>
    </footer>
  );
}
