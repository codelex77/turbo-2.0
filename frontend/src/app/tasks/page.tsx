'use client';

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ListTodo, Plus, CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const tasks = [
  { id: 1, title: 'Upgrade Mark 85 arc reactor', status: 'pending', priority: 'high', deadline: '2 hours' },
  { id: 2, title: 'Analyze Ultron remains for data leaks', status: 'active', priority: 'critical', deadline: 'Immediate' },
  { id: 3, title: 'Update JARVIS core protocols', status: 'completed', priority: 'medium', deadline: 'Done' },
  { id: 4, title: 'Schedule dinner with Pepper Potts', status: 'pending', priority: 'high', deadline: 'Tomorrow' },
];

export default function TasksPage() {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold neon-glow uppercase tracking-tighter">Mission Control</h2>
            <p className="text-gray-400 mt-1">Operational task list and system objectives.</p>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-bold rounded-xl shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:scale-105 transition-all">
            <Plus size={20} />
            NEW MISSION
          </button>
        </header>

        <div className="space-y-4">
          {tasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-5 border border-cyan-900/30 flex items-center gap-4 hover:border-cyan-500/50 transition-all group"
            >
              <div className="cursor-pointer">
                {task.status === 'completed' ? (
                  <CheckCircle2 className="text-green-500" size={24} />
                ) : (
                  <Circle className="text-gray-600 group-hover:text-cyan-400" size={24} />
                )}
              </div>
              
              <div className="flex-1">
                <h3 className={`font-bold ${task.status === 'completed' ? 'text-gray-500 line-through' : 'text-white'}`}>
                  {task.title}
                </h3>
                <div className="flex gap-4 mt-1">
                  <div className="flex items-center gap-1 text-[10px] uppercase font-black tracking-widest text-gray-500">
                    <Clock size={12} />
                    {task.deadline}
                  </div>
                  <div className={`flex items-center gap-1 text-[10px] uppercase font-black tracking-widest ${
                    task.priority === 'critical' ? 'text-red-500' : task.priority === 'high' ? 'text-yellow-500' : 'text-cyan-500'
                  }`}>
                    <AlertCircle size={12} />
                    {task.priority} PRIORITY
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-cyan-900/50 rounded hover:bg-cyan-500/10 transition-all">
                  Initialize
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
