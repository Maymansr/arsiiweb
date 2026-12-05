import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import { Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function SiteLayout({ children }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <SiteHeader theme={theme} onThemeToggle={toggleTheme} />
      <main>{children || <Outlet />}</main>
      <SiteFooter />
    </>
  );
}
