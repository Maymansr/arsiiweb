import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  window.localStorage.removeItem('serbiny-theme');
});

test('renders the Serbiny home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /un coup de main/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /navigation principale/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /plomberie/i })).toHaveAttribute('href', '/services/plomberie');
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
