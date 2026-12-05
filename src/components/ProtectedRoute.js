import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, roles }) {
  const { currentUser, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  if (roles && !roles.includes(currentUser.role)) {
    const destination = currentUser.role === 'professional'
      ? '/professional/dashboard'
      : currentUser.role === 'admin'
        ? '/admin/dashboard'
        : '/customer/home';
    return <Navigate to={destination} replace />;
  }
  return children;
}
