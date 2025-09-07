import axios from "axios";
import { toast } from "react-toastify";
import { loginResponse } from "../dummy/response";

const API_URL = "http://localhost:8080/api/auth/login";

export async function loginUser(
    data,
    navigate,
    setServerError,
    setLoading,
    setButtonStatus
) {
    try {
        setButtonStatus("signup");

        // const response = await axios.post(API_URL, data);

        const response = loginResponse.success;
        // const response = loginResponse.invalidPassword
        // const response = loginResponse.userNotFound;
        // const response = loginResponse.serverError;

        if (response.status === 200) {
            const { accessToken, refreshToken, tokenType } = response.data;
            setButtonStatus("logout");

            if (data.rememberMe) {
                localStorage.setItem("accessToken", accessToken);
                localStorage.setItem("refreshToken", refreshToken);
            } else {
                sessionStorage.setItem("accessToken", accessToken);
                sessionStorage.setItem("refreshToken", refreshToken);
            }

            toast.success("Login successful!");
            navigate("/work");
        } else {
            throw {
                response: response
            }
        }
    } catch (error) {
        console.error("Login error", error);

        if (error.response) {
            const { status, data } = error.response;

            switch (status) {
                case 401: // incorrect password
                    setServerError("Incorrect password. Try again.");
                    break;
                case 404: // user not found
                    setServerError("User not found. Please sign up first.");
                    break;
                case 423:
                    setServerError("Too many failed attempts. Your account is temporary locked")
                case 500: // server error
                    setServerError("Server error. Please try again later.");
                    toast.success("Server error. Please try again");
                    break;
                default: // any other failure
                    setServerError(data.message || "Login failed.");
            }
        } else if (error.request) {
            setServerError("No response from server. Check your connection.");
        } else {
            setServerError("Unexpected error: " + error.message);
        }
    } finally {
        setLoading(false);
    }
}
