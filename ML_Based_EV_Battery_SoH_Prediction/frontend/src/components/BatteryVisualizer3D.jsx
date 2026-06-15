import React, { useState, useEffect } from 'react';
import { BatteryCharging, Zap, ShieldAlert, RefreshCw, Play, Pause } from 'lucide-react';

const BatteryVisualizer3D = ({ soh = 85, rul = 340, onSimulateStep }) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simCycle, setSimCycle] = useState(150);

  useEffect(() => {
    let timer;
    if (isSimulating) {
      timer = setInterval(() => {
        setSimCycle((prev) => {
          const next = prev + 5;
          if (next >= 500) {
            setIsSimulating(false);
            return 500;
          }
          if (onSimulateStep) {
            onSimulateStep(next);
          }
          return next;
        });
      }, 400);
    }
    return () => clearInterval(timer);
  }, [isSimulating, onSimulateStep]);

  // Color logic based on SoH
  const getColor = () => {
    if (soh >= 80) return { bg: 'from-emerald-500 via-emerald-400 to-emerald-600', text: 'text-emerald-400', shadow: 'shadow-[0_0_30px_rgba(16,185,129,0.4)]', glow: '#10b981' };
    if (soh >= 60) return { bg: 'from-amber-500 via-amber-400 to-amber-600', text: 'text-amber-400', shadow: 'shadow-[0_0_30px_rgba(245,158,11,0.4)]', glow: '#f59e0b' };
    return { bg: 'from-red-500 via-red-400 to-red-600', text: 'text-red-400', shadow: 'shadow-[0_0_30px_rgba(239,68,68,0.4)]', glow: '#ef4444' };
  };

  const currentTheme = getColor();

  return (
    <div className="glass-card p-6 sm:p-8 relative overflow-hidden flex flex-col items-center">
      {/* Background radial glow */}
      <div 
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-20 -z-10 pointer-events-none transition-all duration-500"
        style={{ backgroundColor: currentTheme.glow }}
      />

      <div className="w-full flex items-center justify-between pb-6 border-b border-slate-700/80 mb-8">
        <div>
          <h3 className="font-extrabold text-lg tracking-wide text-white flex items-center space-x-2">
            <BatteryCharging className="w-5 h-5 text-neon-cyan animate-pulse" />
            <span>3D Interactive Pack Simulator</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">Real-time electrochemical degradation & remaining useful life</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all ${
              isSimulating
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 animate-pulse'
                : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30'
            }`}
          >
            {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isSimulating ? 'Pause Sim' : 'Start Simulator'}</span>
          </button>
          {isSimulating && (
            <button
              onClick={() => { setIsSimulating(false); setSimCycle(150); if(onSimulateStep) onSimulateStep(150); }}
              className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 transition-all"
              title="Reset Simulator"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main 3D Battery Graphic representation */}
      <div className="relative my-6 py-6 flex flex-col items-center">
        {/* Battery Cap */}
        <div className="w-16 h-4 bg-slate-600 rounded-t-lg border-x border-t border-slate-400 shadow-md" />

        {/* Battery Body */}
        <div className={`w-40 sm:w-48 h-72 rounded-2xl border-4 border-slate-600 p-2.5 bg-dark-900/90 relative flex flex-col justify-end overflow-hidden ${currentTheme.shadow} transition-all duration-500`}>
          
          {/* Glass glare effect for 3D realism */}
          <div className="absolute inset-y-0 left-2 w-4 bg-white/10 rounded-full blur-[1px] z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-4 w-1 bg-white/5 rounded-full z-20 pointer-events-none" />

          {/* Animated Fill Level */}
          <div 
            className={`w-full rounded-xl bg-gradient-to-t ${currentTheme.bg} relative transition-all duration-700 ease-out flex flex-col items-center justify-center`}
            style={{ height: `${soh}%` }}
          >
            {/* Sparkles / Energy waves inside battery */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:24px_24px] animate-[move_2s_linear_infinite] opacity-30" />
            
            <span className="font-extrabold text-2xl sm:text-3xl text-white tracking-tight drop-shadow-md z-10">
              {soh}%
            </span>
            <span className="text-xs uppercase tracking-widest text-white/80 font-semibold z-10">SoH</span>
          </div>
        </div>

        {/* Status Tag below battery */}
        <div className="mt-6 flex items-center space-x-6">
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Cycle</span>
            <span className="text-xl font-bold text-neon-cyan">{simCycle}</span>
          </div>
          <div className="h-8 w-px bg-slate-700" />
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Est. RUL</span>
            <span className={`text-xl font-bold ${currentTheme.text}`}>{rul} cycles</span>
          </div>
        </div>
      </div>

      {/* Simulator status bar */}
      {isSimulating && (
        <div className="w-full bg-slate-800 rounded-full h-2 mt-4 overflow-hidden border border-slate-700">
          <div 
            className="bg-gradient-to-r from-neon-cyan to-neon-purple h-full transition-all duration-300"
            style={{ width: `${(simCycle / 500) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default BatteryVisualizer3D;
