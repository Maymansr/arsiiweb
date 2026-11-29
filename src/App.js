import { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AppProvider } from './context/AppContext';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('serbiny-theme') || 'light');

  useEffect(() => {
    localStorage.setItem('serbiny-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'light' ? '#F6F2EC' : '#24251F'
    );
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light');
  }

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppProvider>
        <div className="app-shell" data-theme={theme}>
          <AppRoutes theme={theme} onThemeToggle={toggleTheme} />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}
