'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/Sidebar';
import { 
  Zap, 
  Clock, 
  Activity, 
  Search,
  Bell
} from 'lucide-react';

const stats = [
  { label: 'Uptime', value: '99.9%', icon: Activity, color: 'text-green-400' },
  { label: 'Processing Power', value: '4.2 TFLOPS', icon: Zap, color: 'text-cyan-400' },
  { label: 'Tasks Completed', value: '1,284', icon: Clock, color: 'text-purple-400' },
];

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold neon-glow">Welcome back, Sir.</h2>
            <p className="text-gray-400 mt-1">All systems are operational.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search systems..." 
                className="bg-cyan-900/10 border border-cyan-900/30 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all w-64"
              />
            </div>
            <button className="p-2 glass hover:bg-cyan-500/10 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-ping" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 border border-cyan-900/30 hover:border-cyan-500/50 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-cyan-500/10 ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="glass p-8 min-h-[400px]">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Activity className="text-cyan-400" size={20} />
              System Status
            </h3>
            <div className="space-y-6">
              {[
                { name: 'Core AI Engine', status: 'Optimal', level: 95 },
                { name: 'Database Clusters', status: 'Stable', level: 82 },
                { name: 'Memory Synchronization', status: 'Active', level: 100 },
                { name: 'External API Integration', status: 'Ready', level: 78 }
              ].map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{item.name}</span>
                    <span className="text-cyan-400">{item.status}</span>
                  </div>
                  <div className="h-1.5 w-full bg-cyan-900/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.level}%` }}
                      className="h-full bg-cyan-500 shadow-[0_0_10px_#00f3ff]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="glass p-8 min-h-[400px]">
            <h3 className="text-xl font-semibold mb-6">Recent Activites</h3>
            <div className="space-y-4">
              {[
                'Neural pattern analysis complete.',
                'Security protocols updated to v2.4.1.',
                'Financial report for Stark Industries generated.',
                'New voice model synchronized.'
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-cyan-900/10 transition-all border border-transparent hover:border-cyan-900/30">
                  <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_5px_#00f3ff]" />
                  <span className="text-sm text-gray-300">{activity}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
