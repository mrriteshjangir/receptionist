'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/Logo';
import Button from '@/components/Button';
import Input from '@/components/Input';
import OTPInput from '@/components/OTPInput';

type Step = 'mobile' | 'otp' | 'success';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const handleMobileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!mobile.trim()) {
      setError('Mobile number is required');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Invalid Indian mobile number');
      return;
    }

    setLoading(true);

    try {
      // Simulate OTP generation
      await new Promise(resolve => setTimeout(resolve, 1000));
      setOtpSent(true);
      setStep('otp');
      setResendTimer(60);
      
      // Start countdown timer
      const interval = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPComplete = async (enteredOtp: string) => {
    setError('');
    
    // For demo, accept any 6-digit OTP (in real app, verify against sent OTP)
    if (enteredOtp.length === 6) {
      setLoading(true);
      
      try {
        // Simulate OTP verification
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Accept OTP (in real app, verify it)
        setStep('success');
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
          router.push('/auth/login');
        }, 2000);
      } catch (err) {
        setError('Invalid OTP. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleResendOTP = async () => {
    if (resendTimer > 0) return;
    
    setError('');
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setResendTimer(60);
      
      const interval = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8574A2]/10 to-[#B39CCB]/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo className="mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mt-4">Forgot Password</h1>
          <p className="text-gray-600 mt-2">
            {step === 'mobile' && 'Enter your registered mobile number'}
            {step === 'otp' && 'Enter the OTP sent to your mobile'}
            {step === 'success' && 'OTP verified successfully!'}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {step === 'mobile' && (
            <form onSubmit={handleMobileSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <Input
                label="Registered Mobile Number"
                name="mobile"
                type="tel"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  setError('');
                }}
                placeholder="9876543210"
                maxLength={10}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <div className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div>
                <p className="text-sm text-gray-600 mb-4 text-center">
                  OTP sent to +91 {mobile}
                </p>
                <OTPInput
                  length={6}
                  onComplete={handleOTPComplete}
                  error={error}
                />
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={resendTimer > 0 || loading}
                  className="text-sm text-[#8574A2] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
                </button>
              </div>

              <Button
                onClick={() => setStep('mobile')}
                variant="outline"
                className="w-full"
              >
                Change Mobile Number
              </Button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center space-y-4">
              <div className="text-green-500 text-5xl mb-4">✓</div>
              <p className="text-gray-700">Mobile OTP Authentication successful!</p>
              <p className="text-sm text-gray-500">Redirecting to login...</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/auth/login"
              className="text-sm text-[#8574A2] hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

