import { Navigate } from 'react-router-dom';
import { getStoredUser } from '../services/authService';

export default function ProtectedRoute({ children, roles }) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (!token) return <Navigate to="/login" replace />;

  if (roles && roles.length) {
    const user = getStoredUser();
    const role = (user?.role || user?.Role || user?.userRole || user?.type || '').toString().toLowerCase();
    const allowed = roles.map(r => r.toLowerCase());
    if (!allowed.includes(role)) {
      return <Navigate to="/home" replace />;
    }
  }

  return children;
}
