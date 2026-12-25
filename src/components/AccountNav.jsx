import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, LogIn, LogOut, Calendar, ChevronDown, CheckCircle2 } from 'lucide-react';
import AuthModal from './AuthModal';

const AccountNav = () => {
  const { user, profile, signOut } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [dropdownOpen]);

  const handleOpenAuth = (mode) => {
    setAuthMode(mode);
    setDropdownOpen(false);
    setModalOpen(true);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setDropdownOpen(false);
    } catch (err) {
      console.error('[Healcode] Sign out failed:', err.message);
    }
  };

  // Compute display initials or fallback
  const getInitials = () => {
    if (profile?.full_name) {
      const parts = profile.full_name.trim().split(' ');
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return parts[0].slice(0, 2).toUpperCase();
    }
    if (user?.email) {
      return user.email.slice(0, 2).toUpperCase();
    }
    return null;
  };

  const initials = getInitials();

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      {user ? (
        // LOGGED-IN: User Profile Dropdown Button
        <button
          type="button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          aria-label="Account menu"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
          className="relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#04160E] border border-[#00FF66]/40 text-[#00FF66] hover:bg-[#062417] hover:border-[#00FF66] transition-all duration-200 cursor-pointer group shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.15)]"
        >
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#00FF66]/20 border border-[#00FF66]/50 flex items-center justify-center font-saira-italic text-xs font-black text-[#00FF66] group-hover:text-white transition-colors shrink-0">
            {initials || <User className="w-3.5 h-3.5" />}
          </span>
          <span className="font-saira-italic text-xs font-bold text-white uppercase hidden md:inline truncate max-w-[90px]">
            {profile?.full_name?.split(' ')[0] || 'Account'}
          </span>
          <ChevronDown className="w-3 h-3 text-[#00FF66]/80 group-hover:text-white transition-transform duration-200 shrink-0" />
          {/* Active online dot */}
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00FF66] border border-[#020A07]" />
        </button>
      ) : (
        // LOGGED-OUT: Clearly Visible "Log In" Button
        <button
          type="button"
          onClick={() => handleOpenAuth('login')}
          className="font-saira-italic flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#04160E] hover:bg-[#062417] text-[#00FF66] hover:text-white border border-[#00FF66]/40 hover:border-[#00FF66] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(0,255,102,0.2)] hover:scale-105 active:scale-95 cursor-pointer shrink-0"
        >
          <LogIn className="w-3.5 h-3.5 text-[#00FF66]" />
          <span>Log In</span>
        </button>
      )}

      {/* Logged-In Dropdown Menu (Guaranteed to stay within frame) */}
      {dropdownOpen && user && (
        <div className="absolute right-0 mt-2.5 w-64 max-w-[calc(100vw-2rem)] p-3 sm:p-4 rounded-2xl bg-[#04160E]/95 backdrop-blur-2xl border border-[#00FF66]/35 shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50 text-white animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="space-y-3">
            {/* User Profile Card */}
            <div className="pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse" />
                <span className="font-saira-italic text-[10px] text-[#00FF66] font-bold uppercase tracking-wider">
                  {profile?.role === 'admin' ? 'Administrator' : 'Verified Patient'}
                </span>
              </div>
              <p className="font-saira-italic text-sm sm:text-base font-bold text-white truncate">
                {profile?.full_name || 'Healcode Member'}
              </p>
              <p className="text-xs text-white/70 truncate font-mono">
                {user.email}
              </p>
            </div>

            {/* Quick Actions */}
            <div className="space-y-1 text-xs">
              <a
                href="#contact"
                onClick={() => setDropdownOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/5 text-white/90 hover:text-[#00FF66] transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#00FF66]" />
                <span>Book Home Healthcare</span>
              </a>
            </div>

            {/* Sign Out Button */}
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-300 font-semibold text-xs transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal (Login / Sign Up / Reset Password) */}
      <AuthModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
};

export default AccountNav;
