import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfessionalCard from '../components/ProfessionalCard';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { professionals, services, steps } from '../data';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();
    navigate(`/professionals?q=${encodeURIComponent(search.trim())}`);
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> LES PROS DE CHEZ VOUS</div>
            <h1>Un coup de main<br />pour <span>tout arranger.</span></h1>
            <p className="hero-lede">Plombier, peintre ou as du ménage ? Trouvez la bonne personne, près de chez vous.</p>
            <form className="hero-search" onSubmit={handleSearch}>
              <span className="search-icon" aria-hidden="true">⌕</span>
              <label className="sr-only" htmlFor="home-search">Quel service recherchez-vous ?</label>
              <input
                id="home-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="De quoi avez-vous besoin ?"
              />
              <button className="button" type="submit">Trouver un pro <span aria-hidden="true">→</span></button>
            </form>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>👨🏻</span><span>👩🏽</span><span>👨🏽</span><span className="avatar-count">+2k</span>
              </div>
              <p><strong>Des pros de confiance</strong><br />recommandés par vos voisins</p>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration d'un professionnel prêt à aider">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sun" />
            <div className="hero-home">
              <div className="home-roof" />
              <div className="home-wall">
                <div className="home-window" />
                <div className="home-door" />
                <div className="home-plant">✿</div>
              </div>
            </div>
            <div className="floating-note note-top"><span>✦</span> Un pro, en toute confiance</div>
            <div className="floating-note note-bottom"><span className="note-check">✓</span><span><b>Besoin réglé !</b><small>Simple comme bonjour</small></span></div>
            <span className="art-spark spark-one">✳</span>
            <span className="art-spark spark-two">✦</span>
          </div>
        </div>
        <div className="hero-wave" aria-hidden="true" />
      </section>

      <section className="section section-categories">
        <div className="container">
          <SectionHeading
            eyebrow="UN PETIT COUP DE MAIN ?"
            title="De quoi avez-vous besoin ?"
            description="Les talents qu'il vous faut, à deux pas de chez vous."
            link="/services"
            linkLabel="Voir tous les services"
          />
          <div className="service-grid">
            {services.slice(0, 6).map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="NOS PÉPITES LOCALES"
            title="Des pros qu'on recommande"
            description="Des gens passionnés, des voisins satisfaits. Le bon match est juste ici."
            link="/professionals"
            linkLabel="Voir tous les pros"
          />
          <div className="professional-grid">
            {professionals.slice(0, 3).map((professional) => (
              <ProfessionalCard key={professional.id} professional={professional} />
            ))}
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container how-layout">
          <div className="how-intro">
            <div className="eyebrow">FACILE, PROMIS</div>
            <h2>Et si ça devenait<br /><span>plus simple ?</span></h2>
            <p>Trois petites étapes et votre maison retrouve le sourire.</p>
            <Link className="button button-outline" to="/about">Comment ça marche <span aria-hidden="true">→</span></Link>
          </div>
          <div className="steps-list">
            {steps.map((step) => (
              <div className="step-item" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </div>
            ))}
          </div>
          <div className="how-stamp" aria-hidden="true">✦<span>SIMPLIFIONS<br />LE QUOTIDIEN</span>✦</div>
        </div>
      </section>

      <section className="trust-section">
        <div className="container trust-inner">
          <div><span className="trust-icon">♡</span><span><b>Des pros de confiance</b><small>Choisis avec soin, près de chez vous.</small></span></div>
          <div><span className="trust-icon">⌖</span><span><b>100 % local</b><small>Des talents partout en Tunisie.</small></span></div>
          <div><span className="trust-icon">☼</span><span><b>Simple et humain</b><small>Le bon contact, sans détour.</small></span></div>
        </div>
      </section>
    </>
  );
}
