import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Shield, Cpu, Zap, Radio } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen bg-terminal-bg flex flex-col relative overflow-hidden">
      {/* Glitch Overlay Elements */}
      <div className="absolute inset-0 scanlines pointer-events-none opacity-20" />
      <div className="absolute inset-0 noise pointer-events-none" />
      <div className="absolute inset-0 crt-flicker pointer-events-none" />

      {/* Static Visual Faults */}
      <div className="absolute top-[10%] left-0 w-full h-[1px] bg-glitch-magenta/30 shadow-[0_0_10px_#ff00ff] opacity-40 animate-pulse" />
      <div className="absolute bottom-[20%] left-0 w-full h-[1px] bg-glitch-cyan/30 shadow-[0_0_10px_#00ffff] opacity-40 animate-flicker" />

      {/* Machine Header */}
      <header className="px-8 py-6 flex justify-between items-center z-20 border-b-2 border-glitch-cyan/20 bg-terminal-bg/80 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="p-2 border-2 border-glitch-magenta bg-glitch-magenta/5">
            <Zap className="text-glitch-magenta" size={20} fill="currentColor" />
          </div>
          <h1 data-text="NEURAL_GRID_v8.4" className="text-4xl font-pixel tracking-tighter text-glitch-cyan glitch-text">
            NEURAL_GRID_v8.4
          </h1>
        </div>
        
        <div className="hidden lg:flex items-center gap-12 font-pixel text-sm tracking-widest text-glitch-magenta/50">
          <div className="flex items-center gap-2">
            <Shield size={14} className="animate-pulse" />
            <span className="glitch-text" data-text="SYS_SEC_STABLE">SYS_SEC_STABLE</span>
          </div>
          <div className="flex items-center gap-2 text-glitch-cyan">
            <Radio size={14} />
            <span className="glitch-text" data-text="D_LINK_ESTABLISHED">D_LINK_ESTABLISHED</span>
          </div>
        </div>
      </header>

      {/* Computational Workspace */}
      <div className="flex-1 flex flex-col xl:flex-row items-center justify-center gap-16 p-8 z-10 w-full max-w-screen-2xl mx-auto overflow-auto">
        
        {/* Memory Dump / Status Log */}
        <aside className="hidden xl:flex flex-col gap-6 w-72 order-first font-mono">
            <div className="space-y-4 border-l-2 border-glitch-cyan/30 pl-4 py-2">
               <h2 className="text-[10px] font-bold text-glitch-cyan/40 uppercase tracking-[0.4em]">_LOG_DUMP_STREAM</h2>
               <div className="space-y-1 text-[9px] text-glitch-cyan/30 flex flex-col">
                  <span className="animate-[pulse_2s_infinite]"> [11:42:01] :: INITIALIZING_CORE...</span>
                  <span className="animate-[pulse_3s_infinite]"> [11:42:02] :: NEURAL_GRID_ATTACH_OK</span>
                  <span className="animate-[pulse_2.5s_infinite]"> [11:42:03] :: BIT_FLOW_STABLE_98%</span>
                  <span className="animate-[pulse_4s_infinite]"> [11:42:04] :: LOAD_DUMP_0xFF24A</span>
               </div>
            </div>
            
            <div className="p-4 border-2 border-glitch-cyan/10 bg-glitch-cyan/5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-glitch-cyan/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                <div className="flex justify-between items-end mb-4 relative z-10">
                  <span className="text-[9px] text-glitch-magenta uppercase tracking-tighter">PROCESS_LOAD</span>
                  <span className="text-xs text-glitch-magenta">0.42ms</span>
                </div>
                <div className="flex gap-1 h-16 items-end relative z-10">
                  {[20, 60, 35, 80, 55, 20, 75, 45, 90, 30].map((h, i) => (
                    <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        className="flex-1 bg-glitch-magenta border-t border-white/20" 
                    />
                  ))}
                </div>
            </div>

            <div className="pt-4 flex flex-col gap-2 font-pixel text-glitch-cyan/40">
                <div className="flex gap-2 items-center">
                    <Cpu size={12} />
                    <span>INST_ID: AIS_K_9000</span>
                </div>
                <div className="flex gap-2 items-center">
                    <Terminal size={12} />
                    <span>SESSION: x092_VOID</span>
                </div>
            </div>
        </aside>

        {/* Central Core: Game Input */}
        <section className="flex-1 flex items-center justify-center relative">
            {/* Visual Distortion Box */}
            <div className="absolute -inset-4 border border-glitch-cyan/10 pointer-events-none" />
            <SnakeGame />
        </section>

        {/* Receiver Side: Signal Processing */}
        <section className="order-last bg-glitch-magenta/5 border-2 border-glitch-magenta/10 p-2">
           <MusicPlayer />
        </section>
      </div>

      {/* Terminal Footer */}
      <footer className="p-3 flex justify-between items-center px-10 border-t-2 border-glitch-cyan/10 text-[10px] font-mono text-glitch-cyan/30 tracking-widest uppercase bg-terminal-bg/50">
        <div className="flex gap-4">
            <span>MOD_STAT: CRYPTIC</span>
            <span>MEM: 0xFF/0x00</span>
        </div>
        <div className="animate-pulse">
            :: SYSTEM_RUNNING_IN_VOID_MODE ::
        </div>
      </footer>
    </main>
  );
}
