
import React, { useState, useEffect } from 'react';

interface LampProps {
  isOn: boolean;
  onToggle: () => void;
}

const Lamp: React.FC<LampProps> = ({ isOn, onToggle }) => {
  const [isPulling, setIsPulling] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  // Random blinking effect when ON
  useEffect(() => {
    if (!isOn) return;
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isOn]);

  const handlePull = () => {
    setIsPulling(true);
    setShouldShake(true);
    onToggle();
    
    // Reset animations
    setTimeout(() => {
      setIsPulling(false);
    }, 150);
    
    setTimeout(() => {
      setShouldShake(false);
    }, 500);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      {/* Light Glow and Particles */}
      {isOn && (
        <div className="absolute top-[40%] w-[220%] h-[160%] pointer-events-none">
            <svg viewBox="0 0 400 300" className="w-full h-full opacity-40 animate-pulse">
                <defs>
                    <radialGradient id="lightGradient" cx="50%" cy="0%" r="100%" fx="50%" fy="0%">
                        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <path 
                    d="M 160 50 L 240 50 L 400 300 L 0 300 Z" 
                    fill="url(#lightGradient)" 
                />
                <circle cx="150" cy="180" r="1.5" fill="white" className="animate-ping" style={{ animationDuration: '3s' }} />
                <circle cx="250" cy="220" r="1" fill="white" className="animate-ping" style={{ animationDuration: '4s' }} />
            </svg>
        </div>
      )}

      {/* Sleep ZZZ Animation */}
      {!isOn && (
        <div className="absolute -top-10 right-20 flex flex-col items-center pointer-events-none opacity-40">
            <span className="text-xl font-bold text-blue-300 animate-bounce" style={{ animationDelay: '0s' }}>Z</span>
            <span className="text-lg font-bold text-blue-400 animate-bounce ml-4" style={{ animationDelay: '0.4s' }}>z</span>
            <span className="text-sm font-bold text-blue-500 animate-bounce ml-8" style={{ animationDelay: '0.8s' }}>z</span>
        </div>
      )}

      <svg 
        viewBox="0 0 200 300" 
        className={`w-64 h-auto drop-shadow-2xl z-10 transition-all duration-300 
          ${isOn ? 'scale-105' : 'scale-100'} 
          ${shouldShake ? 'animate-[shake_0.4s_ease-in-out]' : ''}`}
      >
        <style>
          {`
            @keyframes shake {
              0% { transform: rotate(0deg); }
              25% { transform: rotate(-2deg); }
              50% { transform: rotate(2deg); }
              75% { transform: rotate(-1deg); }
              100% { transform: rotate(0deg); }
            }
          `}
        </style>

        {/* Lamp Base Stand */}
        <rect x="92" y="150" width="16" height="130" rx="8" fill="#3f3f46" />
        <ellipse cx="100" cy="280" rx="45" ry="12" fill="#27272a" />
        
        {/* Lamp Shade */}
        <path 
            d="M 60 50 L 140 50 L 170 180 L 30 180 Z" 
            fill={isOn ? "#fbbf24" : "#18181b"} 
            stroke={isOn ? "#d97706" : "#09090b"}
            strokeWidth="3"
            className="transition-colors duration-500"
        />
        
        {/* Lamp Face */}
        <g className="transition-all duration-500">
            {isOn ? (
              <>
                <g className={`transition-opacity duration-100 ${isBlinking ? 'opacity-0' : 'opacity-100'}`}>
                  <circle cx="82" cy="100" r="6" fill="#000" />
                  <circle cx="118" cy="100" r="6" fill="#000" />
                </g>
                <line x1="76" y1="100" x2="88" y2="100" stroke="#000" strokeWidth="2.5" className={isBlinking ? 'opacity-100' : 'opacity-0'} />
                <line x1="112" y1="100" x2="124" y2="100" stroke="#000" strokeWidth="2.5" className={isBlinking ? 'opacity-100' : 'opacity-0'} />
                <path d="M 85 130 Q 100 150 115 130" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M 75 105 L 90 105" stroke="#3f3f46" strokeWidth="4" strokeLinecap="round" />
                <path d="M 110 105 L 125 105" stroke="#3f3f46" strokeWidth="4" strokeLinecap="round" />
                <path d="M 92 135 Q 100 130 108 135" stroke="#3f3f46" strokeWidth="3" fill="none" strokeLinecap="round" />
              </>
            )}
        </g>

        {/* Pull String (Rassi) - No more jittery hover! */}
        <g 
            className="cursor-pointer group"
            onClick={handlePull}
        >
            {/* Thread Shadow */}
            <line 
                x1="77" y1="180" x2="77" y2={isPulling ? 275 : 235} 
                stroke="black" strokeOpacity="0.2" strokeWidth="3" 
                className="transition-all duration-150 ease-out"
            />
            {/* Real Thread */}
            <line 
                x1="75" y1="180" x2="75" y2={isPulling ? 270 : 230} 
                stroke={isOn ? "#92400e" : "#52525b"} strokeWidth="2.5" 
                className="transition-all duration-150 ease-out"
            />
            {/* The Orange Handle (Ghola) - Stabilized */}
            <circle 
                cx="75" 
                cy={isPulling ? 275 : 235} 
                r="8" 
                fill={isOn ? "#f59e0b" : "#3f3f46"} 
                stroke={isOn ? "#b45309" : "#18181b"}
                strokeWidth="1.5"
                className="transition-all duration-150 ease-out"
            />
            
            {/* Click Burst Effect */}
            {isPulling && (
              <g className="animate-ping pointer-events-none">
                 <circle cx="75" cy="275" r="12" fill="#fbbf24" opacity="0.4" />
              </g>
            )}
            
            {/* Larger interaction area to make it easy to grab */}
            <rect x="55" y="170" width="40" height="120" fill="transparent" />
        </g>
      </svg>
    </div>
  );
};

export default Lamp;
