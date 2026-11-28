import { Link } from 'react-router-dom';

export default function NotFoundContent() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>Oups, cette page a pris congé.</h1>
      <p>Mais les bons pros, eux, sont toujours là.</p>
      <Link className="button" to="/">Retour à l'accueil <span aria-hidden="true">→</span></Link>
    </section>
  );
}
