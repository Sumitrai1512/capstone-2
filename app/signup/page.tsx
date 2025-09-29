import type { Metadata } from 'next';
import SignupForm from '@/components/forms/SignupForm';

export const metadata: Metadata = {
  title: 'Sign Up - Capstone App',
  description: 'Create your account',
};

export default function SignupPage() {
  return <SignupForm />;
}