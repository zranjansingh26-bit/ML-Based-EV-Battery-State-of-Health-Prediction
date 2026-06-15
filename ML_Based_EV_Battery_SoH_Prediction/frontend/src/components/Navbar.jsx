import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BatteryCharging, Menu, X, User as UserIcon, LogOut, Cpu } from 'lucide-react';
import { authService } from '../services/api';

const Navbar = ({ onOpenUploader }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await authService.getCurrentUser();
          setUser(userData);
        } catch (e) {
          localStorage.removeItem('token');
          setUser(null);
        }
      }
    };
    checkUser();
  }, [location.pathname]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Research Mode', path: '/research' },
    { name: 'Model Performance', path: '/performance' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative p-2.5 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 rounded-xl border border-neon-cyan/30 group-hover:border-neon-cyan group-hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300">
                <BatteryCharging className="w-8 h-8 text-neon-cyan animate-pulse" />
                <div className="absolute inset-0 rounded-xl bg-neon-cyan/10 blur-md -z-10" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-neon-cyan">
                ML-Based EV Battery State of Health Prediction
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-neon-cyan bg-slate-800/80 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA & User Status */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => {
                if (location.pathname !== '/dashboard') {
                  navigate('/dashboard');
                }
                setTimeout(() => onOpenUploader && onOpenUploader(), 100);
              }}
              className="px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-xl bg-slate-800/80 border border-slate-700 hover:border-neon-cyan text-neon-cyan hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-200 flex items-center space-x-1.5"
            >
              <Cpu className="w-4 h-4" />
              <span>Upload Dataset</span>
            </button>

            {user ? (
              <div className="flex items-center space-x-3 bg-slate-800/60 pl-3 pr-2 py-1.5 rounded-xl border border-slate-700/80">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple flex items-center justify-center font-bold text-xs text-white shadow-[0_0_10px_rgba(139,92,246,0.5)]">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-slate-200 pr-1">{user.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-1.5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="glow-button px-5 py-2.5 text-sm font-semibold flex items-center space-x-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-900 border-b border-slate-800 py-4 px-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-xl font-medium text-base ${
                location.pathname === link.path
                  ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-800 flex flex-col space-y-3">
            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/dashboard');
              }}
              className="w-full py-3 bg-slate-800 font-bold rounded-xl text-neon-cyan border border-slate-700 flex items-center justify-center space-x-2"
            >
              <Cpu className="w-5 h-5" />
              <span>Upload Dataset</span>
            </button>
            {user ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="w-full py-3 bg-red-500/20 font-bold rounded-xl text-red-400 border border-red-500/40 flex items-center justify-center space-x-2"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out ({user.username})</span>
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full glow-button py-3 text-center font-bold"
              >
                Sign In / Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
