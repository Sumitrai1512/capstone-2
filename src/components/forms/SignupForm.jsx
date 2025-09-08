import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { userContext } from '../../context/UserProvider';
import { Link, useNavigate } from 'react-router-dom';
import { onSubmitSignup } from '../../api/signupAuth';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema } from '../../validations/signupSchema';
import NavBar from '../layout/NavBar';

const SignupForm = () => {
  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      userId: "",
      email: "",
      dob: "",
      password: "",
      confirmPassword: "",
    },
  });

  const { register, handleSubmit, formState } = form;
  const { errors } = formState;

  const navigate = useNavigate();
  const { suggestions, setSuggestions, setButtonStatus } = useContext(userContext);

  return (
    <>
      <NavBar />
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 pt-24">
        <form
          onSubmit={handleSubmit((data) =>
            onSubmitSignup(data, navigate, setSuggestions, setButtonStatus)
          )}
          noValidate
          className="bg-white/80 backdrop-blur-md p-10 rounded-2xl shadow-xl w-full max-w-2xl animate-fade-in grid grid-cols-2 gap-6"
        >
          {/* Full width heading */}
          <h2 className="col-span-2 text-3xl font-extrabold mb-4 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-slide-down">
            Signup
          </h2>

          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-2">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              placeholder="Enter your first name"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ${
                errors.firstName ? "border-red-500" : "border-gray-300"
              }`}
              {...register("firstName")}
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.firstName?.message}
            </p>
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="block text-gray-700 font-semibold mb-2">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              placeholder="Enter your last name"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 ${
                errors.lastName ? "border-red-500" : "border-gray-300"
              }`}
              {...register("lastName")}
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.lastName?.message}
            </p>
          </div>

          {/* UserId  */}
          <div >
            <label htmlFor="userId" className="block text-gray-700 font-semibold mb-2">
              User Id
            </label>
            <input
              type="text"
              id="userId"
              placeholder="Enter your user id"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 ${
                errors.userId ? "border-red-500" : "border-gray-300"
              }`}
              {...register("userId")}
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.userId?.message}
            </p>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="mt-2">
                <p className="text-red-500 text-sm">UserId already exists! Try one of these:</p>
                <ul className="list-disc list-inside text-blue-600">
                  {suggestions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              {...register("email")}
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.email?.message}
            </p>
          </div>

          {/* DOB */}
          <div>
            <label htmlFor="dob" className="block text-gray-700 font-semibold mb-2">
              Date of Birth
            </label>
            <input
              type="text"
              id="dob"
              placeholder="DD-MM-YYYY"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 ${
                errors.dob ? "border-red-500" : "border-gray-300"
              }`}
              {...register("dob")}
              pattern="\d{2}-\d{2}-\d{4}"
              maxLength={10}
              inputMode="numeric"
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.dob?.message}
            </p>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
              {...register("password")}
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.password?.message}
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Re-enter your password"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              }`}
              {...register("confirmPassword")}
            />
            <p className="text-red-500 text-sm mt-1 animate-fade-in">
              {errors.confirmPassword?.message}
            </p>
          </div>

          {/* Submit Button full width */}
          <button
            type="submit"
            className="col-span-2 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-3 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-300 font-semibold animate-pop"
          >
            Submit
          </button>

          {/* Signup Link */}
          <div className="mt-2 text-center">
            <span className="text-gray-700">Already Registered? </span>
            <Link
              to="/loginForm"
              className="text-purple-600 hover:underline font-semibold transition-colors duration-300"
              onClick={() => setButtonStatus('signup')}
            >
              Login
            </Link>
          </div>

        </form>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px);}
            to { opacity: 1; transform: translateY(0);}
          }
          @keyframes slide-down {
            from { opacity: 0; transform: translateY(-30px);}
            to { opacity: 1; transform: translateY(0);}
          }
          @keyframes pop {
            0% { transform: scale(0.95);}
            60% { transform: scale(1.05);}
            100% { transform: scale(1);}
          }
          .animate-fade-in { animation: fade-in 0.7s ease;}
          .animate-slide-down { animation: slide-down 0.7s cubic-bezier(.68,-0.55,.27,1.55);}
          .animate-pop { animation: pop 0.5s;}
        `}
      </style>
    </>
  )
}

export default SignupForm
