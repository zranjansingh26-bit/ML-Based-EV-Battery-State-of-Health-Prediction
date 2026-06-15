import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Cpu, Activity, ShieldCheck, ArrowRight, Sparkles, Database, BarChart3, Bot, FileText } from 'lucide-react';
import BatteryVisualizer3D from '../components/BatteryVisualizer3D';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Activity className="w-8 h-8 text-neon-cyan" />,
      title: "Real-Time SoH & RUL Prediction",
      desc: "Instant high-precision inference predicting State of Health percentage and Remaining Useful Life cycle thresholds."
    },
    {
      icon: <Cpu className="w-8 h-8 text-neon-blue" />,
      title: "Multi-Model ML Architecture",
      desc: "Simultaneously evaluate and compare Ridge Regression, Random Forest Regressors, and LSTM sequence networks."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-neon-purple" />,
      title: "AI Insights & Risk Engine",
      desc: "Automated report summaries detailing solid electrolyte interphase (SEI) degradation and safety recommendations."
    },
    {
      icon: <Database className="w-8 h-8 text-neon-pink" />,
      title: "OCR Vision Extraction",
      desc: "Upload screenshots or battery reading charts for automated OCR data cleaning and prediction ingestion."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-emerald-400" />,
      title: "Streamlit-Like Analytics",
      desc: "Interactive filtering widgets and animated Recharts curves for deep battery lifecycle exploration."
    },
    {
      icon: <FileText className="w-8 h-8 text-amber-400" />,
      title: "Production PDF/CSV Reports",
      desc: "Generate professional downloadable diagnostic documents with complete telemetry logs and maintenance tips."
    }
  ];

  return (
    <div className="relative overflow-hidden pb-24">
      {/* Background glowing gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-gradient-to-r from-neon-cyan/20 via-neon-purple/20 to-neon-pink/10 blur-[120px] pointer-events-none -z-10" />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700 shadow-md">
              <Sparkles className="w-4 h-4 text-neon-cyan animate-spin" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Next-Gen EV Battery Intelligence
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Predict EV Battery Health & <span className="neon-text-gradient">Degradation Trends</span> with AI
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              A production-grade predictive analytics platform powered by NASA battery telemetry datasets. Assess State of Health (SoH), Remaining Useful Life (RUL), and automated repurposing status seamlessly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto glow-button px-8 py-4 text-base font-bold flex items-center justify-center space-x-3 shadow-[0_0_35px_rgba(6,182,212,0.5)]"
              >
                <Zap className="w-5 h-5 text-yellow-300 animate-bounce" />
                <span>Start Prediction Hub</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => navigate('/analytics')}
                className="w-full sm:w-auto px-8 py-4 text-base font-bold rounded-xl bg-slate-800/80 border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white transition-all flex items-center justify-center space-x-2"
              >
                <BarChart3 className="w-5 h-5 text-neon-cyan" />
                <span>Explore Analytics</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 max-w-lg mx-auto lg:mx-0 border-t border-slate-800/80">
              <div>
                <h4 className="text-3xl font-extrabold text-white">99.2%</h4>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Model R² Accuracy</p>
              </div>
              <div>
                <h4 className="text-3xl font-extrabold text-neon-cyan"><span className="text-sm font-normal">&lt;</span> 15ms</h4>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Inference Speed</p>
              </div>
              <div>
                <h4 className="text-3xl font-extrabold text-neon-purple">3+</h4>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">ML Pipelines</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/20 to-neon-purple/20 blur-3xl -z-10 rounded-full" />
            <BatteryVisualizer3D soh={88} rul={392} />
          </div>
        </div>
      </div>

      {/* Recommendations Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-card p-8 sm:p-10 relative overflow-hidden text-center sm:text-left">
          <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/10 blur-3xl pointer-events-none rounded-full" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full inline-block">
                Automated Lifecycle Decision Engine
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Intelligent Battery Repurposing Recommendations
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Our platform classifies packs into actionable lifecycle tiers: Continue EV Usage, Downgrade to Second-Life Stationary Storage, or Decommission for Material Recycling.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto justify-center">
              <div className="px-5 py-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex flex-col items-center">
                <span className="font-extrabold text-lg text-emerald-400">&gt; 80% SoH</span>
                <span className="text-xs text-slate-300 mt-1 font-semibold">Continue EV Usage</span>
              </div>
              <div className="px-5 py-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex flex-col items-center">
                <span className="font-extrabold text-lg text-amber-400">60% - 80% SoH</span>
                <span className="text-xs text-slate-300 mt-1 font-semibold">Stationary Storage</span>
              </div>
              <div className="px-5 py-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex flex-col items-center">
                <span className="font-extrabold text-lg text-red-400">&lt; 60% SoH</span>
                <span className="text-xs text-slate-300 mt-1 font-semibold">Retire & Recycle</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineered for EV Battery Diagnostics
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Harness state-of-the-art predictive modeling and computer vision to monitor degradation parameters and optimize battery pack economics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="glass-card-hover p-8 space-y-4 bg-dark-800/40 relative group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/5 blur-xl pointer-events-none group-hover:bg-neon-cyan/10 transition-all rounded-bl-full" />
              <div className="p-3 bg-slate-800/80 rounded-2xl inline-block border border-slate-700 group-hover:border-neon-cyan transition-all">
                {f.icon}
              </div>
              <h3 className="font-bold text-xl text-white tracking-wide">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
