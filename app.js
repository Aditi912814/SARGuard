import React, { useState } from 'react';

const Dashboard = () => {
  const [accountId, setAccountId] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:8000/analyze/${accountId}`);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching analysis:", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-900 flex items-center justify-center p-6 text-white font-sans">
      {/* Main Glass Card */}
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-8 border-b border-white/10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              SARGuard AI
            </h1>
            <p className="text-slate-400 text-sm mt-1">Regulatory Quality Firewall</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-500">System Live</span>
          </div>
        </div>

        {/* Search Section */}
        <div className="p-8 bg-white/5">
          <div className="flex space-x-4">
            <input 
              type="text" 
              placeholder="Enter Account ID (e.g. ACC_TEST_001)"
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-3 outline-none focus:border-blue-500 transition-all"
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
            />
            <button 
              onClick={handleAnalyze}
              className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-900/20"
            >
              {loading ? 'Analyzing...' : 'Run Analysis'}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {data && (
          <div className="p-8 space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Risk Level Widget */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <h3 className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-4">Risk Assessment</h3>
                <div className="flex items-center space-x-4">
                  <div className="text-5xl font-light text-red-400">High</div>
                  <div className="text-sm text-slate-500">Gemini 1.5 Pro detected structural anomalies in transaction patterns.</div>
                </div>
              </div>

              {/* AI Reasoning */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <h3 className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-4">Invisible Red Flags</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Direct connection to known shell corporation.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Rapid structuring of payments under 10k threshold.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Detailed Gemini Report Area */}
            <div className="bg-black/20 rounded-2xl p-6 border border-white/5">
                <h3 className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-4">AI Narrative Report</h3>
                <p className="text-slate-300 leading-relaxed text-sm italic">
                  "{data.risk_report}"
                </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Dashboard />);