'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Shield, ArrowLeft, Smartphone, RotateCcw } from 'lucide-react';
import { firebasePhoneAuth } from '@/lib/FirebaseAuth';

interface VerifyContentProps {
  mobile: string;
  email: string;
  type: string;
  callbackUrl: string;
}

export default function VerifyContent({
  mobile,
  email,
  type,
  callbackUrl,
}: VerifyContentProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const router = useRouter();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!mobile) {
      router.push('/Auth');
      return;
    }

    initializeAndSendOTP();

    const focusTimer = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 1000);

    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(focusTimer);
      clearInterval(timer);
      firebasePhoneAuth.clearRecaptcha();
    };
  }, [mobile, router]);

  const initializeAndSendOTP = async () => {
    setLoading(true);
    setError('');

    try {
      console.log('Sending OTP to mobile:', mobile);
      const result = await firebasePhoneAuth.sendOTP(mobile);

      if (result.success) {
        setOtpSent(true);
      } else {
        setError(result.message || 'Failed to send OTP');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to initialize OTP verification');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    for (let i = 0; i < pasted.length; i++) {
      newOtp[i] = pasted[i];
    }
    setOtp(newOtp);
    const nextIndex = Math.min(pasted.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const otpValue = otp.join('');

  const handleVerifyOTP = async () => {
    if (otpValue.length !== 6) {
      setError('Please enter complete 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await firebasePhoneAuth.verifyOTP(otpValue);

      if (result.success && result.user) {
        const verifyResponse = await fetch('/api/auth/verify-mobile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mobile,
            email,
            firebaseUid: result.user.uid,
            type,
          }),
        });

        const verifyData = await verifyResponse.json();

        if (verifyResponse.ok) {
          if (type === 'login') {
            const signInResult = await signIn('credentials', {
              email,
              mobile,
              password: 'firebase_verified',
              redirect: false,
            });

            if (signInResult?.ok) {
              router.push(callbackUrl);
            } else {
              setError('Login failed after verification');
            }
          } else {
            router.push('/Auth?verified=true');
          }
        } else {
          setError(verifyData.message || 'Backend verification failed');
        }
      } else {
        setError(result.message || 'Invalid OTP');
      }
    } catch (err) {
      console.error(err);
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    setLoading(true);
    setError('');

    try {
      const result = await firebasePhoneAuth.resendOTP(mobile);

      if (result.success) {
        setResendTimer(60);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
        setOtpSent(true);

        setTimeout(() => {
          inputRefs.current[0]?.focus();
        }, 500);
      } else {
        setError(result.message || 'Failed to resend OTP');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    firebasePhoneAuth.clearRecaptcha();
    router.push('/Auth');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-center">
          <Shield className="w-16 h-16 text-white mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-white mb-2">Verify Mobile Number</h1>
          <p className="text-green-100 text-sm">
            {otpSent ? "We've sent a 6-digit code to" : "Sending verification code to"}
          </p>
          <p className="text-white font-semibold">+91 {mobile}</p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

          {!otpSent && !error && loading && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800 text-sm font-medium">
                🔥 Initializing Firebase verification...
              </p>
            </div>
          )}

          {otpSent && !error && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 text-sm font-medium">
                ✅ OTP sent successfully via Firebase SMS
              </p>
            </div>
          )}

          <div className="mb-6">
            <label htmlFor='otp' className="block text-sm font-medium text-gray-700 mb-3 text-center">
              Enter verification code
            </label>
            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <input
                    id={`otp-${index}`}
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(index, e.target.value.replace(/\D/g, ''))}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  disabled={!otpSent || loading}
                  className="w-12 h-12 text-center text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                  placeholder="0"
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleVerifyOTP}
            disabled={loading || otpValue.length !== 6 || !otpSent}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-all disabled:opacity-50 mb-4"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

          {otpSent && (
            <div className="text-center mb-6">
              {canResend ? (
                <button
                  onClick={handleResendOTP}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 text-green-600 hover:text-green-800 font-medium transition-colors"
                >
                  <RotateCcw className="w-4 h-4" /> Resend OTP
                </button>
              ) : (
                <p className="text-gray-500 text-sm">
                  Resend OTP in {resendTimer} seconds
                </p>
              )}
            </div>
          )}

          <button
            onClick={handleGoBack}
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full text-gray-600 hover:text-gray-800 font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Change Mobile Number
          </button>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-blue-800 text-sm font-medium mb-1">
                  🔥 Powered by Firebase Authentication
                </p>
                <ul className="text-blue-700 text-xs space-y-1">
                  <li>• Secure SMS verification service</li>
                  <li>• Check your SMS messages</li>
                  <li>• Make sure you have network coverage</li>
                  <li>• OTP expires in 10 minutes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="recaptcha-container"></div>
    </div>
  );
}
