import React, { useState } from 'react';
import VideoPlayer from './components/VideoPlayer';
import { Settings } from 'lucide-react';

function App() {
  const [url, setUrl] = useState('simulate');
  const [activeUrl, setActiveUrl] = useState('');

  const handlePlay = (e) => {
    e.preventDefault();
    setActiveUrl(url);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">

      {/* Hero Section */}
      <header className="mb-10 text-center relative z-10">
        <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-2">
          <div className="bg-slate-900 rounded-xl px-6 py-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
              RTSP Overlay Studio
            </h1>
          </div>
        </div>
        <p className="text-slate-300 font-light text-lg mt-2 tracking-wide">
          Professional Real-time Stream Personalization
        </p>
      </header>

      {/* URL Input Bar */}
      <div className="w-full max-w-3xl glass-panel rounded-2xl p-2 mb-8 shadow-2xl relative z-10">
        <form onSubmit={handlePlay} className="flex gap-2">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter RTSP URL or 'simulate' for demo"
            className="flex-1 bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono text-sm"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-2 rounded-xl font-bold shadow-lg transition-all transform hover:scale-[1.02] active:scale-95"
          >
            Load Stream
          </button>
        </form>
      </div>

      {/* Main Player Area */}
      <div className="w-full max-w-[1400px]">
        <VideoPlayer rtspUrl={activeUrl} />
      </div>

    </div>
  );
}

export default App;
