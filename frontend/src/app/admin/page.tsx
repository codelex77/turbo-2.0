'use client';

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Users, BarChart3, ShieldAlert, Settings as SettingsIcon, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminPage() {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10">
          <h2 className="text-3xl font-bold neon-glow uppercase tracking-tighter">System Administration</h2>
          <p className="text-gray-400 mt-1">High-level control over the JARVIS ecosystem and operatives.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Operatives', value: '142', icon: Users, color: 'text-blue-400' },
            { label: 'Active Sessions', value: '24', icon: BarChart3, color: 'text-cyan-400' },
            { label: 'Revenue (MTD)', value: '$12,480', icon: DollarSign, color: 'text-green-400' },
            { label: 'System Load', value: '14%', icon: ShieldAlert, color: 'text-purple-400' },
          ].map((stat, i) => (
            <div key={stat.label} className="glass p-6 border border-cyan-900/30">
              <stat.icon className={`${stat.color} mb-4`} size={24} />
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="glass p-8 border border-cyan-900/30">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Users size={20} className="text-cyan-400" />
            Recent Operative Enrollments
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Peter Parker', email: 'peter@dailybugle.com', role: 'User', status: 'Active' },
              { name: 'Bruce Banner', email: 'hulk@avengers.org', role: 'Premium', status: 'Active' },
              { name: 'Natasha Romanoff', email: 'blackwidow@shield.gov', role: 'Admin', status: 'Active' },
              { name: 'Steve Rogers', email: 'cap@stark.com', role: 'User', status: 'Inactive' },
            ].map((user) => (
              <div key={user.email} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-900/30 flex items-center justify-center font-bold text-cyan-400">
                    {user.name[0]}
                  </div>
                  <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <div className="flex gap-8 items-center">
                  <span className="text-xs uppercase font-bold tracking-widest text-cyan-500">{user.role}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded border ${user.status === 'Active' ? 'border-green-500 text-green-500 bg-green-500/10' : 'border-red-500 text-red-500 bg-red-500/10'} uppercase font-bold`}>
                    {user.status}
                  </span>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <SettingsIcon size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
