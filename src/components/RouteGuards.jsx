import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

/**
 * Wraps a route that requires authentication.
 * Redirects to /login if the user is not logged in.
 */
export const PrivateRoute = ({ children }) => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

/**
 * Wraps a route that should only be visible when logged OUT.
 * Redirects to /dashboard if the user is already logged in.
 */
export const PublicRoute = ({ children }) => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  return !isLoggedIn ? children : <Navigate to="/dashboard" replace />;
};
