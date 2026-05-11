'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  MessageSquare, 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Brain, 
  Mic, 
  Zap, 
  ShieldCheck,
  ListTodo 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Chat', href: '/chat', icon: MessageSquare },
  { name: 'Tasks', href: '/tasks', icon: ListTodo },
  { name: 'Memory', href: '/memory', icon: Brain },
  { name: 'Voice', href: '/voice', icon: Mic },
  { name: 'Files', href: '/files', icon: FileText },
  { name: 'Tools', href: '/tools', icon: Zap },
  { name: 'Admin', href: '/admin', icon: ShieldCheck },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen glass border-r border-cyan-900/30 flex flex-col p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded-full bg-cyan-500 animate-pulse neon-border" />
        <h1 className="text-xl font-bold neon-glow tracking-widest uppercase">JARVIS</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              pathname === item.href 
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50" 
                : "text-gray-400 hover:text-cyan-300 hover:bg-cyan-900/20"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-transform group-hover:scale-110",
              pathname === item.href && "text-cyan-400"
            )} />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-cyan-900/30">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Tony Stark</span>
            <span className="text-xs text-gray-500">Pro Plan</span>
          </div>
        </div>
      </div>
    </div>
  );
};
