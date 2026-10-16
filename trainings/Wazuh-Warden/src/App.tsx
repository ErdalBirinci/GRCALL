/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Terminal, Shield, Activity, AlertTriangle, ShieldCheck, Zap, Server, Play, HelpCircle, GraduationCap, Briefcase, Skull } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GameEngine, Difficulty } from './engine';
import { storyScenes } from './story';
import { ThreatTrendChart } from './components/ThreatTrendChart';

export default function App() {
  const engineRef = useRef<GameEngine | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [threatHistory, setThreatHistory] = useState<number[]>([0]);

  useEffect(() => {
    const handleThreatUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<number>;
      if (customEvent.detail !== undefined) {
        setThreatHistory(prev => [...prev, customEvent.detail]);
      }
    };
    document.addEventListener('threat-update', handleThreatUpdate);
    return () => {
      document.removeEventListener('threat-update', handleThreatUpdate);
    };
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('wazuh_warden_save');
    if (saved) {
      try {
        const state = JSON.parse(saved);
        if (state && state.currentSceneId) {
          setHasSave(true);
        }
      } catch (e) {
        // Ignore
      }
    }
  }, []);

  useEffect(() => {
    if (hasStarted && !engineRef.current) {
      engineRef.current = new GameEngine(storyScenes);
    }
  }, [hasStarted]);

  const handleStartGame = () => {
    localStorage.removeItem('wazuh_warden_save');
    setHasStarted(true);
    setTimeout(() => {
      if (!engineRef.current) {
        engineRef.current = new GameEngine(storyScenes);
      }
      engineRef.current.start(difficulty, true);
    }, 50);
  };

  const handleContinueGame = () => {
    setHasStarted(true);
    setTimeout(() => {
      if (!engineRef.current) {
        engineRef.current = new GameEngine(storyScenes);
      }
      engineRef.current.start(difficulty, false);
    }, 50);
  };

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-[#fffbeb] text-[#1e293b] font-sans flex flex-col items-center justify-center p-4 relative overflow-hidden bg-comic-grid">
        <div className="absolute inset-0 halftone-bg pointer-events-none"></div>
        <div className="crt-overlay pointer-events-none z-50"></div>
        
        {/* Comic Title Banner */}
        <div className="max-w-2xl w-full comic-panel-yellow p-8 md:p-12 relative z-10 flex flex-col items-center text-center transform -rotate-1">
          <div className="absolute -top-6 bg-red-600 text-white font-comic text-lg px-6 py-1 border-3 border-black shadow-[3px_3px_0px_#000] rotate-2">
            ISSUE #1: ZERO TRUST PROTOCOL
          </div>

          <Shield className="w-20 h-20 text-black mb-4 animate-pulse-slow mt-2" />
          
          <h1 className="text-5xl md:text-6xl font-comic tracking-wider text-black mb-2 uppercase drop-shadow-[3px_3px_0px_#fef08a]">
            The Wazuh Warden
          </h1>
          <p className="text-sm font-black tracking-widest bg-blue-500 text-white px-4 py-1 border-2 border-black rounded uppercase mb-8 shadow-[2px_2px_0px_#000]">
            CYBER DEFENSE GRAPHIC NOVEL ADVENTURE
          </p>

          {showHowToPlay ? (
            <div className="w-full text-left mb-8 comic-panel p-6 bg-white transform rotate-1 animate-fade-in">
              <h2 className="text-2xl font-comic text-black border-b-3 border-black pb-2 mb-4 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-blue-600" />
                HOW TO PLAY (CLASSIFIED MANUAL)
              </h2>
              <div className="space-y-3 text-sm font-medium leading-relaxed">
                <p>💥 <strong>Mission:</strong> You are the lead SOC Analyst (The Warden). Protect enterprise nodes against relentless attacker incursions.</p>
                <p>⚡ <strong>Mechanics:</strong> Read real Wazuh alerts in the terminal. Choose your tactical response or type commands in the CLI.</p>
                <div className="bg-yellow-100 p-3 border-2 border-black my-2">
                  <p className="font-black uppercase mb-1">Critical Metrics:</p>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li><strong>Vulnerability Defense:</strong> System life. Reaching 0% means total network collapse.</li>
                    <li><strong>Security Events:</strong> Attacker threat escalation meter.</li>
                    <li><strong>Reg. Compliance:</strong> Audit readiness score.</li>
                  </ul>
                </div>
                <p>⌨️ <strong>Terminal Commands:</strong> Type <code className="bg-black text-white px-1 py-0.5 rounded text-xs font-mono">help</code>, <code className="bg-black text-white px-1 py-0.5 rounded text-xs font-mono">agent_control -l</code>, or <code className="bg-black text-white px-1 py-0.5 rounded text-xs font-mono">patch</code>.</p>
              </div>
              <button 
                onClick={() => setShowHowToPlay(false)}
                className="mt-6 w-full py-3 comic-button bg-gray-200 hover:bg-gray-300"
              >
                ◀ BACK TO COMIC MENU
              </button>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center animate-fade-in">
              {hasSave && (
                <div className="w-full max-w-sm mb-6">
                  <button 
                    onClick={handleContinueGame}
                    className="w-full py-4 comic-button bg-emerald-400 hover:bg-emerald-300 text-black text-lg flex justify-center items-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    RESUME SAVED MISSION
                  </button>
                </div>
              )}

              <h3 className="text-sm font-black uppercase tracking-widest text-black bg-white px-3 py-1 border-2 border-black mb-4 shadow-[2px_2px_0px_#000]">
                CHOOSE DIFFICULTY LEVEL
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8">
                <button 
                  onClick={() => setDifficulty('easy')}
                  className={`p-4 border-3 border-black text-left flex flex-col gap-2 transition-all rounded shadow-[4px_4px_0px_#000] ${difficulty === 'easy' ? 'bg-emerald-300 translate-x-1 translate-y-1 shadow-[2px_2px_0px_#000]' : 'bg-white hover:bg-emerald-50'}`}
                >
                  <div className="flex justify-between items-center w-full font-comic text-xl">
                    <span className="flex items-center gap-1"><GraduationCap className="w-5 h-5"/> TRAINEE</span>
                    {difficulty === 'easy' && <div className="w-3 h-3 rounded-full bg-black"></div>}
                  </div>
                  <span className="text-xs font-bold opacity-80">Forgiving vulnerability defense. Reduced threat damage.</span>
                </button>
                
                <button 
                  onClick={() => setDifficulty('normal')}
                  className={`p-4 border-3 border-black text-left flex flex-col gap-2 transition-all rounded shadow-[4px_4px_0px_#000] ${difficulty === 'normal' ? 'bg-blue-300 translate-x-1 translate-y-1 shadow-[2px_2px_0px_#000]' : 'bg-white hover:bg-blue-50'}`}
                >
                  <div className="flex justify-between items-center w-full font-comic text-xl">
                    <span className="flex items-center gap-1"><Briefcase className="w-5 h-5"/> ANALYST</span>
                    {difficulty === 'normal' && <div className="w-3 h-3 rounded-full bg-black"></div>}
                  </div>
                  <span className="text-xs font-bold opacity-80">Standard SOC incident response scenario. Balanced stats.</span>
                </button>

                <button 
                  onClick={() => setDifficulty('hard')}
                  className={`p-4 border-3 border-black text-left flex flex-col gap-2 transition-all rounded shadow-[4px_4px_0px_#000] ${difficulty === 'hard' ? 'bg-red-400 translate-x-1 translate-y-1 shadow-[2px_2px_0px_#000]' : 'bg-white hover:bg-red-50'}`}
                >
                  <div className="flex justify-between items-center w-full font-comic text-xl">
                    <span className="flex items-center gap-1"><Skull className="w-5 h-5"/> WARDEN</span>
                    {difficulty === 'hard' && <div className="w-3 h-3 rounded-full bg-black"></div>}
                  </div>
                  <span className="text-xs font-bold opacity-80">Lethal adversary. Rapid escalation and severe faults.</span>
                </button>
              </div>

              <div className="flex flex-col gap-4 w-full max-w-sm">
                <button 
                  onClick={handleStartGame}
                  className="w-full py-4 comic-button bg-blue-500 hover:bg-blue-400 text-white text-xl flex justify-center items-center gap-2 shadow-[6px_6px_0px_#000]"
                >
                  <Play className="w-6 h-6 fill-white" />
                  {hasSave ? 'RESTART PROTOCOL' : 'START MISSION!'}
                </button>
                
                <button 
                  onClick={() => setShowHowToPlay(true)}
                  className="w-full py-3 comic-button bg-white hover:bg-gray-100 text-black flex justify-center items-center gap-2"
                >
                  <HelpCircle className="w-5 h-5" />
                  HOW TO PLAY
                </button>
              </div>
            </div>
          )}
          
          <div className="mt-8 text-xs font-black text-black uppercase tracking-widest bg-white/80 px-4 py-1 border-2 border-black">
            Wazuh Security Engine v3.1 • Graphic Novel Edition
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="game-container" className="min-h-screen bg-[#fffbeb] text-[#1e293b] font-sans p-4 md:p-6 flex flex-col gap-4 overflow-hidden relative bg-comic-grid">
      <div className="absolute inset-0 halftone-bg pointer-events-none"></div>
      <div className="crt-overlay"></div>
      
      {/* Comic Header Banner */}
      <header className="comic-panel-blue px-6 py-3 flex items-center justify-between shrink-0 relative z-10">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-black animate-pulse-slow" />
          <h1 className="text-2xl md:text-3xl font-comic tracking-wider text-black flex flex-col md:flex-row md:items-baseline md:gap-3">
            <span>THE WAZUH WARDEN</span>
            <span className="hidden md:inline text-white font-black">//</span>
            <span className="text-xs font-black bg-black text-white px-2 py-0.5 rounded uppercase tracking-widest">Zero Trust Protocol</span>
          </h1>
        </div>
        <div className="flex gap-4 md:gap-8 terminal-font text-xs">
          <div className="flex flex-col font-black bg-white px-3 py-1 border-2 border-black rounded shadow-[2px_2px_0px_#000]">
            <span className="opacity-70 uppercase hidden md:block text-[10px]">Manager Status</span>
            <span className="flex items-center gap-2 text-sm text-emerald-700 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-black animate-pulse"></span>
              ONLINE
            </span>
          </div>
        </div>
      </header>

      {/* Main Comic Panels Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-7xl mx-auto w-full min-h-0 relative z-10">
        
        {/* Left Panel: Status & Alerts */}
        <div className="lg:col-span-3 flex flex-col gap-4 overflow-y-auto pr-1">
          <div className="comic-panel p-5 flex flex-col gap-5">
            <h2 className="text-sm font-comic tracking-wider color-accent border-b-3 border-black pb-2 flex items-center gap-2 text-black bg-yellow-200 p-2 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
              <Activity className="w-5 h-5 text-black" />
              STATUS PANEL
            </h2>
            
            <div id="status-container" className="flex flex-col gap-5 font-bold">
              {/* Vulnerabilities */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs uppercase font-black">
                  <span className="flex items-center gap-1.5"><Server className="w-4 h-4"/> Vuln. Defense</span>
                  <span className="color-accent terminal-font text-base bg-blue-100 px-2 border border-black" id="integrity-text">100%</span>
                </div>
                <div className="h-5 w-full bg-white border-3 border-black overflow-hidden rounded shadow-[2px_2px_0px_#000]">
                  <div className="h-full bg-blue-500 progress-stripes transition-all duration-500 border-r-2 border-black" id="integrity-bar" style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* Security Events */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs uppercase color-alert font-black">
                  <span className="flex items-center gap-1.5"><AlertTriangle className="w-4 h-4 text-red-600"/> Security Events</span>
                  <span className="terminal-font text-base bg-red-100 px-2 border border-black text-red-600" id="threat-text">LOW</span>
                </div>
                <div className="h-5 w-full bg-white border-3 border-black overflow-hidden flex rounded shadow-[2px_2px_0px_#000]">
                  <div className="h-full bg-red-500 progress-stripes transition-all duration-500 border-r-2 border-black" id="threat-bar" style={{ width: '0%' }}></div>
                </div>
              </div>

              {/* Regulatory Compliance */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs uppercase font-black">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4"/> Reg. Compliance</span>
                  <span className="color-accent terminal-font text-base bg-blue-100 px-2 border border-black" id="compliance-text">100%</span>
                </div>
                <div className="h-5 w-full bg-white border-3 border-black overflow-hidden rounded shadow-[2px_2px_0px_#000]">
                  <div className="h-full bg-blue-600 progress-stripes transition-all duration-500 border-r-2 border-black" id="compliance-bar" style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* File Integrity */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs uppercase font-black">
                  <span className="flex items-center gap-1.5"><Shield className="w-4 h-4"/> File Integrity</span>
                  <span className="color-accent terminal-font text-base bg-blue-100 px-2 border border-black" id="rbac-text">100%</span>
                </div>
                <div className="h-5 w-full bg-white border-3 border-black overflow-hidden rounded shadow-[2px_2px_0px_#000]">
                  <div className="h-full bg-indigo-600 progress-stripes transition-all duration-500 border-r-2 border-black" id="rbac-bar" style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* D3 Threat Trend Chart */}
              <div className="mt-2">
                <ThreatTrendChart data={threatHistory} />
              </div>
            </div>
          </div>

          <div className="comic-panel p-4 flex flex-col gap-2 min-h-32">
            <h2 className="text-sm font-comic tracking-wider border-b-3 border-black pb-2 flex items-center gap-2 mb-2 color-alert bg-red-100 p-2 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
              <Zap className="w-5 h-5 text-red-600" />
              ACTIVE ALERTS
            </h2>
            <div id="alerts-container" className="flex flex-col gap-2 terminal-font text-xs overflow-y-auto max-h-48">
              <div className="p-2 border-2 border-black bg-white font-bold rounded shadow-[2px_2px_0px_#000]">
                <span className="opacity-50">[00:00:00]</span> No active alerts.
              </div>
            </div>
          </div>

          <div className="comic-panel p-4 flex flex-col gap-2">
            <h2 className="text-sm font-comic tracking-wider border-b-3 border-black pb-2 flex items-center gap-2 bg-blue-100 p-2 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              ACHIEVEMENTS & TOOLS
            </h2>
            <div id="achievements-container" className="flex flex-wrap gap-2 text-[10px] terminal-font font-black mt-2">
              <span className="opacity-50 italic" id="achievements-empty">None unlocked...</span>
            </div>
            <div id="tools-container" className="flex flex-wrap gap-2 text-[10px] terminal-font font-black mt-2">
              <span className="opacity-50 italic" id="tools-empty">No tools available...</span>
            </div>
          </div>
        </div>

        {/* Center Panel: Comic Story / Terminal Log */}
        <div className="lg:col-span-6 comic-panel overflow-hidden flex flex-col relative min-h-[450px]">
          <div className="bg-yellow-300 px-4 py-2 border-b-3 border-black flex justify-between items-center relative z-10 font-bold">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-black" />
              <span className="text-xs font-comic tracking-wider uppercase text-black">OSSEC LOG & TERMINAL INTERACTION</span>
            </div>
            <div className="flex gap-2">
              <div className="w-3.5 h-3.5 bg-red-600 rounded-full border-2 border-black"></div>
              <div className="w-3.5 h-3.5 bg-yellow-400 rounded-full border-2 border-black"></div>
              <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-black"></div>
            </div>
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto terminal-font text-sm leading-relaxed color-fg font-medium relative z-10 bg-white" id="terminal-scroll">
            <div id="story-text" className="space-y-4 mb-4">
              {/* Engine populates story here */}
            </div>
          </div>

          {/* CLI Input Area */}
          <div className="relative bg-gray-100 p-3 text-black terminal-font text-sm flex items-center z-10 border-t-3 border-black font-black">
            <div id="cli-suggestions" className="absolute bottom-full left-0 right-0 bg-white border-3 border-black shadow-[4px_-4px_0px_#000] max-h-40 overflow-y-auto hidden z-20 font-mono text-xs"></div>
            <span className="mr-2 text-blue-600">root@wazuh:~#</span>
            <input 
              type="text" 
              id="cli-input" 
              className="bg-transparent flex-1 outline-none text-black font-bold border-none caret-black" 
              autoComplete="off" 
              spellCheck="false" 
              placeholder="type command (e.g. help, search rule 5716, patch)..."
            />
          </div>
        </div>

        {/* Right Panel: Action Panel */}
        <div className="lg:col-span-3 flex flex-col gap-4 overflow-y-auto pr-1">
          <div className="comic-panel-yellow p-5 flex flex-col gap-4 flex-1">
            <h2 className="text-sm font-comic tracking-wider border-b-3 border-black pb-2 flex items-center gap-2 bg-black text-yellow-300 p-2 rounded border-2 border-black shadow-[2px_2px_0px_#000]">
              <Zap className="w-5 h-5 text-yellow-300" />
              TACTICAL ACTIONS
            </h2>
            
            <div id="choices-container" className="flex flex-col gap-3 flex-1">
              {/* Engine populates choices here */}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
