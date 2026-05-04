import React, { useState } from 'react';
import { Package, Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('admin@multikart.com');
  const [password, setPassword] = useState('password');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center p-6 font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-[#FF6321] blur-[150px] rounded-full" />
        <div className="absolute bottom-[10%] right-[5%] w-[40%] h-[40%] bg-[#FF6321] blur-[150px] rounded-full opacity-50" />
      </div>

      <div className="flex flex-col lg:flex-row items-stretch max-w-4xl w-full relative z-10 shadow-2xl">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 bg-white border border-white/10"
        >
          <div className="p-10 lg:p-12 space-y-8">
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="w-16 h-16 bg-[#FF6321] rounded flex items-center justify-center shadow-lg shadow-[#FF6321]/20">
                <Package className="text-white" size={32} />
              </div>
              <div className="text-center lg:text-left">
                <h1 className="text-2xl font-bold uppercase tracking-tighter italic serif text-[#141414]">Multikart Admin</h1>
                <p className="text-xs text-gray-500 font-mono mt-1">Global Dashboard Entrance</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest ml-1">Account Identifier</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-medium"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest ml-1">Security Key</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent focus:bg-white focus:border-[#FF6321] outline-none transition-all font-medium"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 accent-[#FF6321]" />
                  <span className="text-xs text-gray-500 group-hover:text-[#141414] transition-colors">Remember identity</span>
                </label>
                <button type="button" className="text-xs font-bold text-[#FF6321] hover:underline uppercase italic serif">Lost access?</button>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[#141414] text-white text-sm font-bold uppercase tracking-widest group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Authenticate
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-[#FF6321] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </form>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-72 bg-[#1a1a1a] border-l border-white/5 p-8 flex flex-col justify-center gap-8 text-white"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#FF6321]/10 flex items-center justify-center border border-[#FF6321]/20">
                <Lock size={14} className="text-[#FF6321]" />
              </div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Technical Access</h2>
            </div>

            <p className="text-xs text-white/60 font-mono leading-relaxed group">
              Use the following credentials to access the <span className="text-[#FF6321]">Multikart Distribution Network</span> simulation.
            </p>

            <div className="space-y-4">
              <button 
                type="button"
                onClick={() => { setEmail('admin@multikart.com'); setPassword('password'); }}
                className="w-full text-left p-4 bg-white/5 border border-white/10 hover:border-[#FF6321]/40 hover:bg-[#FF6321]/5 transition-all group group cursor-pointer"
              >
                <p className="text-[9px] font-bold text-[#FF6321] uppercase tracking-widest mb-2 font-mono">Admin ID</p>
                <p className="text-xs font-bold text-white/90 truncate">admin@multikart.com</p>
                <p className="text-[9px] text-white/30 uppercase mt-2 group-hover:text-white/60 transition-colors">Click to fill</p>
              </button>

              <button 
                type="button"
                onClick={() => { setEmail('admin@multikart.com'); setPassword('password'); }}
                className="w-full text-left p-4 bg-white/5 border border-white/10 hover:border-[#FF6321]/40 hover:bg-[#FF6321]/5 transition-all group group cursor-pointer"
              >
                <p className="text-[9px] font-bold text-[#FF6321] uppercase tracking-widest mb-2 font-mono">Security Key</p>
                <p className="text-xs font-bold text-white/90">••••••••</p>
                <p className="text-[10px] text-white/30 font-mono mt-2 group-hover:text-white/60 transition-colors italic">password</p>
              </button>
            </div>
          </div>

          <div className="space-y-2 opacity-50">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-white/60">System Ready</span>
            </div>
            <p className="text-[9px] font-mono text-white/40">VAULT v4.1.14 LOCKED</p>
          </div>
        </motion.div>
      </div>

      <p className="fixed bottom-8 text-[10px] text-gray-500 font-mono tracking-widest uppercase">
        © 2026 MULTIKART GLOBAL LOGISTICS • SECURE ENVIRONMENT
      </p>
    </div>
  );
}
