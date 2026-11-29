import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import { Outlet } from 'react-router-dom';

export default function SiteLayout({ children, theme, onThemeToggle }) {
  return (
    <>
      <SiteHeader theme={theme} onThemeToggle={onThemeToggle} />
      <main>{children || <Outlet />}</main>
      <SiteFooter />
    </>
  );
}
