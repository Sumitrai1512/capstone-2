export interface User {
  id: string;
  email: string;
  name: string;
  // Add other user properties as needed
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface UIState {
  buttonStatus: 'loginSignup' | 'login' | 'signup';
  serverError: string;
  suggestions: string[];
  errorMessage: string | null;
}

export interface RootState {
  auth: AuthState;
  ui: UIState;
}

export type ButtonStatus = 'loginSignup' | 'login' | 'signup';

export interface SignupFormData {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  // Add other signup fields as needed
}
