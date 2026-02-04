import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import Context
import { AuthProvider } from './context/AuthContext';

// Import Components
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';

// Import Pages
import Login from './pages/Login';
import VisitorRegistration from './pages/VisitorRegistration';
import VisitorPass from './pages/VisitorPass';
import VisitorDashboard from './pages/VisitorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SecurityScanner from './pages/SecurityScanner';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route - Login */}
          <Route 
            path="/" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />

          {/* Visitor Routes - Login Required */}
          <Route 
            path="/register" 
            element={
              <ProtectedRoute allowedRoles={['visitor', 'admin']}>
                <VisitorRegistration />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/visitor-pass" 
            element={
              <ProtectedRoute allowedRoles={['visitor', 'admin']}>
                <VisitorPass />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/visitor-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['visitor', 'admin']}>
                <VisitorDashboard />
              </ProtectedRoute>
            } 
          />

          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />

          {/* Security Routes */}
          <Route 
            path="/security" 
            element={
              <ProtectedRoute allowedRoles={['security']}>
                <SecurityScanner />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
