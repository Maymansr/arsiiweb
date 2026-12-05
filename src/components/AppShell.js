import { useTheme } from '../context/ThemeContext';

export default function AppShell({ children }) {
  const { theme } = useTheme();

  return <div className="app-shell" data-theme={theme}>{children}</div>;
}
