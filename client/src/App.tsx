import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute"; // Our "middleware"
import LoginPage from "./pages/Login";
import InvoicesPage from "./pages/Invoices";
import NotFoundPage from "./pages/NotFoundPage";

const GuestRoute = () => {
  const token = localStorage.getItem("access_token");
  return token ? <Navigate to="/invoices" replace /> : <Outlet />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/invoices" element={<InvoicesPage />} />
        </Route>

        <Route
          path="/"
          element={
            localStorage.getItem("access_token") ? (
              <Navigate to="/invoices" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
