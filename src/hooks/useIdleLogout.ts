import { useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { useAppDispatch } from '@/store/hooks';
import { setButtonStatus } from '@/store/uiSlice';
import { logout } from '@/store/authSlice';

const LOGOUT_URL = 'http://localhost:8080/api/auth/logout';
const REFRESH_URL = 'http://localhost:8080/api/auth/refresh';

export default function useIdleLogout(idleTimeout: number = 5000, refreshInterval: number = 10 * 60 * 1000): void {
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    let idleTimer: NodeJS.Timeout;
    let refreshTimer: NodeJS.Timeout;

    // Reset Idle timer
    const resetIdleTimer = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(handleLogout, idleTimeout);
    };

    const handleLogout = async () => {
      // Send logout request to backend
      try {
        const refreshToken = localStorage.getItem('refreshToken') || sessionStorage.getItem('refreshToken');

        if (refreshToken) {
          await axios.post(LOGOUT_URL, {
            refreshToken,
          });
        }
      } catch (err) {
        console.log('Logout request Failed', err);
      }

      // Clear auth data
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      sessionStorage.removeItem('accessToken');
      sessionStorage.removeItem('refreshToken');

      alert('You were logged out due to inactivity');
      dispatch(setButtonStatus('signup'));
      dispatch(logout());
      router.push('/loginform');
    };

    // Refresh token if user is active
    const handleRefresh = async () => {
      try {
        const refreshToken = localStorage.getItem('refreshToken') || sessionStorage.getItem('refreshToken');

        if (!refreshToken) {
          return;
        }

        const res = await axios.post(REFRESH_URL, { refreshToken });
        console.log('Token refreshed', res);

        if (res.status === 200) {
          const { accessToken, refreshToken: newRefresh } = res.data;

          // Update tokens in storage
          if (localStorage.getItem('refreshToken')) {
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', newRefresh);
          } else {
            sessionStorage.setItem('accessToken', accessToken);
            sessionStorage.setItem('refreshToken', newRefresh);
          }
        }
      } catch (err) {
        handleLogout();
      }
    };

    // Events that reset timer
    const events = ['mousemove', 'keydown', 'click', 'scroll'];

    events.forEach((event) => {
      window.addEventListener(event, resetIdleTimer);
    });

    resetIdleTimer(); // Start timer immediately
    refreshTimer = setInterval(handleRefresh, refreshInterval);

    return () => {
      clearTimeout(idleTimer);
      clearInterval(refreshTimer);
      events.forEach((event) => {
        window.removeEventListener(event, resetIdleTimer);
      });
    };
  }, [router, idleTimeout, dispatch]);
}
