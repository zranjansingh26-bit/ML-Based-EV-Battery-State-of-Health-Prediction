import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import ResearchMode from './pages/ResearchMode';
import PerformanceMetrics from './pages/PerformanceMetrics';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  const [uploaderOpenTrigger, setUploaderOpenTrigger] = useState(0);
  const [currentPrediction, setCurrentPrediction] = useState(null);

  const handleOpenUploader = () => {
    setUploaderOpenTrigger(prev => prev + 1);
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-dark-900 text-slate-100 font-sans selection:bg-neon-cyan/30 selection:text-neon-cyan relative overflow-x-hidden">
        
        {/* Background Ambient Glows */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-neon-cyan/10 rounded-full blur-[160px] pointer-events-none -z-10" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[180px] pointer-events-none -z-10" />

        {/* Top Navbar */}
        <Navbar onOpenUploader={handleOpenUploader} />

        {/* Main Content Area */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard uploaderOpenTrigger={uploaderOpenTrigger} />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/research" element={<ResearchMode />} />
            <Route path="/performance" element={<PerformanceMetrics />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>

        {/* Floating AI Chatbot Assistant */}
        <AIChatbot currentPrediction={currentPrediction} />

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
