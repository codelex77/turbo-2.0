'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, Zap, Cpu, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
        
        {/* Grid lines */}
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{ 
            backgroundImage: `linear-gradient(#00f3ff 1px, transparent 1px), linear-gradient(90deg, #00f3ff 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      <nav className="relative z-10 px-8 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.5)]">
            <Shield className="text-black" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tighter neon-glow">JARVIS</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-gray-400">
          <a href="#features" className="hover:text-cyan-400 transition-colors">Capabilities</a>
          <a href="#security" className="hover:text-cyan-400 transition-colors">Security</a>
          <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
        </div>

        <Link 
          href="/login" 
          className="px-6 py-2 glass border border-cyan-500/50 text-cyan-400 text-sm font-bold rounded-full hover:bg-cyan-500 hover:text-black transition-all shadow-[0_0_15px_rgba(0,243,255,0.1)]"
        >
          IDENTITY PROTOCOL
        </Link>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
        >
          Project Just A Rather Very Intelligent System
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
        >
          THE NEXT EVOLUTION OF <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 neon-glow">HUMAN INTELLIGENCE</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-400 text-xl max-w-2xl mb-12 leading-relaxed"
        >
          Meet JARVIS. Your advanced AI assistant designed for mission-critical operations, 
          unparalleled automation, and multi-modal intelligence.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link 
            href="/login" 
            className="px-10 py-5 bg-cyan-500 text-black font-black rounded-2xl text-lg shadow-[0_0_30px_rgba(0,243,255,0.4)] hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
          >
            GET STARTED
            <Zap size={20} />
          </Link>
          <button className="px-10 py-5 glass border border-white/10 font-bold rounded-2xl text-lg hover:bg-white/5 transition-all">
            DOCUMENTATION
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-left"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <Cpu className="text-cyan-400" size={24} />
            </div>
            <h3 className="text-xl font-bold">Neural Engine v4</h3>
            <p className="text-gray-500 text-sm">Powered by GPT-4 and custom fine-tuned models for Stark-level precision.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <Globe className="text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold">Omni-Channel Sync</h3>
            <p className="text-gray-500 text-sm">Synchronize your thoughts across mobile, web, and iron suits instantly.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Shield className="text-purple-400" size={24} />
            </div>
            <h3 className="text-xl font-bold">Protocol Alpha</h3>
            <p className="text-gray-500 text-sm">End-to-end encryption with biometric verification and multi-sig authorization.</p>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-10 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs uppercase tracking-[0.2em]">
          <p>© 2024 Stark Industries. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Legal</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
