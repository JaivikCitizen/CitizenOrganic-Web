'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession, signIn } from 'next-auth/react';
import { Phone, MapPin, Hash, User, CheckCircle } from 'lucide-react';

interface ProfileData {
  mobile: string;
  address: string;
  pincode: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function CompleteProfileContent({
  email,
  name,
  incomplete,
}: {
  email: string;
  name?: string;
  incomplete?: string;
}) {
  const [profileData, setProfileData] = useState<ProfileData>({
    mobile: '',
    address: '',
    pincode: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const router = useRouter();
  const { data: session, status } = useSession();

  console.log({ email, name, incomplete, session });

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!profileData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(profileData.mobile)) {
      newErrors.mobile = 'Invalid mobile number';
    }

    if (!profileData.address.trim()) {
      newErrors.address = 'Address is required';
    } else if (profileData.address.length < 10) {
      newErrors.address = 'Address must be at least 10 characters';
    }

    if (!profileData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(profileData.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      console.log('Completing profile for:', email);

      const response = await fetch('/api/auth/complete-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          mobile: profileData.mobile,
          address: profileData.address,
          pincode: profileData.pincode,
        }),
      });

      const data = await response.json();
      console.log('Complete profile response:', {
        status: response.status,
        data,
      });

      if (response.ok) {
        console.log('Profile completed successfully, signing in...');
        const result = await signIn('google', {
          callbackUrl: '/dashboard',
          redirect: false,
        });

        console.log('Sign in result:', result);

        if (result?.ok) {
          router.push('/dashboard');
        } else {
          router.push('/Auth?profileCompleted=true');
        }
      } else {
        console.error('Profile completion failed:', data);
        if (response.status === 409) {
          if (data.message.includes('mobile')) {
            setErrors({ mobile: 'This mobile number is already registered' });
          } else {
            setErrors({ general: data.message });
          }
        } else {
          setErrors({ general: data.message || 'Failed to complete profile' });
        }
      }
    } catch (error) {
      console.error('Complete profile error:', error);
      setErrors({ general: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-center">
          <CheckCircle className="w-16 h-16 text-white mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-white mb-2">
            Complete Your Profile
          </h1>
          <p className="text-green-100 text-sm">
            Just a few more details to get started
          </p>
        </div>

        <div className="p-6">
          <div className="mb-6 p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">{name}</p>
                <p className="text-green-600 text-sm">{email}</p>
              </div>
            </div>
          </div>

          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{errors.general}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="mobile"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Mobile Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  id="mobile"
                  type="tel"
                  name="mobile"
                  value={profileData.mobile}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                    errors.mobile ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your mobile number"
                  maxLength={10}
                />
              </div>
              {errors.mobile && (
                <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  value={profileData.address}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors resize-none ${
                    errors.address ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full address"
                />
              </div>
              {errors.address && (
                <p className="text-red-500 text-xs mt-1">{errors.address}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="pincode"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Pincode *
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  id="pincode"
                  type="text"
                  name="pincode"
                  value={profileData.pincode}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${
                    errors.pincode ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your pincode"
                  maxLength={6}
                />
              </div>
              {errors.pincode && (
                <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Completing Profile...
                  </div>
                ) : (
                  'Complete Profile & Continue'
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Fields marked with * are required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
