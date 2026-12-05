import { Link } from 'react-router-dom';

export default function ServiceAuthPrompt({ serviceName, returnTo, professionalRestricted, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal-card service-auth-prompt"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-auth-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fermer">×</button>
        <span className="eyebrow">{professionalRestricted ? 'RÉSERVATION CLIENT' : 'UNE DERNIÈRE ÉTAPE'}</span>
        <h2 id="service-auth-title">
          {professionalRestricted ? 'Réservation réservée aux clients' : 'Pour continuer'}
        </h2>
        {professionalRestricted ? (
          <p>Votre compte professionnel ne peut pas demander des services comme un client.</p>
        ) : (
          <>
            <p>You need to sign in to request a service.</p>
            {serviceName && <p className="auth-return-service">Vous souhaitez demander : <strong>{serviceName}</strong></p>}
            <div className="auth-prompt-actions">
              <Link className="button" to="/login" state={{ from: returnTo }} onClick={onClose}>Sign In</Link>
              <Link className="button button-outline" to="/register" state={{ from: returnTo }} onClick={onClose}>Create an Account</Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
