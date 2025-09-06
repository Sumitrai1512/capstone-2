
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
<<<<<<< HEAD
  const token = localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");
=======
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
>>>>>>> 49691c2 (CSS of login and signup form)

  if (!token) {
    // If no token, redirect to login
    return <Navigate to="/loginform" replace />;
  }

  // If token exists, allow access
  return children;
}


