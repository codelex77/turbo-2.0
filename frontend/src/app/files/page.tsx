'use client';

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { 
  File, 
  Upload, 
  Search, 
  Grid, 
  List, 
  Download, 
  MoreVertical 
} from 'lucide-react';

const files = [
  { name: 'stark_industries_q4.pdf', size: '2.4 MB', date: '2 hours ago', type: 'PDF' },
  { name: 'mark_85_schematics.dwg', size: '14.8 MB', date: 'Yesterday', type: 'CAD' },
  { name: 'avengers_protocol.docx', size: '45 KB', date: 'Oct 12, 2023', type: 'DOCX' },
  { name: 'pepper_birthday_list.txt', size: '1 KB', date: 'Oct 10, 2023', type: 'TXT' },
];

export default function FilesPage() {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold neon-glow uppercase tracking-tighter">Encrypted Storage</h2>
            <p className="text-gray-400 mt-1">Secure repository for all mission-critical documentation.</p>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-bold rounded-xl shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:scale-105 transition-all active:scale-95">
            <Upload size={20} />
            UPLOAD NEW FILE
          </button>
        </header>

        <div className="glass overflow-hidden border border-cyan-900/30">
          <div className="p-4 border-b border-cyan-900/30 flex justify-between items-center bg-cyan-950/10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search repository..." 
                className="bg-black/40 border border-cyan-900/30 rounded-lg py-1.5 pl-9 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 w-64"
              />
            </div>
            <div className="flex gap-1">
              <button className="p-2 bg-cyan-500/20 text-cyan-400 rounded"><Grid size={18} /></button>
              <button className="p-2 hover:bg-cyan-900/20 text-gray-500 rounded transition-all"><List size={18} /></button>
            </div>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-gray-500 border-b border-cyan-900/30 bg-black/20">
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Size</th>
                <th className="px-6 py-4 font-medium">Modified</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-900/20">
              {files.map((file) => (
                <tr key={file.name} className="hover:bg-cyan-500/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-900 rounded-lg group-hover:bg-cyan-900/30 transition-colors">
                        <File size={18} className="text-cyan-400" />
                      </div>
                      <span className="text-sm font-medium">{file.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{file.size}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{file.date}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] px-2 py-0.5 rounded border border-cyan-500/30 text-cyan-400 bg-cyan-500/5 uppercase font-bold">
                      {file.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-1.5 hover:bg-cyan-500/20 rounded text-gray-400 hover:text-cyan-400 transition-all"><Download size={16} /></button>
                      <button className="p-1.5 hover:bg-cyan-500/20 rounded text-gray-400 hover:text-cyan-400 transition-all"><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
