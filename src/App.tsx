/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Cpu, Terminal, Database, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00f2ff] font-mono selection:bg-[#ff00ff] selection:text-white overflow-hidden relative crt-screen">
      {/* Scanline Animation */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        <div className="w-full h-1 bg-white/5 animate-scanline shadow-[0_0_15px_rgba(255,255,255,0.1)]" />
      </div>

      {/* Global Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <main className="relative z-10 container mx-auto px-4 min-h-screen flex flex-col gap-8 py-8">
        
        {/* Header Section: Cryptic Hardware feel */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-[#00f2ff]/20 pb-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Terminal className="w-6 h-6 text-[#ff00ff] glitch-text" />
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase font-pixel">
                CORE_<span className="text-[#ff00ff]">TERMINAL</span>
              </h1>
            </div>
            <div className="flex items-center gap-4 text-[10px] tracking-[0.2em] opacity-60">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU_LOAD: 14%</span>
              <span className="flex items-center gap-1"><Database className="w-3 h-3" /> MEMORY_FREE: 8.4GB</span>
              <span className="text-[#ff00ff]">READY_STATE: ONLINE</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 text-right">
            <span className="text-[10px] text-[#ff00ff] font-bold uppercase tracking-widest">ACCESS_GRANTED</span>
            <span className="text-xs font-pixel text-white/40">USER_ID: AI_SNAKE_001</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Console: Brutalist Data */}
          <aside className="lg:col-span-3 flex flex-col gap-6">
            <div className="p-4 border border-[#00f2ff]/30 bg-[#00f2ff]/5 relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-[#00f2ff] opacity-50 animate-tear" />
              <h3 className="text-xs font-pixel mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4" /> NET_TRAFFIC
              </h3>
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex justify-between items-end gap-2">
                    <div className="flex-1 h-3 flex gap-0.5">
                      {[...Array(12)].map((_, j) => (
                        <motion.div 
                          key={j}
                          animate={{ height: ['20%', '100%', '40%'] }}
                          transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                          className="flex-1 bg-[#00f2ff]/30"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] opacity-40">0{i+1}:PKT</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border border-[#ff00ff]/30 bg-[#ff00ff]/5">
              <h3 className="text-xs font-pixel text-[#ff00ff] mb-2 uppercase">System_Log</h3>
              <div className="text-[9px] font-mono space-y-1 opacity-70 leading-tight">
                <p>&gt; BOOTING SYNAPSE_v1.0.4</p>
                <p>&gt; INITIALIZING SNAKE_CORE...</p>
                <p className="text-[#ff00ff] italic">&gt; AUDITORY_SUBSYS: ACTIVE</p>
                <p>&gt; WAITING FOR USER INPUT...</p>
              </div>
            </div>
          </aside>

          {/* Center: The Game */}
          <section className="lg:col-span-6 flex flex-col items-center">
            <div className="relative p-1 bg-gradient-to-br from-[#00f2ff] via-[#ff00ff] to-[#00f2ff] rounded-lg shadow-[0_0_50px_rgba(0,242,255,0.2)]">
              <div className="bg-black rounded-md overflow-hidden">
                <SnakeGame />
              </div>
            </div>
          </section>

          {/* Right: Music Player */}
          <section className="lg:col-span-3 flex flex-col gap-6">
            <div className="p-4 border border-[#00f2ff]/30 bg-zinc-950/50 backdrop-blur-md">
              <h3 className="text-xs font-pixel mb-6 flex items-center gap-2 text-white">
                <div className="w-1.5 h-1.5 bg-[#ff00ff] animate-ping rounded-full" />
                DOPAMINE_STREAM
              </h3>
              <MusicPlayer />
            </div>
            
            <div className="mt-auto p-4 border-l-2 border-[#ff00ff] bg-white/5">
              <p className="text-[11px] italic opacity-60 leading-relaxed">
                "THE MACHINE DOES NOT SLEEP. THE SNAKE MUST GROW. HARMONY IS FOUND IN RIGID GEOMETRY AND DIGITAL WAVES."
              </p>
            </div>
          </section>
        </div>

        {/* Footer: Diagnostic */}
        <footer className="mt-auto border-t border-[#00f2ff]/20 pt-6 flex flex-wrap justify-between items-end gap-4 text-[9px] opacity-40 font-mono">
          <div className="flex gap-8">
            <span>UPTIME: 99.98%</span>
            <span>ENCRYPTION: AES-256-GCM</span>
            <span>GEOLOCATION: CLASSIFIED</span>
          </div>
          <div className="text-right">
            <span>© 2142 NEURAL_SYNC_DYNAMICS</span>
          </div>
        </footer>
      </main>

      {/* Extreme Decorative Overlays */}
      <div className="fixed top-0 left-0 w-8 h-screen bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />
      <div className="fixed top-0 right-0 w-8 h-screen bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
    </div>
  );
}

