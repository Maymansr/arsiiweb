import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import PageFrame from '../components/PageFrame';
import { steps } from '../data';

export default function AboutPage() {
  return (
    <PageFrame
      eyebrow="RAVIS DE VOUS RENCONTRER"
      title="Le bon coup de main,"
      highlight="à la tunisienne."
      intro="Serbiny rapproche les foyers tunisiens des pros qui savent faire la différence."
    >
      <section className="section">
        <div className="container about-layout">
          <div className="about-copy">
            <div className="eyebrow">NOTRE IDÉE</div>
            <h2>Plus de confiance,<br />moins de tracas.</h2>
            <p>
              Une petite fuite, une envie de renouveau, ou juste besoin d'un coup de main ?
              Trouver un professionnel de confiance ne devrait pas être compliqué.
            </p>
            <p>
              Serbiny est une vitrine locale qui met en lumière les artisans et professionnels
              des services à domicile, de Tunis à Sfax. Ici, on privilégie les échanges simples,
              les talents de proximité et les recommandations entre voisins.
            </p>
            <Link className="button" to="/professionals">Rencontrer les pros <span aria-hidden="true">→</span></Link>
          </div>
          <div className="about-stats">
            <div><b>100 %</b><span>ancré en Tunisie</span></div>
            <div><b>Tout près</b><span>des talents locaux</span></div>
            <div><b>Tout simple</b><span>du premier clic au contact</span></div>
            <span className="about-star" aria-hidden="true">✳</span>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="COMMENT ÇA MARCHE"
            title="Un service bien fait, en trois temps."
            description="Le chemin le plus court entre votre besoin et la bonne personne."
          />
          <div className="steps-list steps-horizontal">
            {steps.map((step) => (
              <div className="step-item" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
