import { useState, useEffect } from 'react';

export default function ElectricLoading() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 0;
        return prev + Math.random() * 10;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-black overflow-hidden flex items-center justify-center">
      {/* Main loading content */}
      <div className="relative z-10 text-center px-6">
        {/* Loading text */}
        <div className="mb-8">
          <h1 
            className="text-5xl md:text-7xl font-black mb-4"
            style={{
              background: 'linear-gradient(135deg, #22d3ee, #a78bfa, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(139, 92, 246, 0.5)',
              animation: 'pulse 2s ease-in-out infinite'
            }}
          >
            Loading
          </h1>
        </div>

        {/* Progress bar */}
        <div className="max-w-md mx-auto">
          <div 
            className="h-2 rounded-full backdrop-blur-xl bg-slate-900/60 border overflow-hidden"
            style={{
              borderColor: 'rgba(139, 92, 246, 0.3)',
              boxShadow: '0 0 20px rgba(139, 92, 246, 0.2)'
            }}
          >
            <div 
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.min(progress, 100)}%`,
                background: 'linear-gradient(90deg, #06b6d4, #8b5cf6, #ec4899)',
                boxShadow: '0 0 20px rgba(139, 92, 246, 0.8), 0 0 10px rgba(6, 182, 212, 0.6)'
              }}
            />
          </div>
          
          {/* Progress percentage */}
          <div className="mt-4 text-gray-400 text-sm font-medium">
            {Math.min(Math.round(progress), 100)}% მუშავდება...
          </div>
        </div>
      </div>
    </div>
  );
}