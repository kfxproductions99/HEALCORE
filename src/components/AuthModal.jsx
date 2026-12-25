import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../context/AuthContext';
import { X, Eye, EyeOff, Lock, Mail, User, Phone, CheckCircle, AlertCircle } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { signIn, signUp, resetPassword } = useAuth();
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup' | 'forgot'
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Sync mode when modal opens
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
      setSuccess(null);
    }
  }, [isOpen, initialMode]);

  // Handle Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (mode === 'signup') {
        if (!fullName.trim()) {
          throw new Error('Please enter your full name.');
        }
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters long.');
        }
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match. Please re-enter.');
        }

        await signUp({ email, password, fullName, phone });
        setSuccess('Account created successfully! Check your email to confirm your account.');
        setTimeout(() => {
          onClose();
        }, 2500);

      } else if (mode === 'login') {
        await signIn({ email, password });
        setSuccess('Logged in successfully! Welcome back.');
        setTimeout(() => {
          onClose();
        }, 1200);

      } else if (mode === 'forgot') {
        if (!email.trim()) {
          throw new Error('Please enter your email address to reset password.');
        }
        await resetPassword(email);
        setSuccess('Password reset link sent to your email! Please check your inbox.');
      }
    } catch (err) {
      console.error('[Healcode Auth] Error:', err);
      // Format friendly error messages
      let msg = err.message || 'An error occurred during authentication.';
      if (msg.includes('Invalid login credentials')) {
        msg = 'Invalid email or password. Please check your credentials and try again.';
      } else if (msg.includes('User already registered')) {
        msg = 'An account with this email already exists. Try logging in instead.';
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchMode = (newMode) => {
    setMode(newMode);
    setError(null);
    setSuccess(null);
  };

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 select-none">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div 
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/35 shadow-[0_25px_60px_rgba(0,255,102,0.2)] text-white z-10 animate-in fade-in zoom-in-95 duration-200 scrollbar-thin scrollbar-thumb-[#00FF66]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Line */}
        <div className="sticky top-0 -mt-5 sm:-mt-8 -mx-5 sm:-mx-8 w-[calc(100%+2.5rem)] sm:w-[calc(100%+4rem)] h-1 bg-gradient-to-r from-[#00FF66] via-emerald-400 to-[#00FF66] z-20 mb-5 sm:mb-8" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF66]/10 border border-[#00FF66]/30 text-xs font-mono uppercase tracking-widest text-[#00FF66] mb-3 font-saira-italic">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] animate-pulse" />
            <span>HEALCODE ACCOUNT</span>
          </div>
          <h3 className="font-saira-italic text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'signup' && 'Create Your Account'}
            {mode === 'forgot' && 'Reset Password'}
          </h3>
          <p className="text-xs sm:text-sm text-white/70 mt-1 font-normal">
            {mode === 'login' && 'Sign in to access your appointments and care records.'}
            {mode === 'signup' && 'Register for fast home healthcare booking and tracking.'}
            {mode === 'forgot' && 'Enter your registered email to receive a reset link.'}
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-950/60 border border-[#00FF66]/40 text-emerald-200 text-xs flex items-start gap-2.5">
            <CheckCircle className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-xs uppercase font-semibold text-white/80 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Muhammad Khurram"
                    className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl py-2.5 sm:py-3 pl-10 pr-3.5 text-sm text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold text-white/80 mb-1">Phone Number (Optional)</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +92 312 8323800"
                    className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl py-2.5 sm:py-3 pl-10 pr-3.5 text-sm text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs uppercase font-semibold text-white/80 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl py-2.5 sm:py-3 pl-10 pr-3.5 text-sm text-white focus:outline-none focus:border-[#00FF66] transition-colors"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs uppercase font-semibold text-white/80">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('forgot')}
                    className="text-xs text-[#00FF66] hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl py-2.5 sm:py-3 pl-10 pr-10 text-sm text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label className="block text-xs uppercase font-semibold text-white/80 mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#020A07] border border-[#00FF66]/30 rounded-xl py-2.5 sm:py-3 pl-10 pr-10 text-sm text-white focus:outline-none focus:border-[#00FF66] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="font-saira-italic w-full py-3 sm:py-3.5 rounded-xl bg-[#00FF66] hover:bg-white text-black font-extrabold uppercase tracking-wider text-sm sm:text-base transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.4)] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-black" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Processing...
              </span>
            ) : (
              <span>
                {mode === 'login' && 'Log In to Healcode'}
                {mode === 'signup' && 'Create Account'}
                {mode === 'forgot' && 'Send Reset Link'}
              </span>
            )}
          </button>
        </form>

        {/* Footer Switcher */}
        <div className="mt-5 pt-4 border-t border-white/10 text-center text-xs text-white/70">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => handleSwitchMode('signup')}
                className="text-[#00FF66] font-bold hover:underline ml-1 cursor-pointer"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => handleSwitchMode('login')}
                className="text-[#00FF66] font-bold hover:underline ml-1 cursor-pointer"
              >
                Log In
              </button>
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AuthModal;
