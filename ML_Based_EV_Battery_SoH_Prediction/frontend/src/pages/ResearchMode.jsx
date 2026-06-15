import React from 'react';
import { BookOpen, Database, GitMerge, FileCheck, Layers, CheckCircle2 } from 'lucide-react';

const ResearchMode = () => {
  const steps = [
    {
      icon: <Database className="w-6 h-6 text-neon-cyan" />,
      title: "1. NASA PCoE Dataset Ingestion",
      desc: "Commercial Li-ion 18650 cells run through benchmark charging & discharging profiles at varying ambient temperatures (24°C to 43°C). Repeated deep cycling until capacity reaches end-of-life criteria (30% fade)."
    },
    {
      icon: <GitMerge className="w-6 h-6 text-neon-blue" />,
      title: "2. Telemetry Feature Engineering",
      desc: "Extraction of critical electrochemical parameters including discharge voltage sag curves, constant current discharge duration, internal impedance (Ohmic drop), and operational thermal profiles."
    },
    {
      icon: <Layers className="w-6 h-6 text-neon-purple" />,
      title: "3. ML Ensemble Architecture",
      desc: "Simultaneous training of L2 Regularized Ridge linear pipelines to mitigate multicollinearity, non-linear Random Forest decision ensembles, and LSTM temporal sequence networks."
    },
    {
      icon: <FileCheck className="w-6 h-6 text-emerald-400" />,
      title: "4. Automated Lifecycle Recommendation",
      desc: "Threshold-based decision tree matching predicted State of Health (SoH %) to three actionable categories: Continue EV Usage (>=80%), Second-Life Stationary Storage (60%-80%), and Pack Retirement (<60%)."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-neon-cyan uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4 animate-pulse" />
            <span>Academic Methodology & Research Pipeline</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Research Mode & Architecture
          </h1>
        </div>
        <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
          NASA Prognostics Center of Excellence (PCoE)
        </span>
      </div>

      {/* Hero Overview Banner */}
      <div className="glass-card p-8 sm:p-12 relative overflow-hidden bg-gradient-to-r from-dark-800 via-dark-900 to-slate-800/60">
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/10 blur-3xl pointer-events-none rounded-full" />
        <div className="max-w-3xl space-y-6 relative z-10">
          <span className="text-xs uppercase tracking-widest font-bold text-neon-purple px-3 py-1 bg-neon-purple/10 border border-neon-purple/30 rounded-full inline-block">
            Scientific Background
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            Electrochemical Degradation & Solid Electrolyte Interphase (SEI) Layer Growth
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Lithium-ion battery aging is driven by parasitic chemical reactions at the anode-electrolyte boundary. Over repeated charge-discharge cycles, the SEI layer thickens, consuming active lithium inventory and increasing internal ohmic resistance. Our machine learning platform isolates these telemetry signatures to forecast remaining operational cycles.
          </p>
          <div className="flex items-center space-x-6 pt-2 text-xs font-mono text-slate-400">
            <span className="flex items-center space-x-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Multicollinearity Handled</span></span>
            <span className="flex items-center space-x-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Non-Linear Tree Splitting</span></span>
            <span className="flex items-center space-x-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Sequence Memory Optimized</span></span>
          </div>
        </div>
      </div>

      {/* Step-by-Step Training Pipeline */}
      <div className="space-y-6">
        <h3 className="text-xl font-extrabold text-white tracking-wide flex items-center space-x-2">
          <span>End-to-End Prediction Pipeline</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <div key={idx} className="glass-card p-6 space-y-4 bg-dark-900/60 relative">
              <div className="absolute top-4 right-4 text-2xl font-extrabold text-slate-700/50 font-mono">
                0{idx + 1}
              </div>
              <div className="p-3 bg-slate-800 rounded-xl inline-block border border-slate-700">
                {s.icon}
              </div>
              <h4 className="font-bold text-base text-white tracking-tight">{s.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Engineering Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-6">
        <div className="glass-card p-8 space-y-6 bg-dark-800/50">
          <h3 className="text-xl font-extrabold text-white tracking-wide">
            Feature Engineering & Telemetry Signatures
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Raw time-series data from battery management systems (BMS) contains high noise. Our preprocessing pipeline calculates instantaneous internal resistance via voltage drops under known load steps, normalizes temperature profiles to isolate self-heating from ambient conditions, and extracts capacity fade rates per cycle.
          </p>
          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 bg-dark-900 rounded-xl border border-slate-700 flex justify-between items-center text-slate-300">
              <span>Internal Resistance Formula:</span>
              <span className="text-neon-cyan font-bold">{"R_int = (V_open - V_load) / I_load"}</span>
            </div>
            <div className="p-3 bg-dark-900 rounded-xl border border-slate-700 flex justify-between items-center text-slate-300">
              <span>State of Health Target (%):</span>
              <span className="text-neon-purple font-bold">{"SoH = (Q_actual / Q_rated) * 100%"}</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 space-y-6 bg-dark-800/50">
          <h3 className="text-xl font-extrabold text-white tracking-wide">
            NASA Dataset Parameters
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            The standard dataset comprises multiple Li-ion 18650 cells operated under various impedance profiles.
          </p>
          <ul className="space-y-3 text-xs text-slate-300 font-mono">
            <li className="flex items-center space-x-2.5 pb-2 border-b border-slate-700/80">
              <span className="w-2 h-2 rounded-full bg-neon-cyan" />
              <span className="font-bold text-white">Nominal Capacity:</span>
              <span>2.0 Ah (Pristine Rating)</span>
            </li>
            <li className="flex items-center space-x-2.5 pb-2 border-b border-slate-700/80">
              <span className="w-2 h-2 rounded-full bg-neon-blue" />
              <span className="font-bold text-white">End-of-Life Cutoff:</span>
              <span>30% Capacity Loss (1.4 Ah)</span>
            </li>
            <li className="flex items-center space-x-2.5 pb-2 border-b border-slate-700/80">
              <span className="w-2 h-2 rounded-full bg-neon-purple" />
              <span className="font-bold text-white">Max Charging Voltage:</span>
              <span>4.20 V Constant Voltage</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-bold text-white">Discharge Current:</span>
              <span>1.5 A Constant Load</span>
            </li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default ResearchMode;
