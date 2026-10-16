import React, { useState, useEffect } from 'react';
import { Shield, Coins, Map, Info, Play, CheckCircle, RotateCcw, AlertCircle } from 'lucide-react';
import { CRA_DB, Product, ProductCategory } from './data/craDb';

export type ToastType = 'success' | 'info' | 'warning' | 'error';
export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

export const showToast = (message: string, type: ToastType = 'success') => {
  const event = new CustomEvent('show-toast', { detail: { message, type } });
  window.dispatchEvent(event);
};

export const triggerStarburst = () => {
  const colors = ['#FDE047', '#3B82F6', '#EAB308', '#60A5FA']; // Yellows and Blues (EU theme)
  const particleCount = 40;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    // SVG star
    particle.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="${colors[Math.floor(Math.random() * colors.length)]}"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
    particle.style.position = 'fixed';
    particle.style.left = '50%';
    particle.style.top = '50%';
    particle.style.transform = 'translate(-50%, -50%)';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 5 + Math.random() * 15;
    const size = 0.5 + Math.random() * 1.5;
    
    let x = 0;
    let y = 0;
    let opacity = 1;
    
    document.body.appendChild(particle);
    
    const animate = () => {
      x += Math.cos(angle) * velocity;
      y += Math.sin(angle) * velocity;
      y += 2; // gravity
      opacity -= 0.02;
      
      particle.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${size}) rotate(${x}deg)`;
      particle.style.opacity = opacity.toString();
      
      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        particle.remove();
      }
    };
    
    requestAnimationFrame(animate);
  }
};

interface GameState {
  currentPhase: number;
  safetyScore: number;
  budget: number;
}

const PHASES = [
  "Welcome",
  "Triage",
  "Design",
  "Lifecycle",
  "Incident",
  "Compliance"
];

const STORAGE_KEY = 'nova_save_state';

function Phase1Triage({ gameState, updateGameState }: { gameState: GameState, updateGameState: (updates: Partial<GameState>) => void }) {
  const [conveyorProducts, setConveyorProducts] = useState<Product[]>([]);
  const [categorized, setCategorized] = useState<Record<string, ProductCategory>>({});
  const [wrongAnimation, setWrongAnimation] = useState<string | null>(null);

  useEffect(() => {
    // Pick 10 products for the conveyor belt
    setConveyorProducts(CRA_DB.products.slice(0, 10));
  }, []);

  const handleDragStart = (e: React.DragEvent, productId: string) => {
    e.dataTransfer.setData('productId', productId);
  };

  const handleDrop = (e: React.DragEvent, zoneCategory: ProductCategory) => {
    e.preventDefault();
    const productId = e.dataTransfer.getData('productId');
    const product = conveyorProducts.find(p => p.id === productId);
    if (!product) return;

    if (product.category === zoneCategory) {
      setCategorized(prev => ({ ...prev, [productId]: zoneCategory }));
      updateGameState({ safetyScore: gameState.safetyScore + 10 });
      showToast("Perfect Triage! Correct class identified.", "success");
    } else {
      setWrongAnimation(productId);
      updateGameState({ safetyScore: Math.max(0, gameState.safetyScore - 5) });
      setTimeout(() => setWrongAnimation(null), 400);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const remainingProducts = conveyorProducts.filter(p => !categorized[p.id]);
  const isComplete = conveyorProducts.length > 0 && remainingProducts.length === 0;

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 comic-panel p-4 bg-white">
        <div>
          <h2 className="comic-heading text-3xl">Phase 1: Triage & Categorization</h2>
          <p className="text-lg">Drag and drop each Product with Digital Elements (PDE) into its correct CRA classification zone.</p>
        </div>
      </div>

      {/* Categories / Drop Zones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {(["Default", "Important Class I", "Important Class II", "Critical"] as ProductCategory[]).map(category => (
          <div
            key={category}
            onDrop={(e) => handleDrop(e, category)}
            onDragOver={handleDragOver}
            className="comic-panel p-6 flex flex-col items-center justify-start text-center min-h-[200px]"
          >
            <h3 className="comic-heading text-xl mb-2">{category}</h3>
            <span className="text-sm mb-4 px-2">{CRA_DB.categories[category].description.substring(0, 80)}...</span>
            <div className="flex flex-wrap gap-2 justify-center mt-auto w-full">
              {conveyorProducts.filter(p => categorized[p.id] === category).map(p => (
                <div key={p.id} className="text-[10px] bg-[#fbbf24] px-2 py-1 border-2 border-black animate-pop-in w-full">
                  {p.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Conveyor Belt */}
      <div className="flex-1 comic-panel p-6 flex flex-col min-h-[240px]">
        <div className="flex justify-between items-center mb-4 border-b-4 border-black pb-2">
          <h3 className="comic-heading text-xl uppercase tracking-wider">Product Conveyor Belt</h3>
          <span className="text-xl font-bold bg-[#fbbf24] px-2 border-2 border-black">{remainingProducts.length} Remaining</span>
        </div>
        
        {isComplete ? (
          <div className="flex-1 flex flex-col items-center justify-center animate-pop-in">
            <CheckCircle className="text-black w-16 h-16 mb-4" />
            <h3 className="comic-heading text-4xl mb-2">Triage Complete!</h3>
            <p className="text-lg mb-6">All products have been correctly classified.</p>
            <button 
              onClick={() => updateGameState({ currentPhase: 2 })}
              className="comic-button bg-[#4ade80] px-8 py-3 text-2xl"
            >
              Proceed to Phase 2: Design
            </button>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-4 items-center flex-1">
            {remainingProducts.map(product => (
              <div
                key={product.id}
                draggable
                onDragStart={(e) => handleDragStart(e, product.id)}
                className={`comic-panel p-4 cursor-grab active:cursor-grabbing min-w-[200px] max-w-[200px] flex-shrink-0 ${wrongAnimation === product.id ? 'animate-bounce-error bg-red-400' : ''}`}
              >
                <div className="comic-heading text-lg mb-1 truncate" title={product.name}>{product.name}</div>
                <div className="text-sm leading-tight line-clamp-2" title={product.description}>{product.description}</div>
                <div className="mt-3 text-xs uppercase bg-[#fbbf24] border-2 border-black px-2 py-0.5 inline-block">
                  Risk: {product.riskLevel}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Phase2Design({ gameState, updateGameState, advancePhase }: { gameState: GameState, updateGameState: (updates: Partial<GameState>) => void, advancePhase: () => void }) {
  const vulnerabilities = [
    { id: 'v1', desc: 'Default Admin Password', fixReq: 'REQ-2' },
    { id: 'v2', desc: 'Unencrypted Local Storage', fixReq: 'REQ-5' },
    { id: 'v3', desc: 'Excessive Telemetry Data', fixReq: 'REQ-4' },
    { id: 'v4', desc: 'Unsigned Firmware Updates', fixReq: 'REQ-6' },
    { id: 'v5', desc: 'No API Request Limits', fixReq: 'REQ-3' },
  ];

  const [fixes, setFixes] = useState<Record<string, string>>({});
  const [isCompiled, setIsCompiled] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSelectFix = (vId: string, reqId: string) => {
    setFixes(prev => ({ ...prev, [vId]: reqId }));
    setErrorMsg(null);
  };

  const handleCompile = () => {
    const allAssigned = vulnerabilities.every(v => fixes[v.id]);
    if (!allAssigned) {
      setErrorMsg("Please select a requirement for all vulnerabilities.");
      return;
    }

    let allCorrect = true;
    for (const v of vulnerabilities) {
      if (fixes[v.id] !== v.fixReq) {
        allCorrect = false;
        break;
      }
    }

    if (allCorrect) {
      setIsCompiled(true);
      setErrorMsg(null);
      updateGameState({ safetyScore: gameState.safetyScore + 25 });
      showToast("Blueprint verified! All vulnerabilities mitigated.", "success");
    } else {
      setErrorMsg("Some requirements are incorrectly mapped. Review the Annex I requirements and try again.");
      updateGameState({ safetyScore: Math.max(0, gameState.safetyScore - 5) });
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 comic-panel p-4 bg-white">
        <div>
          <h2 className="comic-heading text-3xl">Phase 2: Product Blueprint</h2>
          <p className="text-lg">Project: Smart Home Hub. Map each vulnerable component to the correct Annex I requirement to secure the design.</p>
        </div>
        {isCompiled && (
          <div className="bg-[#4ade80] text-black px-4 py-2 border-2 border-black font-bold flex items-center gap-2 animate-pop-in">
            <CheckCircle size={20} /> Blueprint Verified
          </div>
        )}
      </div>

      <div className={`flex-1 comic-panel flex flex-col transition-colors ${isCompiled ? 'bg-[#bbf7d0]' : 'bg-white'}`}>
        <div className="p-6 overflow-x-auto flex-1">
          <table className="w-full min-w-[600px] text-left border-collapse border-2 border-black">
            <thead>
              <tr className="border-b-4 border-black text-black uppercase tracking-wider bg-[#fbbf24]">
                <th className="p-3 font-bold w-1/2 comic-heading text-xl">Vulnerable Component</th>
                <th className="p-3 font-bold w-1/2 comic-heading text-xl">Applied Requirement (Annex I)</th>
              </tr>
            </thead>
            <tbody>
              {vulnerabilities.map(v => (
                <tr key={v.id} className="border-b-2 border-black last:border-0">
                  <td className="p-4 font-bold text-lg">{v.desc}</td>
                  <td className="p-4">
                    <select
                      disabled={isCompiled}
                      value={fixes[v.id] || ''}
                      onChange={(e) => handleSelectFix(v.id, e.target.value)}
                      className={`w-full p-2.5 border-4 border-black font-bold outline-none cursor-pointer text-sm uppercase ${
                        isCompiled 
                          ? 'bg-[#86efac] text-black' 
                          : 'bg-white text-black focus:bg-[#fef08a]'
                      }`}
                    >
                      <option value="" disabled>Select a requirement to fix...</option>
                      {CRA_DB.essentialRequirements.map(req => (
                        <option key={req.id} value={req.id}>{req.title}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {errorMsg && (
            <div className="mt-4 p-4 bg-red-400 border-4 border-black text-black font-bold animate-pop-in">
              {errorMsg}
            </div>
          )}
        </div>

        <div className="bg-[#f8fafc] border-t-4 border-black p-6 flex justify-end gap-4 mt-auto">
          {isCompiled ? (
            <button 
              onClick={advancePhase}
              className="comic-button bg-[#4ade80] px-8 py-3 text-2xl animate-pop-in"
            >
              Proceed to Phase 3: Lifecycle
            </button>
          ) : (
            <button 
              onClick={handleCompile}
              className="comic-button bg-[#38bdf8] px-8 py-3 text-2xl"
            >
              Compile Blueprint
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

type Category = 'patching' | 'bugBounty' | 'testing';
type Allocations = Record<number, Record<Category, number>>;

function Phase3Lifecycle({ gameState, updateGameState, advancePhase }: { gameState: GameState, updateGameState: (updates: Partial<GameState>) => void, advancePhase: () => void }) {
  const [allocations, setAllocations] = useState<Allocations>({
    1: { patching: 0, bugBounty: 0, testing: 0 },
    2: { patching: 0, bugBounty: 0, testing: 0 },
    3: { patching: 0, bugBounty: 0, testing: 0 },
    4: { patching: 0, bugBounty: 0, testing: 0 },
    5: { patching: 0, bugBounty: 0, testing: 0 },
  });

  const [simYear, setSimYear] = useState(0);
  const [eventResult, setEventResult] = useState<{ message: string, success: boolean, penalty: number } | null>(null);

  const categories: { id: Category, label: string }[] = [
    { id: 'patching', label: 'Patch Automation' },
    { id: 'bugBounty', label: 'Bug Bounty/CVD' },
    { id: 'testing', label: 'Security Testing' }
  ];

  const handleAllocate = (year: number, category: Category, delta: number) => {
    if (simYear > 0) return; // Cannot allocate during simulation

    const current = allocations[year][category];
    const next = current + delta;
    if (next < 0) return;
    
    const cost = delta * 1000;
    if (gameState.budget - cost < 0 && delta > 0) return; // Cannot afford

    setAllocations(prev => ({
      ...prev,
      [year]: {
        ...prev[year],
        [category]: next
      }
    }));
    updateGameState({ budget: gameState.budget - cost });
  };

  const events = [
    { year: 1, text: "Minor bugs reported via contact form.", check: { category: 'bugBounty' as Category, amount: 1 }, penalty: 5000 },
    { year: 2, text: "New CVE discovered in third-party library.", check: { category: 'patching' as Category, amount: 2 }, penalty: 10000 },
    { year: 3, text: "Major Zero-Day exploit circulating.", check: { category: 'testing' as Category, amount: 3 }, penalty: 20000 },
    { year: 4, text: "Security researcher discloses vulnerability.", check: { category: 'bugBounty' as Category, amount: 2 }, penalty: 15000 },
    { year: 5, text: "End of life patching required.", check: { category: 'patching' as Category, amount: 3 }, penalty: 25000 },
  ];

  const simulateNextYear = () => {
    if (simYear >= 5) {
       advancePhase();
       return;
    }

    const nextYear = simYear + 1;
    setSimYear(nextYear);

    const yearEvent = events.find(e => e.year === nextYear);
    if (yearEvent) {
       const allocated = allocations[nextYear][yearEvent.check.category];
       if (allocated >= yearEvent.check.amount) {
          setEventResult({
             message: `${yearEvent.text} - Successfully mitigated by your ${categories.find(c=>c.id === yearEvent.check.category)?.label} investment!`,
             success: true,
             penalty: 0
          });
          updateGameState({ safetyScore: gameState.safetyScore + 10 });
          showToast(`${categories.find(c=>c.id === yearEvent.check.category)?.label} investment paid off!`, "success");
       } else {
          setEventResult({
             message: `${yearEvent.text} - Insufficient ${categories.find(c=>c.id === yearEvent.check.category)?.label} investment. You face an emergency penalty!`,
             success: false,
             penalty: yearEvent.penalty
          });
          updateGameState({ 
            safetyScore: Math.max(0, gameState.safetyScore - 10),
            budget: gameState.budget - yearEvent.penalty 
          });
          showToast("Crisis! Emergency penalty applied.", "error");
       }
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 comic-panel p-4 bg-white">
        <div>
          <h2 className="comic-heading text-3xl">Phase 3: Lifecycle Management</h2>
          <p className="text-lg">Allocate budget across a 5-year timeline. Each unit costs €1,000.</p>
        </div>
      </div>

      <div className="flex-1 comic-panel flex flex-col p-6 overflow-x-auto bg-white">
        {simYear === 0 ? (
          <div className="min-w-[600px] flex flex-col h-full">
            <div className="grid grid-cols-6 gap-4 mb-6 text-center font-bold text-black uppercase tracking-wider text-sm items-center border-b-4 border-black pb-4">
              <div className="text-left comic-heading text-xl">Investment Area</div>
              <div className="comic-heading text-lg">Year 1</div>
              <div className="comic-heading text-lg">Year 2</div>
              <div className="comic-heading text-lg">Year 3</div>
              <div className="comic-heading text-lg">Year 4</div>
              <div className="comic-heading text-lg">Year 5</div>
            </div>
            
            {categories.map(cat => (
              <div key={cat.id} className="grid grid-cols-6 gap-4 mb-4 items-center">
                <div className="font-bold text-xl">{cat.label}</div>
                {[1, 2, 3, 4, 5].map(year => (
                  <div key={year} className="flex items-center justify-center gap-2 border-2 border-black p-2 bg-[#fef08a]">
                    <button onClick={() => handleAllocate(year, cat.id, -1)} className="w-8 h-8 comic-button bg-red-400 flex items-center justify-center font-bold">-</button>
                    <span className="font-mono font-bold w-4 text-center text-xl">{allocations[year][cat.id]}</span>
                    <button onClick={() => handleAllocate(year, cat.id, 1)} className="w-8 h-8 comic-button bg-[#4ade80] flex items-center justify-center font-bold">+</button>
                  </div>
                ))}
              </div>
            ))}
            
            <div className="mt-auto flex justify-end">
              <button onClick={simulateNextYear} className="comic-button bg-[#fbbf24] px-8 py-3 text-2xl">
                Start 5-Year Simulation
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <h3 className="comic-heading text-6xl">Year {simYear}</h3>
            
            {eventResult && (
              <div className={`p-8 border-4 border-black animate-pop-in comic-panel ${eventResult.success ? 'bg-[#bbf7d0]' : 'bg-[#fca5a5]'}`}>
                <p className="comic-heading text-3xl mb-4">{eventResult.success ? 'Crisis Averted!' : 'Emergency Penalty!'}</p>
                <p className="text-xl font-bold">{eventResult.message}</p>
                {!eventResult.success && <p className="mt-4 text-3xl font-bold font-mono bg-white border-2 border-black inline-block px-4 py-2">-€{eventResult.penalty.toLocaleString()}</p>}
              </div>
            )}

            <button onClick={simulateNextYear} className="comic-button bg-[#38bdf8] px-8 py-3 text-2xl mt-8">
              {simYear < 5 ? `Simulate Year ${simYear + 1}` : 'Proceed to Phase 4'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface IncidentMessage {
  id: string;
  hour: number;
  sender: string;
  text: string;
  type: 'info' | 'action';
  isCorrectApprove?: boolean;
  isEarlyWarning?: boolean;
  isDetailedReport?: boolean;
}

const INCIDENT_MESSAGES: IncidentMessage[] = [
  { id: 'm1', hour: 1, sender: 'Dev Team', text: 'CRITICAL: Zero-day exploit confirmed in Smart Home Hub Alpha. Active exploitation detected in the wild.', type: 'info' },
  { id: 'm2', hour: 4, sender: 'Legal', text: 'We need to figure out our liability before telling anyone. Delay external reporting until we have the full picture.', type: 'action', isCorrectApprove: false },
  { id: 'm3', hour: 8, sender: 'Compliance', text: 'CRA Article 11 mandates an Early Warning to ENISA within 24 hours of an actively exploited vulnerability. Submit now?', type: 'action', isCorrectApprove: true, isEarlyWarning: true },
  { id: 'm4', hour: 12, sender: 'PR Team', text: 'TechCrunch is asking questions. Let\'s issue a generic statement saying there is no evidence of a breach to calm the market.', type: 'action', isCorrectApprove: false },
  { id: 'm5', hour: 36, sender: 'Dev Team', text: 'Initial mitigation deployed and root cause analysis completed. Ready to submit the detailed Vulnerability Report to ENISA?', type: 'action', isCorrectApprove: true, isDetailedReport: true },
];

function Phase5Compliance({ gameState, updateGameState, advancePhase }: { gameState: GameState, updateGameState: (updates: Partial<GameState>) => void, advancePhase: () => void }) {
  const [productClass, setProductClass] = useState<ProductCategory | ''>('');
  const [procedure, setProcedure] = useState('');
  const [isApproved, setIsApproved] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!productClass || !procedure) {
      setErrorMsg("Please complete all fields in the Declaration of Conformity.");
      return;
    }

    if (productClass === 'Important Class II' && procedure === 'Internal Control (Self-Assessment)') {
       setErrorMsg("ILLEGAL: Important Class II products cannot use Internal Control. They require Third-Party Assessment (EU-Type Examination or Full Quality Assurance).");
       updateGameState({ safetyScore: Math.max(0, gameState.safetyScore - 15) });
       return;
    }

    // Success
    setIsApproved(true);
    setErrorMsg(null);
    updateGameState({ safetyScore: gameState.safetyScore + 30 });
    showToast("CE Mark Applied!", "success");
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 comic-panel p-4 bg-white">
        <div>
          <h2 className="comic-heading text-3xl">Phase 5: Declaration of Conformity</h2>
          <p className="text-lg">Draft the final document to receive the CE Mark.</p>
        </div>
      </div>

      <div className="flex-1 comic-panel flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto relative bg-white">
        <div className="max-w-2xl w-full border-4 border-black p-6 sm:p-8 font-sans relative bg-[#fef08a]">
           <h3 className="comic-heading text-xl sm:text-3xl text-center mb-6 border-b-4 border-black pb-4 uppercase">EU Declaration of Conformity</h3>
           
           <div className="space-y-6 text-black font-bold text-sm sm:text-base">
             <p>
               We, Nova Corp, declare under our sole responsibility that the product:
             </p>
             <p className="comic-heading text-2xl text-center bg-white border-2 border-black py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               General Purpose OS (v2.0)
             </p>

             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
               <span>falls under the CRA classification of:</span>
               <select 
                 disabled={isApproved}
                 value={productClass}
                 onChange={(e) => setProductClass(e.target.value as ProductCategory)}
                 className="w-full sm:w-auto flex-1 p-2 border-4 border-black bg-white outline-none cursor-pointer text-sm uppercase"
               >
                 <option value="" disabled>-- Select Class --</option>
                 <option value="Default">Default</option>
                 <option value="Important Class I">Important Class I</option>
                 <option value="Important Class II">Important Class II</option>
                 <option value="Critical">Critical</option>
               </select>
             </div>

             <div className="flex flex-col gap-2">
               <span>and has been assessed for conformity using the following procedure:</span>
               <select 
                 disabled={isApproved}
                 value={procedure}
                 onChange={(e) => setProcedure(e.target.value)}
                 className="w-full p-2 border-4 border-black bg-white outline-none cursor-pointer text-sm uppercase"
               >
                 <option value="" disabled>-- Select Procedure --</option>
                 <option value="Internal Control (Self-Assessment)">Internal Control (Self-Assessment)</option>
                 <option value="EU-Type Examination (Third-Party)">EU-Type Examination (Third-Party)</option>
                 <option value="Full Quality Assurance">Full Quality Assurance</option>
               </select>
             </div>

             <div className="pt-8 flex justify-between items-end border-t-4 border-black">
               <div>
                 <div className="w-48 border-b-4 border-black mb-2"></div>
                 <span className="text-sm font-bold uppercase">Authorized Signatory</span>
               </div>
               <div className="text-sm font-bold uppercase">
                 Date: {new Date().toLocaleDateString()}
               </div>
             </div>
           </div>

           {isApproved && (
             <div className="absolute top-10 right-10 w-32 h-32 border-[8px] border-red-500 rounded-full flex items-center justify-center text-red-500 comic-heading text-5xl transform -rotate-12 animate-stamp opacity-90 pointer-events-none">
               CE
             </div>
           )}
        </div>

        {errorMsg && (
          <div className="mt-6 p-4 bg-red-400 border-4 border-black text-black text-lg font-bold animate-pop-in w-full max-w-2xl text-center">
            {errorMsg}
          </div>
        )}

        <div className="mt-8">
           {isApproved ? (
             <button 
               onClick={advancePhase}
               className="comic-button bg-[#4ade80] px-8 py-3 text-2xl animate-pop-in"
             >
               Complete Product Journey
             </button>
           ) : (
             <button 
               onClick={handleSubmit}
               className="comic-button bg-[#38bdf8] px-8 py-3 text-2xl"
             >
               Apply for CE Mark
             </button>
           )}
        </div>
      </div>
    </div>
  );
}

function Phase4Incident({ gameState, updateGameState, advancePhase }: { gameState: GameState, updateGameState: (updates: Partial<GameState>) => void, advancePhase: () => void }) {
  const [simHour, setSimHour] = useState(0);
  const [activeMessages, setActiveMessages] = useState<IncidentMessage[]>([]);
  const [handledIds, setHandledIds] = useState<Set<string>>(new Set());
  const [earlyWarningSubmitted, setEarlyWarningSubmitted] = useState(false);
  const [detailedReportSubmitted, setDetailedReportSubmitted] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    let timer: number;
    if (gameStarted && !gameOver && simHour <= 72) {
      timer = window.setInterval(() => {
        setSimHour(prev => {
          const next = prev + 1;
          
          // Check for missed 24h deadline
          if (next === 25 && !earlyWarningSubmitted) {
             setFeedback("CRITICAL FAILURE: You missed the 24-hour Early Warning deadline mandated by CRA! Massive penalty applied.");
             updateGameState({ 
               safetyScore: Math.max(0, gameState.safetyScore - 30),
               budget: gameState.budget - 25000
             });
          }
          
          if (next > 72) {
            setGameOver(true);
            if (!detailedReportSubmitted) {
               setFeedback("CRITICAL FAILURE: You missed the 72-hour Detailed Report deadline! Massive penalty applied.");
               updateGameState({ safetyScore: Math.max(0, gameState.safetyScore - 20) });
            } else {
               setFeedback("Incident Response Complete. 72 hours passed.");
            }
            return 72; // cap at 72
          }
          return next;
        });
      }, 1000); // 1 real second = 1 sim hour
    }
    return () => clearInterval(timer);
  }, [gameStarted, gameOver, simHour, earlyWarningSubmitted, detailedReportSubmitted]);

  useEffect(() => {
    const newMessages = INCIDENT_MESSAGES.filter(m => m.hour <= simHour && !handledIds.has(m.id) && !activeMessages.find(a => a.id === m.id));
    if (newMessages.length > 0) {
      setActiveMessages(prev => [...prev, ...newMessages]);
    }
  }, [simHour, handledIds, activeMessages]);

  const handleAction = (msg: IncidentMessage, isApprove: boolean) => {
    setHandledIds(prev => new Set(prev).add(msg.id));
    setActiveMessages(prev => prev.filter(m => m.id !== msg.id));

    if (msg.type === 'info') return;

    if (isApprove === msg.isCorrectApprove) {
      updateGameState({ safetyScore: gameState.safetyScore + 10 });
      if (msg.isEarlyWarning && isApprove) {
         setEarlyWarningSubmitted(true);
         showToast("Early Warning submitted on time!", "success");
      }
      if (msg.isDetailedReport && isApprove) {
         setDetailedReportSubmitted(true);
         showToast("Detailed Report submitted on time!", "success");
      }
      if (!msg.isEarlyWarning && !msg.isDetailedReport) {
         showToast("Good call.", "success");
      }
    } else {
      updateGameState({ safetyScore: Math.max(0, gameState.safetyScore - 10) });
      setFeedback(`Bad call on the ${msg.sender} request. Score penalized.`);
      showToast("Bad call! Score penalized.", "error");
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 comic-panel p-4 bg-white">
        <div>
          <h2 className="comic-heading text-3xl">Phase 4: Incident Response</h2>
          <p className="text-lg">A zero-day has been found. You have a 72-hour window. Tick tock.</p>
        </div>
        <div className="bg-black text-red-500 font-mono text-xl sm:text-3xl px-4 sm:px-6 py-2 border-4 border-red-500 flex items-center gap-3 w-full sm:w-auto justify-center shadow-[4px_4px_0px_0px_#ef4444]">
          <div className={`w-4 h-4 border-2 border-red-500 ${simHour > 0 && simHour < 72 ? 'bg-red-500 animate-pulse' : 'bg-transparent'}`}></div>
          {String(simHour).padStart(2, '0')}:00:00
        </div>
      </div>

      <div className="flex-1 comic-panel bg-[#f8fafc] flex flex-col p-6 overflow-hidden relative">
        {!gameStarted ? (
           <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-red-400 border-4 border-black text-black flex items-center justify-center mb-6 shadow-[6px_6px_0px_0px_#000]">
                 <Shield size={48} />
              </div>
              <h3 className="comic-heading text-4xl mb-4">Incoming Zero-Day Report</h3>
              <p className="text-xl max-w-md mb-8">
                 The clock runs fast (1 real second = 1 hour). Read messages carefully, reject bad advice, and ensure you meet the CRA reporting deadlines!
              </p>
              <button 
                onClick={() => setGameStarted(true)}
                className="comic-button bg-red-500 text-white px-8 py-3 text-3xl"
              >
                Start Response Clock
              </button>
           </div>
        ) : (
           <>
              <div className="flex-1 overflow-y-auto flex flex-col gap-4 pb-20">
                 {activeMessages.length === 0 && !gameOver && (
                    <div className="text-center font-bold text-xl py-10">
                       Waiting for incoming reports...
                    </div>
                 )}
                 {activeMessages.map(msg => (
                    <div key={msg.id} className="comic-speech-bubble p-5 animate-pop-in mb-4">
                       <div className="flex justify-between items-start mb-2 border-b-2 border-black pb-2">
                          <span className="font-bold text-xl uppercase">{msg.sender}</span>
                          <span className="text-sm font-mono font-bold bg-[#fef08a] border-2 border-black px-2">Hour {msg.hour}</span>
                       </div>
                       <p className="text-lg font-bold mb-4">{msg.text}</p>
                       
                       {msg.type === 'action' ? (
                          <div className="flex gap-4">
                             <button onClick={() => handleAction(msg, true)} className="comic-button flex-1 bg-[#4ade80] py-2 text-xl">
                                Approve
                             </button>
                             <button onClick={() => handleAction(msg, false)} className="comic-button flex-1 bg-red-400 py-2 text-xl">
                                Reject
                             </button>
                          </div>
                       ) : (
                          <button onClick={() => handleAction(msg, true)} className="comic-button w-full bg-[#38bdf8] py-2 text-xl">
                             Acknowledge
                          </button>
                       )}
                    </div>
                 ))}
                 
                 {gameOver && (
                    <div className="bg-[#bbf7d0] border-4 border-black p-8 text-center animate-pop-in mt-auto shadow-[8px_8px_0px_0px_#000]">
                       <h3 className="comic-heading text-4xl mb-2">Window Closed</h3>
                       <p className="text-xl font-bold mb-6">72 hours have passed. The incident response phase is over.</p>
                       <button 
                         onClick={advancePhase}
                         className="comic-button bg-[#4ade80] px-8 py-3 text-2xl"
                       >
                         Proceed to Final Phase
                       </button>
                    </div>
                 )}
              </div>
              
              {feedback && (
                 <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-[#1E293B] text-white px-6 py-3 rounded-xl shadow-2xl font-bold text-center z-10 animate-pop-in w-11/12 max-w-md">
                    {feedback}
                 </div>
              )}
           </>
        )}
      </div>
    </div>
  );
}

function Phase6Certificate({ gameState, resetGame }: { gameState: GameState, resetGame: () => void }) {
  const getGrade = () => {
    if (gameState.safetyScore >= 80) return "Master Architect";
    if (gameState.safetyScore >= 50) return "Senior Engineer";
    return "Junior Compliance Officer";
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full py-8 overflow-y-auto no-print-bg">
      <div className="certificate-container bg-white border-8 border-black p-12 max-w-4xl w-full text-center relative overflow-hidden shadow-[12px_12px_0px_0px_#000]">
        <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-orange-400 via-emerald-400 to-sky-400"></div>
        <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-r from-sky-400 via-emerald-400 to-orange-400"></div>

        <h1 className="text-4xl sm:text-6xl comic-heading mb-2 mt-8">Certificate of Excellence</h1>
        <p className="text-xl sm:text-2xl font-bold mb-12 uppercase">EU CRA Product Security Architect</p>

        <p className="text-lg font-bold mb-2 uppercase">This certifies that the bearer has successfully completed the</p>
        <h2 className="text-3xl sm:text-4xl comic-heading mb-8">Nova: The CRA Blueprint Simulation</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#e0f2fe] border-4 border-black p-6 flex flex-col shadow-[4px_4px_0px_0px_#000]">
            <span className="font-bold text-xl uppercase mb-2">Design & Triage</span>
            <div className="w-full bg-white border-2 border-black h-4 mb-1">
              <div className="bg-[#38bdf8] h-full" style={{ width: '90%' }}></div>
            </div>
            <span className="text-sm font-bold text-right uppercase">Exceptional</span>
          </div>
          <div className="bg-[#dcfce7] border-4 border-black p-6 flex flex-col shadow-[4px_4px_0px_0px_#000]">
            <span className="font-bold text-xl uppercase mb-2">Lifecycle Management</span>
            <div className="w-full bg-white border-2 border-black h-4 mb-1">
              <div className="bg-[#4ade80] h-full" style={{ width: '85%' }}></div>
            </div>
            <span className="text-sm font-bold text-right uppercase">Proficient</span>
          </div>
          <div className="bg-[#ffedd5] border-4 border-black p-6 flex flex-col shadow-[4px_4px_0px_0px_#000]">
            <span className="font-bold text-xl uppercase mb-2">Incident Reporting</span>
            <div className="w-full bg-white border-2 border-black h-4 mb-1">
              <div className="bg-orange-400 h-full" style={{ width: '95%' }}></div>
            </div>
            <span className="text-sm font-bold text-right uppercase">Expert</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-around items-center gap-6 mb-8 border-y-4 border-black py-6 bg-[#f8fafc]">
          <div className="flex flex-col items-center">
            <span className="text-sm uppercase font-bold mb-1">Final Score</span>
            <span className="text-5xl comic-heading">{gameState.safetyScore}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-sm uppercase font-bold mb-1">Designation</span>
            <span className="text-2xl sm:text-3xl font-bold uppercase">{getGrade()}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-sm uppercase font-bold mb-1">Budget Remaining</span>
            <span className="text-2xl sm:text-3xl font-mono font-bold bg-[#fef08a] border-2 border-black px-2">€{gameState.budget.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-8 mt-12 px-4 sm:px-12">
          <div className="flex flex-col items-center order-2 sm:order-1">
            <div className="w-40 sm:w-48 border-b-4 border-black mb-2"></div>
            <span className="text-lg font-bold uppercase">Lead EU Assessor</span>
          </div>
          <div className="w-24 h-24 sm:w-32 sm:h-32 border-[8px] border-yellow-400 rounded-full flex flex-col items-center justify-center text-yellow-500 shadow-[4px_4px_0px_0px_#000] relative order-1 sm:order-2 bg-white">
            <span className="text-2xl sm:text-4xl comic-heading">CRA</span>
            <span className="text-[10px] sm:text-sm font-bold uppercase">CERTIFIED</span>
          </div>
          <div className="flex flex-col items-center order-3 sm:order-3">
            <div className="w-40 sm:w-48 border-b-4 border-black mb-2 text-center pb-1 text-xl font-bold">{new Date().toLocaleDateString()}</div>
            <span className="text-lg font-bold uppercase">Date of Certification</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8 no-print w-full sm:w-auto px-4 sm:px-0">
        <button 
          onClick={handlePrint}
          className="comic-button w-full sm:w-auto justify-center bg-[#38bdf8] text-black px-8 py-4 text-2xl flex items-center gap-3"
        >
          Print Certificate
        </button>
        <button 
          onClick={resetGame}
          className="comic-button w-full sm:w-auto justify-center bg-[#fbbf24] text-black px-8 py-4 text-2xl flex items-center gap-3"
        >
          <RotateCcw size={20} />
          Start New Journey
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentPhase: 0,
    safetyScore: 0,
    budget: 50000,
  });
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setGameState(JSON.parse(saved));
        setShowWelcomeBack(true);
      } catch (e) {
        console.error("Failed to parse save", e);
      }
    }
  }, []);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent;
      const id = Math.random().toString(36).substring(2, 9);
      setToasts(prev => [...prev, { id, ...customEvent.detail }]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 4000);
    };
    window.addEventListener('show-toast', handleToast);
    return () => window.removeEventListener('show-toast', handleToast);
  }, []);

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const advancePhase = () => {
    if (gameState.currentPhase > 0) {
      triggerStarburst();
      showToast(`Phase ${gameState.currentPhase} Completed!`, 'success');
    }
    if (gameState.currentPhase < 6) {
      updateGameState({ currentPhase: gameState.currentPhase + 1 });
    }
  };

  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGameState({
      currentPhase: 0,
      safetyScore: 0,
      budget: 50000,
    });
    setShowWelcomeBack(false);
  };

  return (
    <div className="flex flex-col h-screen w-full halftone-bg text-black overflow-hidden font-sans">
      {/* Top Navigation Bar */}
      <nav className="h-20 bg-white border-b-4 border-black px-4 sm:px-8 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#fde047] border-2 border-black flex items-center justify-center text-black font-bold shadow-[2px_2px_0px_0px_#000]">
            <Map size={24} />
          </div>
          <h1 className="text-2xl comic-heading tracking-tight">
            Nova <span className="bg-[#fbbf24] px-2 py-1 border-2 border-black ml-1">Blueprint</span>
          </h1>
        </div>

        <div className="flex gap-4 sm:gap-8 flex-wrap items-center justify-end">
          <div className="flex flex-col items-center">
            <span className="hidden sm:block text-xs uppercase font-bold mb-1">Project Phase</span>
            <div className="flex items-center gap-2 bg-white border-2 border-black px-4 py-1.5 sm:py-1 shadow-[2px_2px_0px_0px_#000]">
              <Info size={16} />
              <span className="font-bold text-sm">Phase {Math.max(1, gameState.currentPhase)}/5</span>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <span className="hidden sm:block text-xs uppercase font-bold mb-1">Product Safety</span>
            <div className="flex items-center gap-2">
              <div className="hidden sm:block w-32 h-4 bg-white border-2 border-black overflow-hidden">
                <div className="h-full bg-[#4ade80] transition-all duration-300 border-r-2 border-black" style={{ width: `${Math.max(5, gameState.safetyScore)}%` }}></div>
              </div>
              <Shield className="text-emerald-500 sm:hidden" size={20} />
              <span className="font-bold text-emerald-600 text-sm">Score: {gameState.safetyScore}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="hidden sm:block text-xs uppercase font-bold mb-1">R&D Budget</span>
            <div className="flex items-center gap-2 bg-[#fef08a] border-2 border-black px-2">
              <Coins className="text-black sm:hidden" size={20} />
              <span className="font-bold text-black font-mono text-xl">€{gameState.budget.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Central Workshop Canvas */}
      <main className="flex-1 flex gap-6 p-4 sm:p-6 overflow-hidden">
        <section className="flex-1 comic-panel flex flex-col relative overflow-hidden bg-white p-8">
          {gameState.currentPhase === 0 && (
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center max-w-3xl mx-auto space-y-8 mt-4 sm:mt-0 animate-pop-in">
              <div className="bg-[#fef08a] border-2 border-black px-4 py-1.5 text-lg font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-[2px_2px_0px_0px_#000]">
                <CheckCircle size={20} /> EU Cyber Resilience Act
              </div>

              <h2 className="text-5xl sm:text-7xl comic-heading leading-tight uppercase">
                Welcome to the <span className="bg-[#38bdf8] border-4 border-black px-4 py-2 inline-block transform -rotate-2">Workshop</span>
              </h2>

              <p className="text-xl sm:text-3xl font-bold leading-relaxed">
                As the Lead Compliance Engineer, it's your job to guide your product through the 5 phases of the CRA. Balance your budget, build secure features, and launch safely!
              </p>

              <button 
                onClick={advancePhase}
                className="comic-button mt-8 bg-[#4ade80] text-black text-2xl px-8 py-4 flex items-center gap-3"
              >
                <Play fill="currentColor" size={24} />
                Start Phase 1: Triage
              </button>
            </div>
          )}

          {gameState.currentPhase === 1 && (
            <Phase1Triage gameState={gameState} updateGameState={updateGameState} />
          )}

          {gameState.currentPhase === 2 && (
            <Phase2Design gameState={gameState} updateGameState={updateGameState} advancePhase={advancePhase} />
          )}

          {gameState.currentPhase === 3 && (
            <Phase3Lifecycle gameState={gameState} updateGameState={updateGameState} advancePhase={advancePhase} />
          )}

          {gameState.currentPhase === 4 && (
            <Phase4Incident gameState={gameState} updateGameState={updateGameState} advancePhase={advancePhase} />
          )}

          {gameState.currentPhase === 5 && (
            <Phase5Compliance gameState={gameState} updateGameState={updateGameState} advancePhase={advancePhase} />
          )}

          {gameState.currentPhase > 5 && (
            <Phase6Certificate gameState={gameState} resetGame={resetGame} />
          )}
        </section>
      </main>

      {/* Welcome Back Modal */}
      {showWelcomeBack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="comic-panel bg-[#f8fafc] p-8 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-[#fde047] border-4 border-black flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0px_0px_#000]">
              <span className="text-4xl">👋</span>
            </div>
            <h3 className="comic-heading text-4xl mb-2">Welcome back, Architect!</h3>
            <p className="text-lg font-bold mb-6">
              Ready to continue building secure products? You left off at Phase {Math.max(1, gameState.currentPhase)}.
            </p>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => setShowWelcomeBack(false)}
                className="comic-button w-full bg-[#38bdf8] text-black py-3 px-6 text-xl"
              >
                Resume Progress
              </button>
              <button 
                onClick={resetGame}
                className="comic-button w-full bg-[#fbbf24] text-black py-3 px-6 text-xl flex items-center justify-center gap-2"
              >
                <RotateCcw size={24} /> Start New Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className="toast-enter pointer-events-auto flex items-center gap-3 comic-panel bg-white p-4 min-w-[300px]">
             {toast.type === 'success' && <CheckCircle className="text-[#4ade80]" size={32} />}
             {toast.type === 'warning' && <AlertCircle className="text-[#fbbf24]" size={32} />}
             {toast.type === 'error' && <AlertCircle className="text-red-500" size={32} />}
             {toast.type === 'info' && <Info className="text-[#38bdf8]" size={32} />}
             <span className="font-bold text-xl uppercase">{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
