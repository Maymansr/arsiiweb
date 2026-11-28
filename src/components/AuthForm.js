import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <div className="eyebrow">{isRegister ? 'REJOIGNEZ LA COMMUNAUTÉ' : 'RAVI DE VOUS REVOIR'}</div>
        <h1>{isRegister ? 'Bienvenue chez Serbiny.' : 'Content de vous revoir.'}</h1>
        <p className="auth-intro">
          {isRegister
            ? 'Cette inscription est une démonstration et ne crée pas de compte.'
            : 'La connexion est une démonstration et ne vérifie aucun compte.'}
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <label>
              Votre nom
              <input name="name" required autoComplete="name" placeholder="Ex. Amira Ben Salem" />
            </label>
          )}
          <label>
            Adresse e-mail
            <input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.tn" />
          </label>
          <label>
            Mot de passe
            <input
              name="password"
              type="password"
              required
              minLength="6"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              placeholder="6 caractères minimum"
            />
          </label>
          {submitted && (
            <p className="form-feedback" role="status">
              Démonstration uniquement : aucune donnée n'a été envoyée ni enregistrée.
            </p>
          )}
          <button className="button button-full" type="submit">
            {isRegister ? 'Créer mon compte démo' : 'Se connecter (démo)'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? 'Déjà inscrit ?' : 'Pas encore de compte ?'}{' '}
          <Link to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Se connecter' : 'Créer un compte démo'}
          </Link>
        </p>
      </div>
    </section>
  );
}
