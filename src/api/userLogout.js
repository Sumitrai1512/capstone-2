import axios from "axios";
import { toast } from "react-toastify";

const LOGOUT_URL = "http://localhost:8080/api/auth/logout";

export async function userLogout(navigate, setButtonStatus) {
  try {
    const accessToken =
      localStorage.getItem("accessToken") || sessionStorage.getItem("accessToken");
    const refreshToken =
      localStorage.getItem("refreshToken") || sessionStorage.getItem("refreshToken");

    if (!accessToken || !refreshToken) {
      // no tokens → just clear UI and redirect
      clearTokens();
      setButtonStatus("signup");
      navigate("/loginForm");
      return;
    }

    // send logout request to backend
    // await axios.post(LOGOUT_URL, {
    //   refreshToken,
    // });

    toast.success("Logged out successfully!");
  } catch (error) {
    console.error("Logout error:", error);

    if (error.response) {
      toast.error(error.response.data.message || "Logout failed.");
    } else {
      toast.error("Server not reachable during logout.");
    }
  } finally {
    // Always clear tokens client-side, even if backend fails
    clearTokens();
    setButtonStatus("signup");
    navigate("/loginForm");
  }
}

// helper function
function clearTokens() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  sessionStorage.removeItem("accessToken");
  sessionStorage.removeItem("refreshToken");
}
