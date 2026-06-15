import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, Battery, Zap } from 'lucide-react';

const AIChatbot = ({ currentPrediction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Greetings! I am your AI EV Battery Intelligence Assistant. Ask me anything about State of Health (SoH), Remaining Useful Life (RUL), or degradation patterns." }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userText = input;
    const newMsgs = [...messages, { sender: 'user', text: userText }];
    setMessages(newMsgs);
    setInput('');

    setTimeout(() => {
      let botResponse = "";
      const lower = userText.toLowerCase();

      if (lower.includes('soh') || lower.includes('state of health')) {
        botResponse = currentPrediction
          ? `Based on your active prediction, the battery State of Health is currently ${currentPrediction.soh_percentage}%. This reflects the total available capacity relative to its pristine factory rating (2.0 Ah).`
          : "State of Health (SoH) represents the ratio of a battery's current maximum capacity to its initial rated capacity. An automotive EV battery is typically considered end-of-life when SoH drops below 70% or 80%.";
      } else if (lower.includes('rul') || lower.includes('remaining useful life') || lower.includes('cycles')) {
        botResponse = currentPrediction
          ? `Your active prediction estimates ${currentPrediction.rul_cycles} remaining full charge-discharge cycles before hitting the automotive repurposing threshold.`
          : "Remaining Useful Life (RUL) predicts how many operational cycles or kilometers the EV battery can sustain before its capacity fade exceeds safety thresholds.";
      } else if (lower.includes('recommendation') || lower.includes('retire') || lower.includes('stationary')) {
        botResponse = currentPrediction
          ? `AI Recommendation: ${currentPrediction.recommendation_status}. Explanation: ${currentPrediction.ai_explanation}`
          : "Our platform evaluates battery health into three distinct categories: Continue EV Usage (SoH >= 80%), Downgrade to Stationary Storage (60% <= SoH < 80%), and Retire Battery (< 60%).";
      } else if (lower.includes('resistance') || lower.includes('internal resistance') || lower.includes('sei')) {
        botResponse = "Internal resistance growth is a primary indicator of Solid Electrolyte Interphase (SEI) layer thickening and electrolyte decomposition. High resistance causes voltage sag and unwanted thermal generation.";
      } else {
        botResponse = "Fascinating inquiry! Based on NASA PCoE battery degradation mechanics, factors such as extreme discharge currents, elevated ambient temperatures (>35°C), and frequent DC fast charging accelerate capacity fade. Is there a specific parameter from your dataset you'd like me to analyze?";
      }

      setMessages([...newMsgs, { sender: 'bot', text: botResponse }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 sm:w-96 bg-dark-800 border border-slate-700/80 shadow-[0_0_30px_rgba(6,182,212,0.3)] rounded-2xl overflow-hidden flex flex-col h-[480px] transition-all duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-neon-cyan/20 via-slate-800 to-neon-purple/20 border-b border-slate-700 px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-neon-cyan/20 border border-neon-cyan flex items-center justify-center text-neon-cyan">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white flex items-center space-x-1.5">
                  <span>EV Battery AI Guide</span>
                  <Sparkles className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
                </div>
                <span className="text-xs text-emerald-400 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span>Online & Ready</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white hover:bg-slate-700/50 p-1.5 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-dark-900/60 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-white rounded-br-none shadow-[0_4_15px_rgba(6,182,212,0.3)]'
                      : 'bg-slate-800 text-slate-200 border border-slate-700/60 rounded-bl-none shadow-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-3 bg-dark-800 border-t border-slate-700 flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about SoH, RUL, degradation..."
              className="flex-1 bg-dark-900 border border-slate-700 text-slate-200 text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-neon-cyan transition-colors"
            />
            <button
              onClick={handleSend}
              className="p-2.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="glow-button px-4 py-3.5 rounded-full flex items-center space-x-2.5 shadow-[0_0_25px_rgba(6,182,212,0.5)] group animate-bounce hover:animate-none"
        >
          <Bot className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
          <span className="font-extrabold pr-1 text-sm tracking-wide">AI Assistant</span>
        </button>
      )}
    </div>
  );
};

export default AIChatbot;
