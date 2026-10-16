import { useEffect } from 'react';
import { TopDashboard } from './components/TopDashboard';
import { NetworkCanvas } from './components/NetworkCanvas';
import { SIEMPanel } from './components/SIEMPanel';
import { PostMortemReport } from './components/PostMortemReport';
import { useSimulation } from './hooks/useSimulation';

// Declare the global DialogueManager since it's loaded via <script>
declare global {
  interface Window {
    DialogueManager: any;
  }
}

export default function App() {
  const {
    topology,
    elapsedMinutes,
    continuityScore,
    infectionRate,
    gameState,
    gamePhase,
    activeDilemma,
    resourcePoints,
    alerts,
    userActions,
    toggleNodeStatus,
    cutEdge,
    guessPatientZero,
    patchNode,
    startGame
  } = useSimulation();

  useEffect(() => {
    let active = true;
    if (gameState === 'intro' && window.DialogueManager && !document.querySelector('.vn-overlay')) {
      const introSequence = [
        { 
          speakerName: 'David (CEO)', 
          side: 'right', 
          text: 'Are you seeing this?! Half the executive laptops just got hit with a ransomware screen. It is spreading fast!',
          avatarUrl: 'https://api.dicebear.com/9.x/micah/svg?seed=DavidCEO&backgroundColor=f87171'
        },
        { 
          speakerName: 'You (Incident Response Lead)', 
          side: 'left', 
          text: 'I see the infection radiating on the node graph. I need to start cutting network edges and isolating servers immediately.',
          avatarUrl: 'https://api.dicebear.com/9.x/micah/svg?seed=IRLead&backgroundColor=60a5fa'
        },
        { 
          speakerName: 'David (CEO)', 
          side: 'right', 
          text: 'Wait! You cannot just shut down the entire company. If our transaction servers go offline, we lose millions per hour.',
          avatarUrl: 'https://api.dicebear.com/9.x/micah/svg?seed=DavidCEO&backgroundColor=f87171'
        },
        { 
          speakerName: 'You (Incident Response Lead)', 
          side: 'left', 
          text: 'If I do not contain it, they will encrypt the core database.',
          avatarUrl: 'https://api.dicebear.com/9.x/micah/svg?seed=IRLead&backgroundColor=60a5fa'
        },
        { 
          speakerName: 'David (CEO)', 
          side: 'right', 
          text: 'Find a balance! Quarantine the infected zones, but keep the Business Continuity Score above 30%. If the company stops, we are all out of a job anyway.',
          avatarUrl: 'https://api.dicebear.com/9.x/micah/svg?seed=DavidCEO&backgroundColor=f87171'
        }
      ];

      new window.DialogueManager(introSequence, () => {
        if (active) {
          startGame();
        }
      });
    }
    return () => { active = false; };
  }, [gameState, startGame]);

  const handleNodeClick = (id: string) => {
    const node = topology.nodes.find(n => n.id === id);
    if (gamePhase === 'eradication' && node?.status === 'infected' && resourcePoints >= 10) {
      patchNode(id);
    } else {
      toggleNodeStatus(id);
    }
  };

  const edgeNodes = topology.nodes.filter(n => n.type === 'edge');

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden font-sans relative">
      <TopDashboard
        continuityScore={continuityScore}
        infectionRate={infectionRate}
        elapsedMinutes={elapsedMinutes}
      />
      
      {/* Post-Mortem Report for both Win and Loss */}
      {(gameState === 'fired' || gameState === 'contained') && (
        <PostMortemReport 
          score={continuityScore} 
          status={gameState} 
          actions={userActions}
          onClose={() => window.location.reload()} 
        />
      )}

      {/* Dilemma Modal */}
      {activeDilemma && (
        <div className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
          <div className="comic-panel p-8 max-w-lg">
            <div className="flex items-center gap-3 mb-4">
               <div className="w-12 h-12 rounded-full border-4 border-black bg-yellow-300 flex items-center justify-center text-black font-bold font-['Bangers'] text-2xl">!</div>
               <h2 className="text-2xl font-['Bangers'] text-black tracking-wide">{activeDilemma.title}</h2>
            </div>
            <p className="text-black mb-8 leading-relaxed font-bold">{activeDilemma.description}</p>
            <div className="space-y-4">
              {activeDilemma.options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={opt.action}
                  className="w-full comic-button text-left p-4 font-['Comic_Neue'] font-bold text-black border-4 hover:bg-blue-100 transition-none"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 flex overflow-hidden">
        {gamePhase === 'detection' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
            <div className="z-10 max-w-2xl w-full comic-panel p-8">
              <h2 className="text-2xl font-['Bangers'] tracking-wide mb-4 uppercase border-b-4 border-black pb-2 text-black">SOC Investigation Terminal</h2>
              <p className="text-lg font-bold mb-8 text-black">Phase 1: Detection. We have anomalous beaconing. Investigate the boundary nodes to identify Patient Zero before the lateral movement escapes the DMZ.</p>
              
              <div className="grid grid-cols-1 gap-4">
                {edgeNodes.map(node => (
                   <button 
                     key={node.id} 
                     onClick={() => guessPatientZero(node.id)}
                     className="comic-button p-4 text-left flex justify-between items-center group font-['Comic_Neue'] bg-white"
                   >
                     <span className="font-bold text-lg">{node.label}</span>
                     <span className="text-sm font-['Bangers'] tracking-widest text-blue-600 group-hover:text-blue-800">[{node.id}] INVESTIGATE</span>
                   </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <NetworkCanvas 
            topology={topology} 
            onNodeClick={handleNodeClick} 
            onEdgeClick={cutEdge} 
          />
        )}
        <SIEMPanel alerts={alerts} gamePhase={gamePhase} resourcePoints={resourcePoints} />
      </main>
      <footer className="h-10 bg-white px-6 flex items-center justify-between text-xs text-black shrink-0 font-['Bangers'] tracking-wider border-t-4 border-black z-30">
        <div className="flex gap-4">
          <span>Session: GRC_PRO_SIM_4401</span>
          <span>User: Senior_CISO_Admin</span>
        </div>
        <div className="flex gap-4">
          <span className="text-blue-600">LATENCY: 12ms</span>
          <span className="text-green-600 uppercase font-bold">System Normal</span>
        </div>
      </footer>
    </div>
  );
}

