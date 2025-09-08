'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginScheme } from '@/validations/loginSchema'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { loginStart, loginSuccess, loginFailure } from '@/store/authSlice'
import { setButtonStatus } from '@/store/uiSlice'
import { loginUser } from '@/api/loginAuth'
import { toast } from 'react-toastify'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import Link from 'next/link'
import NavBar from '@/components/layout/NavBar'
import type { z } from 'zod'

type LoginFormData = z.infer<typeof loginScheme>

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState('')
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector((state) => state.auth)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginScheme),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      dispatch(loginStart())
      setServerError('')
      
      // Call the API with the form data
      const user = await loginUser(data)
      
      dispatch(loginSuccess(user))
      dispatch(setButtonStatus('loginSignup'))
      toast.success('Login successful!')
              router.push('/work')
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed'
      dispatch(loginFailure(errorMessage))
      setServerError(errorMessage)
      toast.error(errorMessage)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Clean geometric background elements - 10% accent */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gray-200/20 rounded-full backdrop-blur-3xl animate-float shadow-lg"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gray-300/20 rounded-full backdrop-blur-3xl animate-float animation-delay-2000 shadow-md"></div>
        <div className="absolute -bottom-8 left-40 w-40 h-40 bg-gray-200/20 rounded-full backdrop-blur-3xl animate-float animation-delay-4000 shadow-lg"></div>
      </div>
      
      <NavBar />
      
    <div className="relative bg-white backdrop-blur-xl rounded-3xl shadow-2xl p-12 w-full max-w-md mx-auto animate-slide-down border border-gray-200 hover:shadow-3xl transition-all duration-500 mt-20">
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl animate-float border border-gray-200">
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 shadow-inner border border-gray-100">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in">
            Welcome Back
          </h1>
          <p className="text-gray-600 text-lg animate-fade-in" style={{animationDelay: '0.2s'}}>Sign in to continue your journey</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Email Field */}
        <div className="relative">
          <label htmlFor="email" className="block text-sm font-medium text-black mb-3">
            Email Address
          </label>
          <div className="relative">
            <input
              {...register('email')}
              type="email"
              id="email"
              className={`w-full px-6 py-4 bg-white border-2 rounded-2xl text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 shadow-md hover:shadow-lg ${
                errors.email ? 'border-red-400 bg-red-50 shadow-red-100' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="Enter your email address"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
            </div>
          </div>
          {errors.email && (
            <p className="text-red-600 text-sm mt-2 animate-fade-in flex items-center">
              <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="relative">
          <label htmlFor="password" className="block text-sm font-medium text-black mb-3">
            Password
          </label>
          <div className="relative">
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              id="password"
              className={`w-full px-6 py-4 pr-14 bg-white border-2 rounded-2xl text-gray-900 placeholder-gray-500 focus:ring-4 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 shadow-md hover:shadow-lg ${
                errors.password ? 'border-red-400 bg-red-50 shadow-red-100' : 'border-gray-200 hover:border-gray-300'
              }`}
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black transition-colors duration-300 p-1 rounded-lg hover:bg-gray-100"
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-600 text-sm mt-2 animate-fade-in flex items-center">
              <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Server Error */}
        {serverError && (
          <div className="bg-red-50 border border-red-300 rounded-xl p-4 animate-fade-in">
            <p className="text-red-700 text-sm flex items-center">
              <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {serverError}
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || loading}
          className="relative w-full bg-red-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 group border border-red-700"
        >
          <div className="absolute inset-0 bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
          <div className="relative z-10 flex items-center justify-center">
            {isSubmitting || loading ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                Signing In...
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Sign In
              </>
            )}
          </div>
        </button>
      </form>

      {/* Footer */}
        <div className="bg-gray-50 rounded-2xl p-6 mt-8 shadow-inner border border-gray-100">
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-6">
              Don't have an account?{' '}
              <Link
                href="/signup"
                className="text-red-600 hover:text-red-700 font-semibold transition-colors duration-200 underline decoration-red-300 hover:decoration-red-500"
              >
                Create one
              </Link>
            </p>
            
            {/* Social Login Options */}
            <div className="flex space-x-4 justify-center">
              <button className="p-4 bg-white rounded-2xl hover:bg-gray-50 transition-colors duration-300 shadow-lg hover:shadow-xl border border-gray-200 group">
                <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </button>
              <button className="p-4 bg-white rounded-2xl hover:bg-gray-50 transition-colors duration-300 shadow-lg hover:shadow-xl border border-gray-200 group">
                <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
    </div>
    </div>
  )
}
