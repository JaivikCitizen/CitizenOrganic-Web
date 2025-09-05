'use client';

import { useState, useEffect, Suspense } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Mail, Phone, User, MapPin, Hash, CheckCircle } from 'lucide-react';
import { FcGoogle } from "react-icons/fc";

interface FormData {
  fullName: string;
  emailOrMobile: string; // Combined field for login
  email: string; // Separate for signup
  mobile: string; // Separate for signup
  address: string;
  pincode: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  [key: string]: string;
}

// Separate component that uses useSearchParams
function AuthPageContent() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();
  
  // Check if user just got verified
  const verified = searchParams.get('verified');
  const profileCompleted = searchParams.get('profileCompleted');
  // Check if user came from cart or other pages
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  // Check if this is a new Google user who needs to complete profile
  const newGoogleUser = searchParams.get('newGoogleUser');

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    emailOrMobile: '',
    email: '',
    mobile: '',
    address: '',
    pincode: '',
    password: '',
    confirmPassword: ''
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (status === 'loading') return; // Still loading

    if (status === 'authenticated' && session) {
      // Check if this is a new Google user who needs to complete profile
      if (newGoogleUser === 'true') {
        router.push('/Auth/complete-profile');
        return;
      }

      // Check if user has incomplete profile (missing required fields)
      const user = session.user as any;
      const hasIncompleteProfile = !user.mobile || !user.address || !user.pincode;
      
      if (hasIncompleteProfile && user.provider === 'google') {
        router.push('/Auth/complete-profile');
        return;
      }

      // User is already logged in with complete profile, redirect to appropriate page
      if (callbackUrl.includes('checkout') || callbackUrl.includes('cart')) {
        router.push('/checkout');
      } else {
        router.push('/dashboard');
      }
    }
  }, [status, session, router, callbackUrl, newGoogleUser]);

  useEffect(() => {
    if (verified === 'true') {
      setIsLogin(true);
      // Show success message or handle verified state
    }
    if (profileCompleted === 'true') {
      setIsLogin(true);
      // Show profile completed message
    }
  }, [verified, profileCompleted]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (isLogin) {
      // Login validation
      if (!formData.emailOrMobile.trim()) {
        newErrors.emailOrMobile = 'Email or mobile number is required';
      } else {
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailOrMobile);
        const isMobile = /^[6-9]\d{9}$/.test(formData.emailOrMobile);
        
        if (!isEmail && !isMobile) {
          newErrors.emailOrMobile = 'Enter a valid email or mobile number';
        }
      }

      if (!formData.password.trim()) {
        newErrors.password = 'Password is required';
      }
    } else {
      // Signup validation
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Full name is required';
      }
      
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }

      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Mobile number is required';
      } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
        newErrors.mobile = 'Invalid mobile number';
      }

      if (!formData.address.trim()) {
        newErrors.address = 'Address is required';
      }
      
      if (!formData.pincode.trim()) {
        newErrors.pincode = 'Pincode is required';
      } else if (!/^\d{6}$/.test(formData.pincode)) {
        newErrors.pincode = 'Pincode must be 6 digits';
      }
      
      if (!formData.password.trim()) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const getRedirectUrl = () => {
    // Determine where to redirect after successful login
    if (callbackUrl.includes('checkout') || callbackUrl.includes('cart')) {
      return '/checkout';
    }
    return '/dashboard';
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      const result = await signIn('credentials', {
        email: formData.emailOrMobile,
        mobile: formData.emailOrMobile,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setErrors({ general: 'Invalid credentials' });
      } else {
        // Successful login - redirect to appropriate page
        const redirectUrl = getRedirectUrl();
        router.push(redirectUrl);
      }
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' });
      console.error('Login error:', error);
      
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    
    setLoading(true);
    try {
      console.log('Attempting signup with data:', {
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile,
        address: formData.address?.substring(0, 50) + '...',
        pincode: formData.pincode
      });

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          mobile: formData.mobile,
          address: formData.address,
          pincode: formData.pincode,
          password: formData.password,
        }),
      });

      const data = await response.json();
      console.log('Signup response:', { status: response.status, data });
      
      if (response.ok) {
        console.log('Signup successful, logging in and redirecting to dashboard...');
        // Native signup successful - now log them in automatically
        const loginResult = await signIn('credentials', {
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password,
          redirect: false,
        });

        if (loginResult?.error) {
          setErrors({ general: 'Signup successful but login failed. Please login manually.' });
        } else {
          // Successfully signed up and logged in - redirect to dashboard
          const redirectUrl = getRedirectUrl();
          router.push(redirectUrl);
        }
      } else {
        console.error('Signup failed:', data);
        
        // Handle specific conflict errors
        if (response.status === 409) {
          if (data.field === 'email') {
            setErrors({ email: data.message });
          } else if (data.field === 'mobile') {
            setErrors({ mobile: data.message });
          } else {
            setErrors({ general: data.message });
          }
        } else if (response.status === 400 && data.errors) {
          // Handle validation errors
          const fieldErrors: FormErrors = {};
          data.errors.forEach((error: any) => {
            fieldErrors[error.field] = error.message;
          });
          setErrors(fieldErrors);
        } else {
          setErrors({ general: data.message || 'Signup failed' });
        }
      }
    } catch (error) {
      console.error('Signup error:', error);
      setErrors({ general: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isLogin) {
      handleLogin();
    } else {
      handleSignup();
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      // For Google sign-in, we'll let the backend handle the redirect logic
      // The backend should check if it's a new user and redirect accordingly
      await signIn('google', { 
        callbackUrl: callbackUrl,
        redirect: true 
      });
    } catch (error) {
      setErrors({ general: 'Google sign in failed' });
      console.error('Google sign in error:', error);
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      emailOrMobile: '',
      email: '',
      mobile: '',
      address: '',
      pincode: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({});
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  // Show loading state while checking authentication
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If user is already authenticated, don't show the form (redirect will happen in useEffect)
  if (status === 'authenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <CheckCircle className="w-16 h-16 text-green-600 mb-4" />
          <p className="text-gray-600">You are already logged in. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Citizen Agriculture</h1>
          <p className="text-green-100 text-sm">
            {isLogin ? 'Welcome back!' : 'Join our community'}
          </p>
          {/* Show context message if coming from cart */}
          {callbackUrl.includes('checkout') || callbackUrl.includes('cart') ? (
            <div className="mt-2 p-2 bg-green-500/20 rounded-lg">
              <p className="text-green-100 text-xs">
                Please login to continue with your checkout
              </p>
            </div>
          ) : null}
        </div>

        <div className="p-6">
          {/* Success Message for Verified Users */}
          {verified === 'true' && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-green-800 font-medium">Mobile verified successfully!</p>
              </div>
              <p className="text-green-700 text-sm mt-1">You can now login with your credentials.</p>
            </div>
          )}

          {/* Profile Completed Message */}
          {profileCompleted === 'true' && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <p className="text-blue-800 font-medium">Profile completed successfully!</p>
              </div>
              <p className="text-blue-700 text-sm mt-1">You can now login with your credentials.</p>
            </div>
          )}

          {/* New Google User Message */}
          {newGoogleUser === 'true' && (
            <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                <p className="text-orange-800 font-medium">Complete your profile</p>
              </div>
              <p className="text-orange-700 text-sm mt-1">Please complete your profile to continue.</p>
            </div>
          )}

          {/* Toggle Buttons */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                isLogin
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                !isLogin
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{errors.general}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isLogin ? (
              // LOGIN FORM
              <>
                <div>
                  <label htmlFor='mobile' className="block text-sm font-medium text-gray-700 mb-1">
                    Email or Mobile Number
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      id='mobile'
                      name="emailOrMobile"
                      value={formData.emailOrMobile}
                      onChange={handleInputChange}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.emailOrMobile ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter email or mobile number"
                    />
                  </div>
                  {errors.emailOrMobile && <p className="text-red-500 text-xs mt-1">{errors.emailOrMobile}</p>}
                </div>

                <div>
                  <label htmlFor='password' className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id='password'
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.password ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>
              </>
            ) : (
              // SIGNUP FORM
              <>
                <div>
                  <label htmlFor='fullName' className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      id='fullName'
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.fullName ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor='email' className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="email"
                      name="email"
                      id='email'
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.email ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor='mobile2' className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      id='mobile2'
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.mobile ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your mobile number"
                    />
                  </div>
                  {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
                </div>

                <div>
                  <label htmlFor='address' className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                    <textarea
                      name="address"
                      id='address'
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors resize-none ${
                        errors.address ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your address"
                    />
                  </div>
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label htmlFor='pincode' className="block text-sm font-medium text-gray-700 mb-1">
                    Pincode
                  </label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      id='pincode'
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      maxLength={6}
                      className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.pincode ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your pincode"
                    />
                  </div>
                  {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                </div>

                <div>
                  <label htmlFor='signupPassword' className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      id='signupPassword'
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.password ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                <div>
                  <label htmlFor='confirmPassword' className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id='confirmPassword'
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                        errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 px-4 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <FcGoogle />
              Sign {isLogin ? 'in' : 'up'} with Google
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                onClick={toggleMode}
                className="ml-1 text-green-600 hover:text-green-800 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading fallback component
function AuthPageFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <p className="mt-4 text-gray-600">Loading authentication...</p>
      </div>
    </div>
  );
}

// Main export with Suspense wrapper
export default function AuthPage() {
  return (
    <Suspense fallback={<AuthPageFallback />}>
      <AuthPageContent />
    </Suspense>
  );
}