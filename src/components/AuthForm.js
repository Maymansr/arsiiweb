import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const [error, setError] = useState('');
  const [role, setRole] = useState('customer');
  const [submitting, setSubmitting] = useState(false);
  const { register, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      const selectedRole = isRegister ? form.get('role') : role;
      const authenticatedRole = isRegister
        ? await register({
            name: form.get('name'),
            email: form.get('email'),
            password: form.get('password'),
            role: selectedRole,
          })
        : await login({
            email: form.get('email'),
            password: form.get('password'),
            role,
          });
      const destination = returnTo || (authenticatedRole === 'professional'
        ? '/professional/dashboard'
        : '/customer/home');
      navigate(destination, { replace: true });
    } catch (authError) {
      setError(authError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <div className="eyebrow">{isRegister ? 'REJOIGNEZ LA COMMUNAUTÉ' : 'RAVI DE VOUS REVOIR'}</div>
        <h1>{isRegister ? 'Bienvenue chez Serbiny.' : 'Content de vous revoir.'}</h1>
        <p className="auth-intro">
          {isRegister
            ? 'Choisissez votre profil pour accéder à l’espace adapté.'
            : 'Connectez-vous pour retrouver votre espace Serbiny.'}
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <label>
                Votre nom
                <input name="name" required autoComplete="name" placeholder="Ex. Amira Ben Salem" />
              </label>
              <fieldset className="auth-role-picker">
                <legend>Je m’inscris comme</legend>
                <label><input type="radio" name="role" value="customer" defaultChecked /> <span><strong>Client</strong><small>Je demande des services</small></span></label>
                <label><input type="radio" name="role" value="professional" /> <span><strong>Professionnel</strong><small>Je propose mes services</small></span></label>
              </fieldset>
            </>
          )}
          {!isRegister && (
            <fieldset className="auth-role-picker">
              <legend>Je me connecte comme</legend>
              <label><input type="radio" name="role" value="customer" checked={role === 'customer'} onChange={() => setRole('customer')} /> <span><strong>Client</strong></span></label>
              <label><input type="radio" name="role" value="professional" checked={role === 'professional'} onChange={() => setRole('professional')} /> <span><strong>Professionnel</strong></span></label>
            </fieldset>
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
          {error && <p className="form-feedback auth-error" role="alert">{error}</p>}
          <button className="button button-full" type="submit" disabled={submitting}>
            {submitting ? 'Veuillez patienter…' : isRegister ? 'Créer mon compte' : 'Se connecter'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? 'Déjà inscrit ?' : 'Pas encore de compte ?'}{' '}
          <Link
            to={isRegister ? '/login' : '/register'}
            state={returnTo ? { from: returnTo } : undefined}
          >
            {isRegister ? 'Se connecter' : 'Créer un compte'}
          </Link>
        </p>
        <p className="auth-return">
          <Link to="/">← Retour au site</Link>
        </p>
      </div>
    </section>
  );
}
