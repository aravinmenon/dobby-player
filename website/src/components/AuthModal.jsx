import React, { useState } from 'react';
import { X, Smartphone, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, loginUser } = useAuth();
  const [authMode, setAuthMode] = useState('otp'); // 'otp' | 'password' | 'register'
  
  // OTP state
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  
  // Email/Password state
  const [fullName, setFullName] = useState('');
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!mobile || mobile.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await api.requestOtp(mobile);
      if (res.success) {
        setOtpSent(true);
        setOtp('123456'); // auto-fill demo OTP for delightful testing
      } else {
        setError(res.message);
      }
    } catch (e) {
      setError('Failed to send OTP. Server offline?');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.verifyOtp(mobile, otp);
      if (res.success) {
        loginUser(res.user, res.token);
      } else {
        setError(res.message);
      }
    } catch (e) {
      setError('Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login(emailOrMobile, password);
      if (res.success) {
        loginUser(res.user, res.token);
      } else {
        setError(res.message);
      }
    } catch (e) {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.register({
        full_name: fullName,
        email: emailOrMobile.includes('@') ? emailOrMobile : undefined,
        mobile: !emailOrMobile.includes('@') ? emailOrMobile : undefined,
        password
      });
      if (res.success) {
        loginUser(res.user, res.token);
      } else {
        setError(res.message);
      }
    } catch (e) {
      setError('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#16181f] border border-zinc-800 rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -top-20 -left-20 w-44 h-44 bg-[#1f80e0]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-[#00ed82]/15 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-full bg-zinc-800/60"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold mb-3">
            <Sparkles className="w-3 h-3" />
            <span>100% Free Streaming Platform</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            {authMode === 'register' ? 'Join StreamStar' : 'Sign in to StreamStar'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Access unlimited movies, series & live sports anywhere.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-zinc-900 p-1 rounded-xl mb-5 text-xs font-semibold">
          <button
            onClick={() => { setAuthMode('otp'); setError(''); }}
            className={`flex-1 py-1.5 rounded-lg transition ${authMode === 'otp' ? 'bg-[#1f80e0] text-white shadow' : 'text-zinc-400 hover:text-white'}`}
          >
            Mobile OTP
          </button>
          <button
            onClick={() => { setAuthMode('password'); setError(''); }}
            className={`flex-1 py-1.5 rounded-lg transition ${authMode === 'password' ? 'bg-[#1f80e0] text-white shadow' : 'text-zinc-400 hover:text-white'}`}
          >
            Password
          </button>
          <button
            onClick={() => { setAuthMode('register'); setError(''); }}
            className={`flex-1 py-1.5 rounded-lg transition ${authMode === 'register' ? 'bg-[#1f80e0] text-white shadow' : 'text-zinc-400 hover:text-white'}`}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="mb-4 p-2.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-300 text-xs text-center">
            {error}
          </div>
        )}

        {/* MODE 1: OTP Login */}
        {authMode === 'otp' && (
          <div>
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Mobile Number</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs text-zinc-400 font-bold">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl pl-12 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#1f80e0]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#1f80e0] to-[#00ed82] hover:opacity-95 text-black font-extrabold text-sm py-2.5 rounded-xl shadow-lg transition flex items-center justify-center space-x-2"
                >
                  <span>{loading ? 'Sending OTP...' : 'Get OTP'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Enter 6-digit OTP</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-4 py-2.5 text-center text-lg tracking-widest font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#00ed82]"
                    required
                  />
                  <p className="text-[11px] text-zinc-400 mt-1.5 text-center">
                    Demo OTP is automatically pre-filled: <span className="text-[#00ed82] font-mono font-bold">123456</span>
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00ed82] hover:bg-[#00d675] text-black font-black text-sm py-2.5 rounded-xl shadow-lg transition"
                >
                  {loading ? 'Verifying...' : 'Verify & Continue'}
                </button>

                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="w-full text-center text-xs text-zinc-400 hover:text-white"
                >
                  Change Mobile Number
                </button>
              </form>
            )}
          </div>
        )}

        {/* MODE 2: Password Login */}
        {authMode === 'password' && (
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Email or Mobile</label>
              <input
                type="text"
                placeholder="user@ottstream.com or 9123456780"
                value={emailOrMobile}
                onChange={(e) => setEmailOrMobile(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#1f80e0]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Password</label>
              <input
                type="password"
                placeholder="•••••••• (demo: ott12345)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#1f80e0]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#1f80e0] to-[#1268b8] text-white font-bold text-sm py-2.5 rounded-xl shadow-lg transition"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        )}

        {/* MODE 3: Register */}
        {authMode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Your Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#1f80e0]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1">Email or Mobile</label>
              <input
                type="text"
                placeholder="email@domain.com or 9876543210"
                value={emailOrMobile}
                onChange={(e) => setEmailOrMobile(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#1f80e0]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1">Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#1f80e0]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#00ed82] to-[#00b563] text-black font-extrabold text-sm py-2.5 rounded-xl shadow-lg transition mt-2"
            >
              {loading ? 'Creating Account...' : 'Create Free Account'}
            </button>
          </form>
        )}

        {/* Demo Credentials Helper */}
        <div className="mt-5 p-3 rounded-xl bg-zinc-900/80 border border-white/5 text-[11px] text-zinc-400">
          <p className="font-semibold text-zinc-300 mb-1">💡 Demo Credentials:</p>
          <p>Viewer: <span className="text-[#00ed82]">user@ottstream.com</span> | Password: <span className="text-[#00ed82]">ott12345</span></p>
          <p>Admin: <span className="text-[#1f80e0]">admin@ottstream.com</span> | Password: <span className="text-[#1f80e0]">ott12345</span></p>
        </div>
      </div>
    </div>
  );
}
