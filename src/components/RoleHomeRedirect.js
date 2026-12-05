import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleHomeRedirect({ children }) {
  const { isAuthenticated, currentUser } = useAuth();
  if (!isAuthenticated) return children;
  if (currentUser.role === 'professional') return <Navigate to="/professional/dashboard" replace />;
  if (currentUser.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/customer/home" replace />;
}
