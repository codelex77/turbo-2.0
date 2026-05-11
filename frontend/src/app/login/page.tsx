'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse [animation-delay:2s]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass p-8 relative z-10 border border-cyan-500/20"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-cyan-500/50 shadow-[0_0_20px_rgba(0,243,255,0.2)]">
            <Shield className="text-cyan-400" size={32} />
          </div>
          <h1 className="text-3xl font-bold neon-glow">Identity Protocol</h1>
          <p className="text-gray-400 mt-2">Sir, please authenticate to access the core systems.</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-400 uppercase tracking-widest ml-1">Email Hash</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="stark@avengers.com"
                className="w-full bg-cyan-900/10 border border-cyan-900/30 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-cyan-500 transition-all text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-400 uppercase tracking-widest ml-1">Access Key</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-cyan-900/10 border border-cyan-900/30 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-cyan-500 transition-all text-white"
              />
            </div>
          </div>

          <button className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:scale-[1.02] active:scale-95 group">
            INITIATE AUTHENTICATION
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 flex items-center gap-4">
          <div className="flex-1 h-px bg-cyan-900/30" />
          <span className="text-xs text-gray-500 uppercase tracking-widest">Secondary Channels</span>
          <div className="flex-1 h-px bg-cyan-900/30" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          <button className="flex items-center justify-center gap-3 py-3 glass hover:bg-cyan-500/10 transition-all text-sm font-medium border border-cyan-900/30">
            <Github size={20} />
            Connect via Github
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          New operative? <Link href="/register" className="text-cyan-400 hover:underline">Apply for credentials</Link>
        </p>
      </motion.div>
    </div>
  );
}
