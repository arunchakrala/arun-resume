// HUDBackground.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function HUDBackground() {
  const [time, setTime] = useState(new Date());

  // Live clock
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Full-screen container */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">

        {/* ---------- Scan-lines CRT effect ---------- */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-px bg-cyan-400"
              style={{ top: `${i * 3.33}%` }}
              animate={{ opacity: [0.05, 0.15, 0.05] }}
              transition={{
                duration: 2 + i * 0.05,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
          {/* Sweeping scan line */}
          <motion.div
            className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-30"
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        {/* ---------- Corner brackets ---------- */}
        {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const).map(pos => (
          <div
            key={pos}
            className={`
              absolute w-24 h-24 border-cyan-400
              ${pos.includes('top') ? 'border-t-2' : 'border-b-2'}
              ${pos.includes('left') ? 'border-l-2 left-0' : 'border-r-2 right-0'}
              ${pos.includes('top') ? 'top-0' : 'bottom-0'}
            `}
          />
        ))}

        {/* ---------- Radar sweep (center) ---------- */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        >
          <svg width="300" height="300" className="opacity-20">
            <circle cx="150" cy="150" r="140" stroke="currentColor" strokeWidth="1" fill="none" className="text-cyan-400" />
            <circle cx="150" cy="150" r="100" stroke="currentColor" strokeWidth="1" fill="none" className="text-cyan-400" />
            <circle cx="150" cy="150" r="60"  stroke="currentColor" strokeWidth="1" fill="none" className="text-cyan-400" />
            {/* Sweep line */}
            <line x1="150" y1="150" x2="150" y2="10" stroke="currentColor" strokeWidth="2" className="text-cyan-300">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 150 150"
                to="360 150 150"
                dur="12s"
                repeatCount="indefinite"
              />
            </line>
          </svg>
        </motion.div>

        {/* ---------- Grid overlay ---------- */}
        <svg className="absolute inset-0 w-full h-full opacity-5">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* ---------- Bottom status bar ---------- */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm border-t border-cyan-500 border-opacity-40 p-2 flex justify-between items-center text-xs text-cyan-300 font-mono"
        >
          <div className="flex items-center space-x-6">
            <span>SECTOR 7G</span>
            <span className="flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse" />
              ONLINE
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>{time.toLocaleTimeString()}</span>
            <span className="text-cyan-400">HUD v1.3</span>
          </div>
        </motion.div>
      </div>

      {/* Optional global styles (Tailwind + keyframes) */}
      {/* <style jsx>{`
        @keyframes scan {
          from { transform: translateY(-100%); }
          to   { transform: translateY(200%); }
        }
      `}</style> */}
    </>
  );
}