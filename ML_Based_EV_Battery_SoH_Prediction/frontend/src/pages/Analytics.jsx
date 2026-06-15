import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { BarChart3, Filter, Sliders, Activity, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { analyticsService } from '../services/api';

const Analytics = () => {
  const [maxCycles, setMaxCycles] = useState(500);
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [featureImportance, setFeatureImportance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const resCurves = await analyticsService.getCurves(maxCycles);
      setData(resCurves.data);
      setSummary(resCurves.summary);

      const resFI = await analyticsService.getFeatureImportance();
      setFeatureImportance(resFI.features);
    } catch (err) {
      setError('Failed to fetch analytics curves and feature importance metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, [maxCycles]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-700 shadow-2xl text-xs space-y-1.5 font-mono">
          <p className="font-bold text-white uppercase tracking-wider pb-1 border-b border-slate-800">
            Cycle Number: <span className="text-neon-cyan">{label}</span>
          </p>
          {payload.map((item, idx) => (
            <p key={idx} style={{ color: item.color }} className="font-semibold">
              {item.name}: {item.value} {item.name.includes('SoH') ? '%' : item.name.includes('Volt') ? 'V' : item.name.includes('Res') ? 'Ω' : item.name.includes('RUL') ? 'cycles' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-neon-cyan uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4 animate-pulse" />
            <span>Interactive Visualizations & Telemetry Curves</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Streamlit-Like Analytics Dashboard
          </h1>
        </div>

        {/* Dynamic Filters Bar */}
        <div className="flex items-center space-x-4 bg-dark-800/80 p-3 rounded-2xl border border-slate-700 shadow-lg">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
            <Sliders className="w-4 h-4 text-neon-cyan" />
            <span className="uppercase tracking-wider">Cycle Filter:</span>
            <span className="text-neon-cyan font-mono">{maxCycles}</span>
          </div>
          <input
            type="range"
            min="50"
            max="500"
            step="25"
            value={maxCycles}
            onChange={(e) => setMaxCycles(Number(e.target.value))}
            className="w-36 sm:w-48 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
          />
          <button
            onClick={loadAnalytics}
            className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
            title="Reload Analytics Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Summary KPI Cards */}
      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-5 bg-dark-800/50">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Starting SoH Baseline</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{summary.start_soh.toFixed(1)}%</h3>
            <p className="text-[10px] text-slate-500 mt-1">Pristine initial energy state</p>
          </div>
          <div className="glass-card p-5 bg-dark-800/50">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Filtered End SoH</span>
            <h3 className="text-3xl font-extrabold text-neon-cyan mt-1">{summary.end_soh.toFixed(1)}%</h3>
            <p className="text-[10px] text-slate-500 mt-1">Observed degradation threshold</p>
          </div>
          <div className="glass-card p-5 bg-dark-800/50">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Initial Impedance</span>
            <h3 className="text-3xl font-extrabold text-emerald-400 mt-1 font-mono">{summary.start_int_res.toFixed(4)} Ω</h3>
            <p className="text-[10px] text-slate-500 mt-1">Internal resistance at cycle 1</p>
          </div>
          <div className="glass-card p-5 bg-dark-800/50">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Final Impedance</span>
            <h3 className="text-3xl font-extrabold text-red-400 mt-1 font-mono">{summary.end_int_res.toFixed(4)} Ω</h3>
            <p className="text-[10px] text-slate-500 mt-1">Impedance after degradation</p>
          </div>
        </div>
      )}

      {/* Main Charts Grid */}
      <div className="space-y-8">
        
        {/* 1. Capacity Fade & SoH Curve */}
        <div className="glass-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
            <h3 className="font-extrabold text-lg text-white flex items-center space-x-2">
              <Activity className="w-5 h-5 text-neon-cyan animate-pulse" />
              <span>Capacity Fade & State of Health (SoH %) Degradation Curve</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">NASA Telemetry</span>
          </div>
          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="sohGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="cycle" stroke="#64748B" textAnchor="end" />
                <YAxis domain={['dataMin - 5', 105]} stroke="#64748B" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="soh" name="State of Health (SoH %)" stroke="#06B6D4" strokeWidth={3} fillOpacity={1} fill="url(#sohGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. RUL Prediction Curve & Voltage Trend */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="glass-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <span>Remaining Useful Life (RUL) Trajectory</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">Cycles</span>
            </div>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="cycle" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="rul" name="Remaining Useful Life (Cycles)" stroke="#8B5CF6" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <span>Discharge Voltage Sag Trend</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">Volts</span>
            </div>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="cycle" stroke="#64748B" />
                  <YAxis domain={['dataMin - 0.1', 'dataMax + 0.1']} stroke="#64748B" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="voltage" name="Discharge Voltage (V)" stroke="#3B82F6" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* 3. Feature Importance Bar Chart & Impedance Trend */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-neon-pink" />
                <span>Feature Importance Weights (Random Forest)</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">Relative Coefficient</span>
            </div>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={featureImportance} layout="vertical" margin={{ top: 10, right: 30, left: 50, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis type="number" domain={[0, 0.5]} stroke="#64748B" />
                  <YAxis dataKey="name" type="category" stroke="#CBD5E1" width={110} tick={{ fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="importance" name="Gini Importance Score" fill="#EC4899" radius={[0, 8, 8, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 glass-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
              <h3 className="font-extrabold text-base text-white flex items-center space-x-2">
                <span>Internal Resistance Growth</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">Ohms (Ω)</span>
            </div>
            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="resGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="cycle" stroke="#64748B" />
                  <YAxis domain={['dataMin', 'dataMax + 0.01']} stroke="#64748B" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area type="monotone" dataKey="internal_resistance" name="Internal Resistance (Ω)" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#resGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Analytics;
