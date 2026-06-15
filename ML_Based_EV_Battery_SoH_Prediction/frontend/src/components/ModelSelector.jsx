import React from 'react';
import { Cpu, CheckCircle2, ChevronDown, Layers } from 'lucide-react';

const ModelSelector = ({ selectedModel, onSelectModel }) => {
  const models = [
    {
      id: 'Random Forest',
      name: 'Random Forest Regressor',
      desc: 'Ensemble learning architecture with non-linear tree splits. Excellent for complex degradation trends.',
      color: 'from-neon-blue to-neon-purple',
      badge: 'Highly Accurate'
    },
    {
      id: 'Ridge Regression',
      name: 'Ridge L2 Regularized Pipeline',
      desc: 'Linear regression with L2 penalty to handle multicollinearity among battery impedance parameters.',
      color: 'from-neon-cyan to-neon-blue',
      badge: 'Ultra Fast'
    },
    {
      id: 'LSTM Neural Network',
      name: 'LSTM Recurrent Neural Net (Proxy)',
      desc: 'Deep sequence modeling designed for long-term temporal dependencies in remaining cycle estimation.',
      color: 'from-neon-purple to-neon-pink',
      badge: 'Sequence Optimized'
    }
  ];

  return (
    <div className="glass-card p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-700/80">
        <div>
          <h3 className="font-extrabold text-xl text-white tracking-wide flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-neon-purple animate-pulse" />
            <span>ML Engine Architecture</span>
          </h3>
          <p className="text-sm text-slate-400 mt-1">Select the underlying prediction model to analyze the dataset</p>
        </div>
        <span className="text-xs uppercase tracking-widest font-bold text-neon-purple px-3 py-1 bg-neon-purple/10 border border-neon-purple/30 rounded-full">
          Active Pipeline
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {models.map((m) => {
          const isSelected = selectedModel === m.id;
          return (
            <div
              key={m.id}
              onClick={() => onSelectModel(m.id)}
              className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? `border-neon-cyan bg-slate-800/90 shadow-[0_0_25px_rgba(6,182,212,0.25)] scale-[1.02]`
                  : `border-slate-700/80 hover:border-slate-500 bg-dark-900/50 hover:bg-slate-800/40`
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/10 blur-xl pointer-events-none rounded-bl-full" />
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border ${
                    isSelected
                      ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}>
                    {m.badge}
                  </span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-neon-cyan" />}
                </div>

                <h4 className="font-bold text-base text-white tracking-tight flex items-center space-x-2">
                  <Layers className={`w-4 h-4 ${isSelected ? 'text-neon-cyan' : 'text-slate-400'}`} />
                  <span>{m.name}</span>
                </h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{m.desc}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-500">Inference Status</span>
                <span className={`font-bold ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {isSelected ? 'Ready for Prediction' : 'Click to Activate'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ModelSelector;
