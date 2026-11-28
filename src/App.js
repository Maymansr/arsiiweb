import { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout';
import AppRoutes from './routes/AppRoutes';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('serbiny-theme') || 'light');

  useEffect(() => {
    localStorage.setItem('serbiny-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light');
  }

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="app-shell" data-theme={theme}>
        <SiteLayout theme={theme} onThemeToggle={toggleTheme}>
          <AppRoutes />
        </SiteLayout>
      </div>
    </BrowserRouter>
  );
}
