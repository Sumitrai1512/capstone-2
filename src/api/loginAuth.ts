import axios from 'axios';
import { toast } from 'react-toastify';
import { User } from '@/types';
import { LoginFormData } from '@/validations/loginSchema';

const API_URL = 'http://localhost:8080/api/auth/login';
const ACCESS_URL = 'http://localhost:8080/api/auth/user';

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export async function loginUser(data: LoginFormData): Promise<User> {
  try {
    const response = await axios.post<LoginResponse>(API_URL, data);

    if (response.status === 200) {
      const { accessToken, refreshToken, tokenType } = response.data;

      // Store tokens based on rememberMe
      if (data.rememberMe) {
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
      } else {
        sessionStorage.setItem('accessToken', accessToken);
        sessionStorage.setItem('refreshToken', refreshToken);
      }

      // Fetch user details using accessToken
      try {
        const accessRes = await axios.post<User>(ACCESS_URL, {}, {
          headers: {
            'Authorization': `${tokenType || 'Bearer'} ${accessToken}`
          }
        });

        if (accessRes.status === 200) {
          const user = accessRes.data;
          toast.success('Login successful!');
          return user;
        }
      } catch (refreshError) {
        console.log('User details fetch failed', refreshError);
        toast.error('Could not fetch user details. Please login again');
        throw new Error('Failed to fetch user details');
      }
    }

    throw new Error('Login failed');
  } catch (error: any) {
    console.error('Login error', error);

    if (error.response) {
      const { status, data } = error.response;
      let errorMessage = '';

      switch (status) {
        case 401:
          errorMessage = 'Incorrect password. Try again.';
          break;
        case 404:
          errorMessage = 'User not found. Please sign up first.';
          break;
        case 423:
          errorMessage = 'Too many failed attempts. Your account is temporary locked';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = data.message || 'Login failed.';
      }

      throw new Error(errorMessage);
    } else if (error.request) {
      throw new Error('No response from server. Check your connection.');
    } else {
      throw new Error('Unexpected error: ' + error.message);
    }
  }
}
