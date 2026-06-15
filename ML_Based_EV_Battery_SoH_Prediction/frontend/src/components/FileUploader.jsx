import React, { useState, useCallback } from 'react';
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { datasetService } from '../services/api';

const FileUploader = ({ onDatasetUploaded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [previewData, setPreviewData] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = async (uploadedFile) => {
    if (!uploadedFile) return;
    
    if (!uploadedFile.name.endsWith('.csv') && !uploadedFile.name.endsWith('.xlsx') && !uploadedFile.name.endsWith('.xls')) {
      setError('Please upload a valid CSV or Excel (.xlsx, .xls) dataset file.');
      return;
    }

    setFile(uploadedFile);
    setError('');
    setLoading(true);
    setSuccess('');

    try {
      const data = await datasetService.uploadDataset(uploadedFile);
      setSuccess(`Dataset successfully loaded! Processed ${data.preview ? 'observations' : 'records'}.`);
      setPreviewData({
        columns: data.columns,
        rows: data.preview
      });
      if (onDatasetUploaded) {
        onDatasetUploaded(data);
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during dataset preprocessing and feature extraction.');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const loadSampleDataset = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const data = await datasetService.getSampleDataset();
      setSuccess(`Loaded default NASA PCoE Battery Dataset (${data.num_rows} cycles).`);
      setPreviewData({
        columns: data.columns,
        rows: data.preview
      });
      if (onDatasetUploaded) {
        onDatasetUploaded(data);
      }
    } catch (err) {
      setError('Failed to fetch the NASA baseline sample dataset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-700/80 gap-4">
        <div>
          <h3 className="font-extrabold text-xl text-white tracking-wide flex items-center space-x-2">
            <Upload className="w-6 h-6 text-neon-cyan animate-pulse" />
            <span>Telemetry Dataset Ingestion</span>
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Upload CSV or Excel files containing battery cycles, voltage, current, and temperature readings.
          </p>
        </div>
        <button
          onClick={loadSampleDataset}
          disabled={loading}
          className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-800 border border-slate-700 hover:border-neon-cyan text-neon-cyan transition-all flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-50"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Load NASA Dummy Dataset</span>
        </button>
      </div>

      {/* Drag & Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center justify-center transition-all cursor-pointer relative ${
          isDragging
            ? 'border-neon-cyan bg-neon-cyan/10 shadow-[0_0_25px_rgba(6,182,212,0.2)]'
            : 'border-slate-700 hover:border-slate-500 bg-dark-900/60'
        }`}
      >
        <input
          type="file"
          id="dataset-upload-input"
          onChange={handleFileChange}
          accept=".csv,.xlsx,.xls"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={loading}
        />
        {loading ? (
          <div className="flex flex-col items-center space-y-3 py-6">
            <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
            <p className="text-sm font-semibold text-slate-300 animate-pulse">Ingesting data & running real-time feature extraction pipeline...</p>
          </div>
        ) : (
          <div className="space-y-4 flex flex-col items-center pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-neon-cyan shadow-md">
              <Upload className="w-8 h-8" />
            </div>
            <div className="space-y-1 text-center">
              <p className="text-base font-bold text-slate-200">
                Drag and drop your battery telemetry file here
              </p>
              <p className="text-xs text-slate-400">
                or click to browse from local file explorer (.CSV, .XLSX)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Feedback Messages */}
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center space-x-3">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Dataset Preview Table */}
      {previewData && previewData.rows && previewData.rows.length > 0 && (
        <div className="space-y-3 pt-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <FileSpreadsheet className="w-4 h-4 text-neon-cyan" />
              <span>Ingested Data Preview (Top Rows)</span>
            </h4>
            <span className="text-xs text-slate-400">Showing sample observations</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-700 bg-dark-900 shadow-lg max-h-64">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800 text-slate-200 uppercase tracking-wider sticky top-0 border-b border-slate-700">
                <tr>
                  {previewData.columns.map((col, idx) => (
                    <th key={idx} className="px-4 py-3 font-bold">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono">
                {previewData.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-800/40 transition-colors">
                    {previewData.columns.map((col, cIdx) => (
                      <td key={cIdx} className="px-4 py-2.5">
                        {typeof row[col] === 'number' ? row[col].toFixed(4) : row[col]?.toString() || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploader;
