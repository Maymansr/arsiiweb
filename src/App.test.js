import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  window.localStorage.removeItem('serbiny-theme');
  window.localStorage.removeItem('serbiny-appointments');
  window.localStorage.removeItem('serbiny-session');
  window.localStorage.removeItem('serbiny-accounts');
});

function setSession(role) {
  window.localStorage.setItem('serbiny-session', JSON.stringify({
    token: 'test-token',
    expiresAt: Date.now() + 60 * 60 * 1000,
    user: {
      id: `test-${role}`,
      name: role === 'professional' ? 'Karim Ben Salem' : 'Amira Ben Salem',
      email: `${role}@serbiny.tn`,
      role,
    },
  }));
}

test('renders the Serbiny home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /un coup de main/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /navigation principale/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /plomberie/i })).toHaveAttribute('href', '/services/plomberie');
});

test('authenticated users can return to the public home page without logging out', () => {
  setSession('professional');
  window.history.replaceState({}, '', '/professional/dashboard');
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Retour au site' }));

  expect(screen.getByRole('heading', { name: /un coup de main/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Mon espace' })).toHaveAttribute('href', '/professional/dashboard');
  expect(JSON.parse(window.localStorage.getItem('serbiny-session')).user.role).toBe('professional');
});

test('navigates to services and filters results', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Services', exact: true }));
  expect(screen.getByRole('heading', { name: /le bon savoir-faire/i })).toBeInTheDocument();

  fireEvent.change(screen.getByRole('textbox', { name: 'Rechercher un service' }), { target: { value: 'clima' } });
  expect(screen.getByText('1 service à découvrir')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: /climatisation/i }));
  expect(screen.getByRole('heading', { name: 'Climatisation' })).toBeInTheDocument();
});

test('toggles and persists the selected theme', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Activer le thème sombre' }));

  expect(document.querySelector('.app-shell')).toHaveAttribute('data-theme', 'dark');
  expect(window.localStorage.getItem('serbiny-theme')).toBe('dark');
});

test('shows a professional calendar and activity statistics', () => {
  setSession('professional');
  window.history.replaceState({}, '', '/professional/calendar');
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Mon calendrier' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Mes rendez-vous' })).toBeInTheDocument();
  expect(screen.getByText('18', { selector: 'strong' })).toBeInTheDocument();
  expect(screen.getByText('Réparation plomberie')).toBeInTheDocument();
  expect(screen.queryByText('Nettoyage du salon')).not.toBeInTheDocument();
});

test('books a service and adds its price and duration to the customer calendar', () => {
  setSession('customer');
  window.history.replaceState({}, '', '/customer/home');
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Réserver Plomberie' }));
  expect(screen.getByRole('dialog', { name: 'Réserver Plomberie' })).toBeInTheDocument();
  expect(screen.getByText('À partir de 80 TND')).toBeInTheDocument();
  expect(screen.getByText('1 h')).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Date souhaitée'), { target: { value: '2026-12-10' } });
  fireEvent.click(screen.getByRole('button', { name: 'Confirmer et ajouter à mon calendrier' }));
  fireEvent.click(screen.getByRole('link', { name: 'Voir mon calendrier' }));

  expect(screen.getByRole('heading', { name: 'Mon calendrier' })).toBeInTheDocument();
  const appointment = screen.getByText('Intervention Plomberie').closest('.appointment-row');
  expect(appointment).toHaveTextContent('À partir de 80 TND · Durée estimée : 1 h');

  expect(screen.queryByRole('link', { name: 'Espace professionnel' })).not.toBeInTheDocument();
});
