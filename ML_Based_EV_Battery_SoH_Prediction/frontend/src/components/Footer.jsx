import React from 'react';
import { BatteryCharging, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-slate-800 py-12 relative overflow-hidden z-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-gradient-to-b from-neon-cyan/5 to-transparent blur-2xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <BatteryCharging className="w-7 h-7 text-neon-cyan animate-pulse" />
              <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-neon-cyan">
                ML-Based EV Battery State of Health Prediction
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Empowering the electric vehicle and energy transition with advanced machine learning diagnostics, remaining useful life predictions, and automated repurposing recommendations.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <span className="flex items-center space-x-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                <ShieldCheck className="w-4 h-4" />
                <span>Production AI Ready</span>
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm tracking-wide uppercase mb-4">Quick Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-neon-cyan transition-colors">Home Landing</Link></li>
              <li><Link to="/dashboard" className="hover:text-neon-cyan transition-colors">Prediction Dashboard</Link></li>
              <li><Link to="/analytics" className="hover:text-neon-cyan transition-colors">Interactive Analytics</Link></li>
              <li><Link to="/research" className="hover:text-neon-cyan transition-colors">Research Methodology</Link></li>
              <li><Link to="/performance" className="hover:text-neon-cyan transition-colors">Model Metrics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm tracking-wide uppercase mb-4">ML Architecture</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                <span>Random Forest Regressor</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                <span>Ridge Regression Pipeline</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                <span>LSTM Proxy Engine</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
                <span>OCR Vision Telemetry Extraction</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} ML-Based EV Battery State of Health Prediction Platform. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Security Overview</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
