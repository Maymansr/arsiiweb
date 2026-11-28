import { useState } from 'react';
import PageFrame from '../components/PageFrame';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <PageFrame
      eyebrow="ON EST LÀ POUR VOUS"
      title="On en parle ?"
      highlight="Écrivez-nous."
      intro="Une question, une idée ou juste envie de dire bonjour ? Notre boîte à messages est ouverte."
    >
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-details">
            <div className="eyebrow">RESTONS EN CONTACT</div>
            <h2>Un mot suffit.</h2>
            <p>Cette maquette ne transmet pas les messages, mais vous pouvez découvrir les interactions du formulaire.</p>
            <a href="mailto:bonjour@serbiny.tn" className="contact-detail">
              <span>✉</span>
              <span><small>Notre adresse</small><b>bonjour@serbiny.tn</b></span>
            </a>
            <div className="contact-detail">
              <span>⌖</span>
              <span><small>Notre coin de Tunisie</small><b>Tunis, Tunisie</b></span>
            </div>
          </div>
          <form className="form-card" onSubmit={handleSubmit}>
            <label>
              Votre nom
              <input name="name" required placeholder="Ex. Amira Ben Salem" />
            </label>
            <label>
              Votre adresse e-mail
              <input name="email" type="email" required placeholder="bonjour@exemple.tn" />
            </label>
            <label>
              Votre message
              <textarea name="message" rows="5" required placeholder="Dites-nous tout..." />
            </label>
            {sent && (
              <p className="form-feedback" role="status">
                Merci pour votre message ! Ceci est une démonstration, rien n'a été envoyé.
              </p>
            )}
            <button className="button" type="submit">Envoyer le message <span aria-hidden="true">→</span></button>
          </form>
        </div>
      </section>
    </PageFrame>
  );
}
