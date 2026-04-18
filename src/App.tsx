/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { motion } from 'motion/react';
import SnakeEngine from './components/SnakeEngine';
import AudioCore from './components/AudioCore';

export default function App() {
  const [sysScore, setSysScore] = useState(0);

  return (
    <div id="app-root" className="h-screen w-full flex flex-col font-sans overflow-hidden">
      
      {/* GLOBAL HEADER */}
      <motion.header 
        id="global-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="h-[80px] px-10 flex border-b border-glass-border backdrop-blur-md justify-between items-center shrink-0"
      >
        <div id="app-logo" className="text-2xl font-extrabold tracking-[2px] text-neon-cyan uppercase" style={{ textShadow: '0 0 10px rgba(0, 243, 255, 0.5)' }}>
          CyberSync
        </div>
        <div id="score-board-container" className="flex gap-8">
           <div id="score-display" className="text-right">
             <div className="text-[10px] uppercase text-text-dim tracking-[1px] mb-1">Current Score</div>
             <div id="score-value" className="font-mono text-2xl font-bold text-neon-lime">
               {sysScore.toString().padStart(4, '0')}
             </div>
           </div>
        </div>
      </motion.header>

      {/* CORE INTERFACE */}
      <main id="main-layout" className="flex-1 flex flex-col lg:flex-row gap-5 p-4 lg:p-8 overflow-hidden mx-auto w-full max-w-7xl">
         
         {/* LEFT COLUMN: AUDIO DECK PANEL */}
         <motion.div 
            id="audio-deck-panel"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-[320px] shrink-0 glass-panel flex flex-col h-full overflow-hidden"
         >
            <div id="audio-deck-header" className="p-4 border-b border-glass-border text-xs font-bold uppercase text-text-dim tracking-[1px]">
               Audio Deck
            </div>
            <div id="audio-deck-content" className="flex-1 overflow-y-auto p-4 flex flex-col">
               <AudioCore />
            </div>
         </motion.div>

         {/* CENTER COLUMN: SNAKE AREA */}
         <motion.div 
           id="game-area-panel"
           initial={{ scale: 0.95, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ duration: 0.6, delay: 0.4 }}
           className="flex-1 flex flex-col items-center justify-center p-4 min-h-0"
         >
           <div id="snake-engine-container" className="w-full max-w-[500px] flex flex-col">
             <SnakeEngine onScore={setSysScore} />
             <div id="game-controls-hint" className="mt-4 text-text-dim text-xs uppercase flex justify-between w-full">
                <span>[ARROW_KEYS] to maneuver</span>
             </div>
           </div>
         </motion.div>

      </main>
    </div>
  );
}
