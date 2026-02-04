import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to appropriate page based on user role
    switch (user?.role) {
      case 'admin':
        return <Navigate to="/admin" replace />;
      case 'security':
        return <Navigate to="/security" replace />;
      case 'visitor':
        return <Navigate to="/register" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
};

export const PublicRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    // Redirect authenticated users to their role-specific page
    switch (user?.role) {
      case 'admin':
        return <Navigate to="/admin" replace />;
      case 'security':
        return <Navigate to="/security" replace />;
      case 'visitor':
        return <Navigate to="/register" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
};
