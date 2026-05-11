'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/Sidebar';
import { Send, Mic, Paperclip, MoreVertical, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response for UI demonstration
    setTimeout(() => {
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I've analyzed your request, Sir. Running diagnostic simulations now...`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      
      <main className="flex-1 flex flex-col glass m-4 rounded-3xl overflow-hidden border border-cyan-900/30">
        {/* Chat Header */}
        <header className="px-6 py-4 border-b border-cyan-900/30 flex justify-between items-center bg-cyan-950/20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center">
              <div className="w-4 h-4 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_#00f3ff]" />
            </div>
            <div>
              <h3 className="font-bold text-cyan-400 uppercase tracking-tighter">Neural Network Interface</h3>
              <p className="text-xs text-gray-500">Latency: 14ms | Status: Synchronized</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-cyan-500/10 rounded-full transition-all text-gray-400 hover:text-red-400">
              <Trash2 size={20} />
            </button>
            <button className="p-2 hover:bg-cyan-500/10 rounded-full transition-all text-gray-400">
              <MoreVertical size={20} />
            </button>
          </div>
        </header>

        {/* Messages area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <div className="w-20 h-20 rounded-full border-2 border-cyan-500/30 border-t-cyan-500 animate-spin mb-6" />
              <h2 className="text-2xl font-bold mb-2">Awaiting Instructions</h2>
              <p className="max-w-md">The neural core is ready. Command input detected on primary channel.</p>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex",
                  msg.role === 'user' ? "justify-end" : "justify-start"
                )}
              >
                <div className={cn(
                  "max-w-[80%] p-4 rounded-2xl",
                  msg.role === 'user' 
                    ? "bg-cyan-600/20 border border-cyan-500/40 text-cyan-50 rounded-tr-none" 
                    : "bg-gray-900/60 border border-gray-800 text-gray-200 rounded-tl-none"
                )}>
                  <ReactMarkdown className="prose prose-invert prose-cyan max-w-none">
                    {msg.content}
                  </ReactMarkdown>
                  <p className="text-[10px] mt-2 opacity-30 uppercase tracking-widest">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-gray-900/60 border border-gray-800 p-4 rounded-2xl rounded-tl-none flex gap-1">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <footer className="p-6 bg-cyan-950/10 backdrop-blur-xl border-t border-cyan-900/30">
          <div className="flex items-center gap-3 glass p-2 px-4 rounded-2xl border border-cyan-500/20 shadow-[0_0_15px_rgba(0,243,255,0.05)]">
            <button className="text-gray-500 hover:text-cyan-400 transition-colors">
              <Paperclip size={20} />
            </button>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="System command input..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-gray-600 py-3"
            />
            <button className="text-gray-500 hover:text-cyan-400 transition-colors">
              <Mic size={20} />
            </button>
            <button 
              onClick={handleSend}
              className="w-10 h-10 rounded-xl bg-cyan-500 hover:bg-cyan-400 flex items-center justify-center transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:scale-105 active:scale-95"
            >
              <Send size={18} className="text-black" />
            </button>
          </div>
          <p className="text-[10px] text-center mt-3 text-gray-600 uppercase tracking-widest font-medium">
            Authorization Level: Alpha-One | Neural Sync: 98.4%
          </p>
        </footer>
      </main>
    </div>
  );
}
