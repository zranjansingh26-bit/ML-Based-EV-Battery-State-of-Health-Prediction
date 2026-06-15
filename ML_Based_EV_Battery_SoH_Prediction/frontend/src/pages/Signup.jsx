import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BatteryCharging, KeyRound, User, Mail, AlertCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { authService } from '../services/api';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setError('Please complete all registration fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await authService.signup(username, email, password);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Username or email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 relative overflow-hidden py-12">
      <div className="absolute w-96 h-96 bg-neon-purple/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <div className="glass-card max-w-md w-full p-8 sm:p-10 space-y-8 relative">
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 border border-neon-purple/40 mb-2 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <BatteryCharging className="w-8 h-8 text-neon-purple animate-pulse" />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Create AI Account</h2>
          <p className="text-sm text-slate-400">Join the predictive EV battery intelligence network</p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Account created successfully! Redirecting to secure login...</span>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
              Username
            </label>
            <div className="relative flex items-center">
              <User className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose unique username"
                className="w-full pl-12 pr-4 py-3.5 bg-dark-900 border border-slate-700 text-slate-200 text-sm rounded-xl focus:outline-none focus:border-neon-purple focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="expert@ev-battery.ai"
                className="w-full pl-12 pr-4 py-3.5 bg-dark-900 border border-slate-700 text-slate-200 text-sm rounded-xl focus:outline-none focus:border-neon-purple focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
              Password
            </label>
            <div className="relative flex items-center">
              <KeyRound className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-dark-900 border border-slate-700 text-slate-200 text-sm rounded-xl focus:outline-none focus:border-neon-purple focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-4 font-bold text-sm text-white rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-pink hover:to-neon-cyan shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Registering Account...</span>
              </>
            ) : (
              <span>Complete Registration</span>
            )}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-slate-800 text-sm text-slate-400">
          <span>Already have an account? </span>
          <Link to="/login" className="text-neon-cyan font-bold hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
