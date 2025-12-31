import React, { useState, useEffect } from 'react';

export default function NewYearGreeting() {
  const [particles, setParticles] = useState([]);
  const [fireworks, setFireworks] = useState([]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 2,
    }));
    setParticles(newParticles);

    // Generate fireworks periodically
    const interval = setInterval(() => {
      const newFirework = {
        id: Date.now(),
        left: 20 + Math.random() * 60,
        top: 20 + Math.random() * 40,
      };
      setFireworks(prev => [...prev, newFirework]);
      setTimeout(() => {
        setFireworks(prev => prev.filter(f => f.id !== newFirework.id));
      }, 1000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-red-800 to-blue-950 relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated background particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"
          style={{
            left: `${particle.left}%`,
            top: '-10px',
            animation: `fall ${particle.duration}s linear ${particle.delay}s infinite`,
          }}
        />
      ))}

      {/* Fireworks */}
      {fireworks.map(firework => (
        <div
          key={firework.id}
          className="absolute"
          style={{ left: `${firework.left}%`, top: `${firework.top}%` }}
        >
          <svg width="100" height="100" className="animate-ping">
            <circle cx="50" cy="50" r="5" fill="#ef4444" opacity="0.8" />
            <circle cx="50" cy="50" r="3" fill="#3b82f6" opacity="0.8" />
            <circle cx="50" cy="50" r="2" fill="#ffffff" opacity="0.9" />
          </svg>
        </div>
      ))}

      {/* Main content card */}
      <div className="relative z-10 max-w-4xl w-full">
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl shadow-2xl border-4 border-white border-opacity-30 overflow-hidden">
          {/* Decorative top banner */}
          <div className="bg-gradient-to-r from-red-600 via-white to-blue-600 h-4"></div>
          
          <div className="p-8 md:p-12 text-center">
            {/* Stars decoration */}
            <div className="flex justify-center gap-4 mb-6">
              <svg className="w-8 h-8 text-yellow-300 animate-spin" style={{ animationDuration: '3s' }} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <svg className="w-12 h-12 text-yellow-300 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <svg className="w-8 h-8 text-yellow-300 animate-spin" style={{ animationDuration: '3s' }} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            {/* Photo placeholder */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-red-400 via-white to-blue-400 p-1 shadow-2xl animate-pulse">
                  <div className="w-full h-full rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
                    <svg className="w-20 h-20 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                {/* Sparkles around photo */}
                <div className="absolute -top-2 -right-2 w-6 h-6 text-yellow-300">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 text-yellow-300">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Main greeting */}
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-700 v to-pink-400 animate-pulse">
              HAPPY NEW YEAR
            </h1>
            
            <div className="text-8xl md:text-9xl font-black mb-6 text-white drop-shadow-2xl">
              2026
            </div>

            {/* Message from */}
            <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-6 backdrop-blur-sm border-2 border-white border-opacity-40">
              <p className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Wishing you joy, success, and prosperity. 2026 ikuje na blessings
              </p>
              <p className="text-xl md:text-2xl text-blue-100">
                From: <span className="font-bold text-red-300">Dev Macharia</span>
              </p>
            </div>

            {/* Decorative elements */}
            <div className="flex justify-center gap-6 flex-wrap">
              {/* Party popper */}
              <svg className="w-12 h-12 text-red-400 animate-bounce" style={{ animationDelay: '0s' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 21a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.5L14 1.5 17.5 5H21a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7Z"/>
                <circle cx="9" cy="10" r="1"/>
                <circle cx="15" cy="10" r="1"/>
                <circle cx="12" cy="13" r="1"/>
                <circle cx="9" cy="16" r="1"/>
                <circle cx="15" cy="16" r="1"/>
              </svg>
              
              {/* Champagne glass */}
              <svg className="w-12 h-12 text-yellow-300 animate-bounce" style={{ animationDelay: '0.1s' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 3l2 8h8l2-8H6zm5 10v5H9v2h6v-2h-2v-5h-2z"/>
              </svg>
              
              {/* Gift box */}
              <svg className="w-12 h-12 text-blue-400 animate-bounce" style={{ animationDelay: '0.2s' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
              </svg>
              
              {/* Balloon */}
              <svg className="w-12 h-12 text-red-400 animate-bounce" style={{ animationDelay: '0.3s' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.68 2 6 4.68 6 8c0 2.66 1.74 4.91 4.15 5.67L9 22h2v-6h2v6h2l-1.15-8.33C16.26 12.91 18 10.66 18 8c0-3.32-2.68-6-6-6zm0 2c2.21 0 4 1.79 4 4 0 1.86-1.28 3.41-3 3.86V10h-2v1.86c-1.72-.45-3-2-3-3.86 0-2.21 1.79-4 4-4z"/>
              </svg>
            </div>
          </div>

          {/* Decorative bottom banner */}
          <div className="bg-gradient-to-r from-blue-600 via-white to-red-600 h-4"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fall {
          from {
            transform: translateY(-10px);
            opacity: 0.8;
          }
          to {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}