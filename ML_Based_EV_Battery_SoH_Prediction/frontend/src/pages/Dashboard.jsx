import React, { useState, useEffect, useRef } from 'react';
import { Activity, ShieldAlert, Zap, Download, RefreshCw, FileText, Camera, Upload, CheckCircle2, Sparkles, AlertTriangle } from 'lucide-react';
import FileUploader from '../components/FileUploader';
import ModelSelector from '../components/ModelSelector';
import BatteryVisualizer3D from '../components/BatteryVisualizer3D';
import { predictionService, reportService } from '../services/api';

const Dashboard = ({ uploaderOpenTrigger }) => {
  const [activeModel, setActiveModel] = useState('Random Forest');
  const [datasetInfo, setDatasetInfo] = useState(null);
  
  // Active prediction telemetry inputs
  const [cycle, setCycle] = useState(150);
  const [voltage, setVoltage] = useState(3.85);
  const [current, setCurrent] = useState(1.50);
  const [temperature, setTemperature] = useState(28.5);
  const [internalResistance, setInternalResistance] = useState(0.0450);

  // Prediction output state
  const [predictionResult, setPredictionResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrFeedback, setOcrFeedback] = useState('');

  const uploaderRef = useRef(null);

  useEffect(() => {
    if (uploaderOpenTrigger && uploaderRef.current) {
      uploaderRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [uploaderOpenTrigger]);

  const handleRunPrediction = async () => {
    setLoading(true);
    try {
      const res = await predictionService.makePrediction({
        cycle: Number(cycle),
        voltage: Number(voltage),
        current: Number(current),
        temperature: Number(temperature),
        internal_resistance: Number(internalResistance),
        model_type: activeModel
      });
      setPredictionResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Run initial prediction on load
  useEffect(() => {
    handleRunPrediction();
  }, [activeModel]);

  const handleDatasetUploaded = (data) => {
    setDatasetInfo(data);
    if (data.preview && data.preview.length > 0) {
      const firstRow = data.preview[0];
      if (firstRow.cycle !== undefined) setCycle(firstRow.cycle);
      if (firstRow.voltage !== undefined) setVoltage(firstRow.voltage);
      if (firstRow.current !== undefined) setCurrent(firstRow.current);
      if (firstRow.temperature !== undefined) setTemperature(firstRow.temperature);
      if (firstRow.internal_resistance !== undefined) setInternalResistance(firstRow.internal_resistance);
      setTimeout(() => handleRunPrediction(), 100);
    }
  };

  const handleOcrUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setOcrLoading(true);
    setOcrFeedback('Extracting battery telemetry from image screenshot using computer vision OCR...');
    
    try {
      const ocrRes = await predictionService.ocrExtract(files[0]);
      if (ocrRes.success && ocrRes.extracted_data) {
        setCycle(ocrRes.extracted_data.cycle);
        setVoltage(ocrRes.extracted_data.voltage);
        setCurrent(ocrRes.extracted_data.current);
        setTemperature(ocrRes.extracted_data.temperature);
        setInternalResistance(ocrRes.extracted_data.internal_resistance);
        setOcrFeedback('OCR Extraction Complete! Input telemetry parameters populated automatically.');
        setTimeout(() => handleRunPrediction(), 200);
      } else {
        setOcrFeedback('OCR Extraction failed or incomplete. Using baseline fallback parameters.');
      }
    } catch (err) {
      setOcrFeedback('Error occurred during OCR extraction. Please check image format.');
    } finally {
      setOcrLoading(false);
    }
  };

  const handleSimulateStep = (newCycle) => {
    setCycle(newCycle);
    // Approximate degradation formula matching backend for smooth real-time animation
    const newVolt = (4.15 - (newCycle * 0.0015)).toFixed(3);
    const newTemp = (25.0 + (newCycle * 0.04)).toFixed(1);
    const newRes = (0.025 + (newCycle * 0.00015)).toFixed(5);
    setVoltage(Number(newVolt));
    setTemperature(Number(newTemp));
    setInternalResistance(Number(newRes));
    
    // Quick local recalculation to keep UI buttery smooth during simulation
    const cap = 2.0 - 0.0014 * newCycle;
    const sohCalc = Math.max(10, Math.min(100, (cap / 2.0) * 100));
    const rulCalc = Math.max(0, 428 - newCycle);
    
    setPredictionResult(prev => ({
      ...prev,
      soh_percentage: Number(sohCalc.toFixed(2)),
      rul_cycles: Math.round(rulCalc),
      capacity_degradation: Number((100 - sohCalc).toFixed(2)),
      recommendation_status: sohCalc >= 80 ? "Continue EV Usage" : sohCalc >= 60 ? "Downgrade to Stationary Storage" : "Retire Battery"
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-neon-cyan uppercase tracking-wider mb-1">
            <Activity className="w-4 h-4 animate-pulse" />
            <span>Telemetry Diagnostics Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Battery Health Prediction Dashboard
          </h1>
        </div>

        {predictionResult && (
          <div className="flex items-center space-x-3">
            <button
              onClick={() => reportService.downloadPdf(predictionResult)}
              className="glow-button px-5 py-2.5 text-xs uppercase tracking-wider font-bold flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Export PDF Report</span>
            </button>
            <button
              onClick={() => reportService.downloadCsv(predictionResult)}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs uppercase tracking-wider font-bold border border-slate-700 hover:border-slate-500 transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>CSV Results</span>
            </button>
          </div>
        )}
      </div>

      {/* Dataset Ingestion Section */}
      <div ref={uploaderRef}>
        <FileUploader onDatasetUploaded={handleDatasetUploaded} />
      </div>

      {/* OCR Image to Data Section (IMPORTANT) */}
      <div className="glass-card p-6 sm:p-8 space-y-4 border-neon-purple/40 bg-gradient-to-br from-dark-900 via-dark-800 to-neon-purple/10">
        <div className="flex items-center justify-between pb-2 border-b border-slate-700/80">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-neon-purple/20 border border-neon-purple/50 rounded-xl text-neon-purple">
              <Camera className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white flex items-center space-x-2">
                <span>OCR Screenshot Ingestion</span>
                <span className="text-[10px] uppercase tracking-wider bg-neon-purple/20 text-neon-purple px-2 py-0.5 rounded-full border border-neon-purple/30">Vision AI</span>
              </h3>
              <p className="text-xs text-slate-400">Upload battery reports, charts, or multimeter readings to automatically extract telemetry parameters.</p>
            </div>
          </div>
          
          <label className="glow-button px-5 py-3 cursor-pointer text-xs font-bold uppercase tracking-wider flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Upload Screenshot / Image</span>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleOcrUpload}
              className="hidden"
            />
          </label>
        </div>

        {ocrFeedback && (
          <div className={`p-4 rounded-xl text-sm flex items-center space-x-3 transition-all ${
            ocrLoading ? 'bg-amber-500/10 border border-amber-500/30 text-amber-300 animate-pulse' : 'bg-neon-purple/10 border border-neon-purple/30 text-neon-purple'
          }`}>
            <Sparkles className="w-5 h-5 flex-shrink-0" />
            <span className="font-semibold">{ocrFeedback}</span>
          </div>
        )}
      </div>

      {/* Model Selection */}
      <ModelSelector selectedModel={activeModel} onSelectModel={setActiveModel} />

      {/* Real-time Telemetry Input Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Telemetry Sliders */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-700/80">
            <h3 className="font-extrabold text-lg text-white flex items-center space-x-2">
              <Zap className="w-5 h-5 text-neon-cyan animate-pulse" />
              <span>Real-Time Telemetry Parameters</span>
            </h3>
            <button
              onClick={handleRunPrediction}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan text-xs font-bold uppercase tracking-wider hover:bg-neon-cyan/30 transition-all flex items-center space-x-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Execute Inference</span>
            </button>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300 uppercase tracking-wider">Active Cycle</span>
                <span className="text-neon-cyan font-bold font-mono">{cycle} cycles</span>
              </div>
              <input
                type="range"
                min="1"
                max="500"
                value={cycle}
                onChange={(e) => { setCycle(e.target.value); setTimeout(() => handleRunPrediction(), 50); }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300 uppercase tracking-wider">Discharge Voltage</span>
                <span className="text-neon-blue font-bold font-mono">{voltage} V</span>
              </div>
              <input
                type="range"
                min="3.00"
                max="4.20"
                step="0.01"
                value={voltage}
                onChange={(e) => { setVoltage(e.target.value); setTimeout(() => handleRunPrediction(), 50); }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-blue"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300 uppercase tracking-wider">Discharge Current</span>
                <span className="text-neon-purple font-bold font-mono">{current} A</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="5.00"
                step="0.05"
                value={current}
                onChange={(e) => { setCurrent(e.target.value); setTimeout(() => handleRunPrediction(), 50); }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-purple"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300 uppercase tracking-wider">Operating Temperature</span>
                <span className="text-neon-pink font-bold font-mono">{temperature} °C</span>
              </div>
              <input
                type="range"
                min="15.0"
                max="50.0"
                step="0.5"
                value={temperature}
                onChange={(e) => { setTemperature(e.target.value); setTimeout(() => handleRunPrediction(), 50); }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-pink"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300 uppercase tracking-wider">Internal Resistance</span>
                <span className="text-emerald-400 font-bold font-mono">{internalResistance} Ω</span>
              </div>
              <input
                type="range"
                min="0.0150"
                max="0.0950"
                step="0.0005"
                value={internalResistance}
                onChange={(e) => { setInternalResistance(e.target.value); setTimeout(() => handleRunPrediction(), 50); }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>
          </div>
        </div>

        {/* 3D Battery Graphics & Simulator */}
        <div className="lg:col-span-5">
          <BatteryVisualizer3D
            soh={predictionResult ? Math.round(predictionResult.soh_percentage) : 85}
            rul={predictionResult ? predictionResult.rul_cycles : 340}
            onSimulateStep={handleSimulateStep}
          />
        </div>
      </div>

      {/* Prediction Output KPI Cards */}
      {predictionResult && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="glass-card p-6 bg-gradient-to-br from-dark-800 to-slate-800/80 border-l-4 border-l-neon-cyan">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">State of Health (SoH)</span>
              <div className="flex items-baseline space-x-2 mt-2">
                <h3 className="text-4xl font-extrabold text-white tracking-tight">{predictionResult.soh_percentage}%</h3>
                <span className="text-xs font-semibold text-emerald-400">Predicted</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Available energy capacity relative to pristine baseline</p>
            </div>

            <div className="glass-card p-6 bg-gradient-to-br from-dark-800 to-slate-800/80 border-l-4 border-l-neon-blue">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Remaining Useful Life</span>
              <div className="flex items-baseline space-x-2 mt-2">
                <h3 className="text-4xl font-extrabold text-neon-cyan tracking-tight">{predictionResult.rul_cycles}</h3>
                <span className="text-xs font-semibold text-slate-300">Cycles</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Operational charging cycles until automotive repurposing</p>
            </div>

            <div className="glass-card p-6 bg-gradient-to-br from-dark-800 to-slate-800/80 border-l-4 border-l-neon-purple">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Capacity Fade</span>
              <div className="flex items-baseline space-x-2 mt-2">
                <h3 className="text-4xl font-extrabold text-neon-purple tracking-tight">{predictionResult.capacity_degradation}%</h3>
                <span className="text-xs font-semibold text-red-400">Loss</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Total irreversible lithium inventory depletion</p>
            </div>

            <div className="glass-card p-6 bg-gradient-to-br from-dark-800 to-slate-800/80 border-l-4 border-l-emerald-400">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Impedance Trend</span>
              <div className="flex items-baseline space-x-2 mt-2">
                <h3 className="text-4xl font-extrabold text-emerald-400 tracking-tight">+{predictionResult.internal_resistance_trend}%</h3>
                <span className="text-xs font-semibold text-slate-300">Growth</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">SEI layer resistance growth over lifetime</p>
            </div>

          </div>

          {/* AI Insights & Recommendation Status Panel */}
          <div className="glass-card p-8 relative overflow-hidden bg-gradient-to-r from-dark-800 via-dark-900 to-slate-800/50">
            <div className="absolute top-0 right-0 w-80 h-80 bg-neon-cyan/5 blur-3xl pointer-events-none rounded-full" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              <div className="md:col-span-5 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full inline-block">
                  AI Recommendation Status
                </span>
                
                <div className={`p-6 rounded-2xl border text-center shadow-xl ${
                  predictionResult.recommendation_status === "Continue EV Usage"
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]'
                    : predictionResult.recommendation_status === "Downgrade to Stationary Storage"
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-300 shadow-[0_0_30px_rgba(245,158,11,0.2)]'
                    : 'bg-red-500/15 border-red-500/50 text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.2)]'
                }`}>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {predictionResult.recommendation_status}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 font-semibold">
                    {predictionResult.recommendation_status === "Continue EV Usage"
                      ? "Battery meets pristine automotive safety & power discharge standards."
                      : predictionResult.recommendation_status === "Downgrade to Stationary Storage"
                      ? "Repurpose pack into second-life solar/grid storage applications."
                      : "Decommission immediately for hydro-metallurgical recycling."}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-6">
                <div>
                  <h4 className="font-extrabold text-lg text-white mb-2 flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-neon-cyan animate-pulse" />
                    <span>AI Health & Diagnostics Summary</span>
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed bg-dark-900/80 p-4 rounded-xl border border-slate-700 font-mono">
                    {predictionResult.ai_explanation}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-dark-900/60 p-4 rounded-xl border border-slate-700/80">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span>Risk Evaluation</span>
                    </h5>
                    <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                      {predictionResult.risk_analysis}
                    </p>
                  </div>

                  <div className="bg-dark-900/60 p-4 rounded-xl border border-slate-700/80">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Maintenance Suggestions</span>
                    </h5>
                    <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                      {predictionResult.maintenance_suggestions.map((sug, i) => (
                        <li key={i} className="truncate" title={sug}>{sug}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
