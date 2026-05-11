'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/Sidebar';
import { Mic, MicOff, Volume2, Waveform as Wave } from 'lucide-react';

export default function VoicePage() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        {/* Voice Animation Rings */}
        <div className="relative flex items-center justify-center">
          <AnimatePresence>
            {isActive && (
              <>
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.5, opacity: 0.3 }}
                  exit={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  className="absolute w-64 h-64 border-2 border-cyan-500 rounded-full shadow-[0_0_50px_#00f3ff]"
                />
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 2, opacity: 0.2 }}
                  exit={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                  className="absolute w-64 h-64 border-2 border-cyan-400 rounded-full shadow-[0_0_30px_#00f3ff]"
                />
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 2.5, opacity: 0.1 }}
                  exit={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 1 }}
                  className="absolute w-64 h-64 border-2 border-cyan-300 rounded-full shadow-[0_0_20px_#00f3ff]"
                />
              </>
            )}
          </AnimatePresence>

          <button 
            onClick={() => setIsActive(!isActive)}
            className={`relative z-10 w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 ${
              isActive 
                ? "bg-cyan-500 shadow-[0_0_80px_rgba(0,243,255,0.6)] scale-110" 
                : "bg-cyan-900/20 border border-cyan-500/30 hover:border-cyan-500/60"
            }`}
          >
            {isActive ? (
              <Mic size={64} className="text-black" />
            ) : (
              <MicOff size={64} className="text-cyan-500/50" />
            )}
          </button>
        </div>

        <div className="mt-20 text-center relative z-10">
          <h2 className="text-4xl font-bold neon-glow mb-4 uppercase tracking-[0.2em]">
            {isActive ? "Listening..." : "Voice Command Inactive"}
          </h2>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            {isActive 
              ? "Say 'JARVIS' followed by your command. I'm ready to assist." 
              : "Click the central core to initiate vocal synchronization protocol."
            }
          </p>

          <div className="flex gap-4 justify-center">
            <div className="glass px-6 py-3 border-cyan-500/30 flex items-center gap-3">
              <Volume2 size={20} className="text-cyan-400" />
              <span className="text-sm font-medium uppercase tracking-widest">Speaker: Active</span>
            </div>
            <div className="glass px-6 py-3 border-cyan-500/30 flex items-center gap-3">
              <Wave size={20} className="text-cyan-400" />
              <span className="text-sm font-medium uppercase tracking-widest">Sensitivity: High</span>
            </div>
          </div>
        </div>

        {/* Mock Waveform at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-1 px-4 opacity-30">
          {Array.from({ length: 60 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isActive ? [20, Math.random() * 80 + 20, 20] : 10 
              }}
              transition={{ 
                duration: 0.5, 
                repeat: Infinity, 
                delay: i * 0.05 
              }}
              className="w-1 bg-cyan-500 rounded-full"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
