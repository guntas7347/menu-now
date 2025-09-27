'use client';

import { useState } from 'react';
import { Phone, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

export default function CustomerLogin() {
  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-orange-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Phone className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Spice Garden</h1>
          <p className="text-gray-600">Sign in to place your order</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {step === 'phone' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Enter your mobile number</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-gray-500">+91</span>
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter 10-digit number"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      maxLength={10}
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep('otp')}
                  className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 flex items-center justify-center space-x-2 font-medium"
                >
                  <span>Send OTP</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Verify OTP</h2>
              <p className="text-gray-600 mb-6">
                Enter the 6-digit code sent to +91 {phone}
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    OTP Code
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit OTP"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-center text-lg tracking-widest"
                    maxLength={6}
                  />
                </div>

                <button
                  onClick={() => setStep('profile')}
                  className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 flex items-center justify-center space-x-2 font-medium"
                >
                  <span>Verify OTP</span>
                  <Check className="h-4 w-4" />
                </button>

                <button className="w-full text-orange-600 py-2 font-medium hover:text-orange-700">
                  Resend OTP
                </button>
              </div>

              <button
                onClick={() => setStep('phone')}
                className="mt-4 text-gray-600 hover:text-gray-800 text-sm"
              >
                ← Change mobile number
              </button>
            </div>
          )}

          {step === 'profile' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Complete your profile</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <Link
                  href="/menu"
                  className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 flex items-center justify-center space-x-2 font-medium"
                >
                  <span>Start Ordering</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Quick Guest Access */}
        <div className="mt-6 text-center">
          <Link
            href="/menu"
            className="text-orange-600 hover:text-orange-700 font-medium underline"
          >
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  );
}