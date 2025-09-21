import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute'; // Our "middleware"
import LoginPage from './pages/Login';
import InvoicesPage from './pages/Invoices';
import NotFoundPage from './pages/NotFoundPage';

const GuestRoute = () => {
  const token = localStorage.getItem('access_token');
  // If the user has a token (is logged in), redirect them away from guest pages.
  // Otherwise, show the guest page content (e.g., the Login form).
  return token ? <Navigate to="/invoices" replace /> : <Outlet />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* === Guest Routes === */}
        {/* We use our inline GuestRoute component here. */}
        {/* The logic is now self-contained within this file. */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* === Protected Routes === */}
        {/* Only accessible to users who ARE logged in. */}
        <Route element={<ProtectedRoute />}>
          <Route path="/invoices" element={<InvoicesPage />} />
        </Route>

        {/* === Root Redirect === */}
        <Route
          path="/"
          element={
            localStorage.getItem('access_token') ? (
              <Navigate to="/invoices" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* === Catch-All 404 Route === */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;