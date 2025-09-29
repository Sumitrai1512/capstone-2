import axios from 'axios';
import { toast } from 'react-toastify';
import { SignupFormData } from '@/validations/signupSchema';
import { ButtonStatus } from '@/types';

const API_URL = 'http://localhost:8080/api/signup';

export async function onSubmitSignup(
  data: SignupFormData, 
  navigate: () => void, 
  setSuggestions: (suggestions: string[]) => void, 
  setButtonStatus: (status: ButtonStatus) => void
): Promise<void> {
  try {
    const response = await axios.post(API_URL, data);
    
    // const response = signupResponse.success;
    // const response = signupResponse.userExists;
    // const response = signupResponse.validationError;
    // const response = signupResponse.notFound;
    // const response = signupResponse.serverError;

    // if backend returns 200 (success)
    if (response.status === 200) {
      toast.success(response.data.message);
      setSuggestions([]);
      setButtonStatus('signup');
      navigate();
    } else {
      throw {
        response: response
      };
    }

  } catch (error: any) {
    if (error.response) {
      // Backend responded with error status
      const { status, data } = error.response;

      if (status === 409) {
        // user already exists
        setSuggestions(data.suggestions || []);
      } else if (status === 400) {
        // validation failed
        toast.error(data.error || data.message || 'Validation failed');
        toast.error(data.message || '');
        
      } else {
        toast.error(data.message || 'Something went wrong');
      }
    } else if (error.request) {
      // No response from server (network error)
      toast.error('No response from server. Please try again.');
    } else {
      // Other unexpected errors
      toast.error('Unexpected error: ' + error.message);
    }

    console.error('Signup error:', error);
  }
}
