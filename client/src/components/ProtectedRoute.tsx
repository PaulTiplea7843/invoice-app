import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // 1. The Check: Look for the authentication token.
  const token = localStorage.getItem('access_token');

  // 2. The Logic: Is the user authenticated?
  if (token) {
    // 3a. If YES, proceed: The <Outlet /> component is the key.
    // It tells React Router, "Everything is good, render the actual
    // child route component that the user was trying to access"
    // (e.g., <InvoicesPage />).
    // This is the equivalent of a backend middleware calling next().
    return <Outlet />;
  }

  // 3b. If NO, redirect: The <Navigate /> component changes the URL.
  // We send the unauthenticated user to the login page.
  // The 'replace' prop is important for good UX; it prevents the user
  // from using the browser's back button to get back to the page
  // they were just kicked out of.
  // This is the equivalent of a backend middleware calling res.redirect().
  return <Navigate to="/login" replace />;
};

export default ProtectedRoute;