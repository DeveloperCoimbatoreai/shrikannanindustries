import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@kannan/ui';
import { AuthProvider, ProtectedRoute } from './context/AuthContext';
import AdminLayout from './components/AdminLayout';
import LoginPage from './pages/LoginPage';
import CommercialAdminPage from './pages/CommercialAdminPage';
import HomeInteriorsAdminPage from './pages/HomeInteriorsAdminPage';
import ContactAdminPage from './pages/ContactAdminPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/commercial" replace />} />
            <Route path="commercial" element={<CommercialAdminPage />} />
            <Route path="home-interiors" element={<HomeInteriorsAdminPage />} />
            <Route path="contact" element={<ContactAdminPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/commercial" replace />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}
