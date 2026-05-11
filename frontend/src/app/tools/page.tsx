'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/Sidebar';
import { 
  ImageIcon, 
  Code2, 
  Lightbulb, 
  FileSearch, 
  Wand2, 
  Terminal 
} from 'lucide-react';

const tools = [
  { 
    name: 'Neural Vision', 
    description: 'Generate high-fidelity imagery from neural prompts.', 
    icon: ImageIcon, 
    color: 'text-pink-400',
    bg: 'bg-pink-500/10'
  },
  { 
    name: 'Syntactic Logic', 
    description: 'Advanced code generation and refactoring engine.', 
    icon: Code2, 
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10'
  },
  { 
    name: 'Conceptualizer', 
    description: 'Brainstorm business models and innovation vectors.', 
    icon: Lightbulb, 
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10'
  },
  { 
    name: 'Data Excavator', 
    description: 'Deep analysis of complex documents and datasets.', 
    icon: FileSearch, 
    color: 'text-purple-400',
    bg: 'bg-purple-500/10'
  },
  { 
    name: 'Style Mimic', 
    description: 'Rewrite content in any specified persona or format.', 
    icon: Wand2, 
    color: 'text-blue-400',
    bg: 'bg-blue-500/10'
  },
  { 
    name: 'Kernel Terminal', 
    description: 'Direct shell access for system-level automations.', 
    icon: Terminal, 
    color: 'text-green-400',
    bg: 'bg-green-500/10'
  },
];

export default function ToolsPage() {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10">
          <h2 className="text-3xl font-bold neon-glow">AI Toolbelt</h2>
          <p className="text-gray-400 mt-1">Specialized subsystems for specific operational requirements.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="glass p-8 border border-cyan-900/30 hover:border-cyan-500/50 transition-all cursor-pointer group"
            >
              <div className={`w-14 h-14 rounded-2xl ${tool.bg} flex items-center justify-center mb-6 border border-white/5 group-hover:border-white/20 transition-all`}>
                <tool.icon className={tool.color} size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">{tool.name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{tool.description}</p>
              
              <div className="mt-8 flex items-center text-xs font-bold text-cyan-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                Initialize Subsystem
                <div className="ml-2 w-4 h-px bg-cyan-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
