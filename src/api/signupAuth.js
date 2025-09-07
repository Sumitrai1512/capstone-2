import axios from 'axios'
import { toast } from 'react-toastify';
import { signupResponse } from '../dummy/response';
const API_URL = "http://localhost:8080/api/signup";

export async function onSubmitSignup(data, navigate, setSuggestions, setButtonStatus) {
    try {
        // const response = await axios.post(API_URL, data);
        
        const response = signupResponse.success;
        // const response = signupResponse.userExists;
        // const response = signupResponse.validationError;
        // const response = signupResponse.notFound;
        // const response = signupResponse.serverError;

        // if backend returns 200 (success)
        if (response.status === 200) {
            toast.success(response.data.message)
            setSuggestions([])
            setButtonStatus("signup")
            navigate("/loginForm");
        } else {
            throw {
                response: response
            }
        }

    } catch (error) {
        if (error.response) {
            // Backend responded with error status
            const { status, data } = error.response;

            if (status === 409) {
                // user already exists
                setSuggestions(data.suggestions || []);
            } else if (status === 400) {
                // validation failed
                toast.success(data.error || data.message || "Validation failed");
                toast.success(data.message || "");
                
            } else {
                toast.success(data.message || "Something went wrong");
            }
        } else if (error.request) {
            // No response from server (network error)
            toast.success("No response from server. Please try again.");
        } else {
            // Other unexpected errors
            toast.success("Unexpected error: " + error.message);
        }

        console.error("Signup error:", error);
    }
}
