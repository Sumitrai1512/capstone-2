
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");

  if (!token) {
    // If no token, redirect to login
    return <Navigate to="/loginform" replace />;
  }

  // If token exists, allow access
  return children;
}


