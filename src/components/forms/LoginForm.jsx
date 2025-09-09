import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { loginUser } from '../../api/loginAuth';
import { useNavigate, Link } from 'react-router-dom';
import { userContext } from '../../context/UserProvider';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginScheme } from '../../validations/loginSchema';
import NavBar from '../layout/NavBar';

const LoginForm = () => {
  const { serverError, setServerError, setLoading, setButtonStatus, setUser, setErrorMessage, errorMessage} = useContext(userContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginScheme),
    defaultValues: {
      userId: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = (data) => loginUser(data, navigate, setServerError, setLoading, setButtonStatus, setUser, setErrorMessage);

  return (
    <>
      <NavBar />
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 pt-24">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md animate-fade-in"
          style={{
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            border: '1px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <h2 className="text-3xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-slide-down">
            Log In
          </h2>

          {serverError === "Too many failed attempts. Your account is temporary locked" && <p className="text-red-500 text-sm mt-1 animate-fade-in">{serverError}</p>}


          {/* UserId */}
          <div className="mb-6">
            <label htmlFor="userId" className="block text-gray-700 font-semibold mb-2">
              User Id
            </label>
            <input
              type="text"
              id="userId"
              placeholder="Enter your userId"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ${
                errors.userId ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('userId')}
            />
            {errors.userId && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.userId.message}</p>}
            {serverError === "User not found. Please sign up first." && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errorMessage}</p>}

          </div>

          {/* Password */}
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('password')}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.password.message}</p>}
            {serverError === "Incorrect password. Try again." && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errorMessage}</p>}
          </div>

          {/* Remember Me */}
          <div className="mb-6 flex items-center">
            <input
              type="checkbox"
              id="rememberMe"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-all duration-300"
              {...register('rememberMe')}
            />
            <label htmlFor="rememberMe" className="ml-2 block text-gray-700 font-medium">
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-2 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-300 font-semibold animate-pop"
          >
            Submit
          </button>

          {/* Signup Link */}
          <div className="mt-8 text-center">
            <span className="text-gray-700">New user? </span>
            <Link
              to="/signup"
              className="text-purple-600 hover:underline font-semibold transition-colors duration-300"
              onClick={() => setButtonStatus('login')}
            >
              Create an account
            </Link>
          </div>
        </form>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slide-down {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes pop {
            0% { transform: scale(0.95); }
            60% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          .animate-fade-in { animation: fade-in 0.7s ease; }
          .animate-slide-down { animation: slide-down 0.7s cubic-bezier(.68,-0.55,.27,1.55); }
          .animate-pop { animation: pop 0.5s; }
        `}
      </style>
    </>
  );
};

export default LoginForm;
