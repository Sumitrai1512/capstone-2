'use client'

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setButtonStatus, clearSuggestions } from '@/store/uiSlice';
import { logout } from '@/store/authSlice';
import { ButtonStatus } from '@/types';
import Button from '@/components/common/Button';
import ImageLogo from '@/components/common/ImageLogo';
import { userLogout } from '@/api/userLogout';

const NavBar: React.FC = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { buttonStatus} = useAppSelector((state) => state.ui);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLogin = () => {
    dispatch(setButtonStatus('signup'));
    dispatch(clearSuggestions());
    router.push('/loginform');
  };

  const handleSignup = () => {
    dispatch(setButtonStatus('login'));
    router.push('/signup');
  };

  const handleLogout = () => {
    // Remove the session (token) and navigate to the login page
    userLogout(() => router.push('/'), (status: ButtonStatus) => dispatch(setButtonStatus(status)));
    dispatch(logout());
  };

  return (
    <div className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-4 bg-white/95 backdrop-blur-xl shadow-xl border-b border-gray-200/50 z-50 transition-all duration-300 rounded-b-2xl mx-4 mt-2" style={{width: 'calc(100% - 2rem)'}}>
      <div className="transform hover:scale-105 transition-transform duration-300">
        <ImageLogo />
      </div>
      <div className="flex items-center gap-4">
        {!isAuthenticated ? (
          <>
            {buttonStatus === 'loginSignup' && (
              <>
                <Button title="Log In" onClick={handleLogin} />
                <Button title="Sign Up" onClick={handleSignup} />
              </>
            )}
            {buttonStatus === 'login' && (
              <Button title="Log In" onClick={handleLogin} />
            )}
            {buttonStatus === 'signup' && (
              <Button title="Sign Up" onClick={handleSignup} />
            )}
          </>
        ) : (
          <Button title="Log Out" onClick={handleLogout} />
        )}
      </div>
    </div>
  );
};

export default NavBar;
