'use client';

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Brain, Search, Plus, Trash2, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const memories = [
  { key: 'Preferred Coffee', value: 'Black, no sugar, served at 72°C', category: 'Personal' },
  { key: 'Iron Man Suit Color', value: 'Hot rod red and gold', category: 'Gear' },
  { key: 'Meeting Reminder', value: 'Tony Stark is always late to meetings with Pepper Potts', category: 'Context' },
  { key: 'Flight Protocol', value: 'Engage thrusters at 10% for urban areas', category: 'Automation' },
];

export default function MemoryPage() {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold neon-glow uppercase tracking-tighter">Neural Memory</h2>
            <p className="text-gray-400 mt-1">Persistent context and user preferences stored in the core.</p>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 glass border-cyan-500/50 text-cyan-400 font-bold rounded-xl hover:bg-cyan-500 hover:text-black transition-all">
            <Plus size={20} />
            ADD MEMORY
          </button>
        </header>

        <div className="mb-8 relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search neural patterns..." 
            className="w-full bg-cyan-950/10 border border-cyan-900/30 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-cyan-500/50"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {memories.map((memory, i) => (
            <motion.div
              key={memory.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 border border-cyan-900/30 hover:border-cyan-500/40 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <Tag size={14} className="text-cyan-500" />
                  <span className="text-[10px] uppercase font-black tracking-widest text-cyan-500/60">{memory.category}</span>
                </div>
                <button className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded transition-all">
                  <Trash2 size={16} />
                </button>
              </div>
              <h3 className="text-lg font-bold mb-2 text-cyan-50">{memory.key}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{memory.value}</p>
            </motion.div>
          ))}
          
          <div className="glass p-6 border-dashed border-cyan-900/30 flex flex-col items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-500/50 transition-all cursor-pointer">
            <Brain size={32} className="mb-2 opacity-20" />
            <span className="text-sm font-medium">Capture New Context Pattern</span>
          </div>
        </div>
      </main>
    </div>
  );
}
