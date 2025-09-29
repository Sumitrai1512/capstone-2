import type { Metadata } from 'next';
import LoginForm from '@/components/forms/LoginForm';

export const metadata: Metadata = {
  title: 'Login - Capstone App',
  description: 'Login to your account',
};

export default function LoginPage() {
  return <LoginForm />;
}