import React, { useState, useEffect, useRef } from 'react';
import { roomsData } from './data';
import { FileText, Lock, Unlock, AlertCircle, Clock, ChevronRight, CheckCircle2, Download, Award, Volume2, VolumeX, HelpCircle } from 'lucide-react';
import { Contradiction, Room } from './types';
import html2pdf from 'html2pdf.js';
import { audioManager } from './audio';

// Helper to check if selection matches a snippet loosely
const isMatch = (selection: string, snippet: string) => {
  const normSel = selection.toLowerCase().replace(/\s+/g, ' ').trim();
  const normSnip = snippet.toLowerCase().replace(/\s+/g, ' ').trim();
  return normSel.length >= 10 && (normSel.includes(normSnip) || normSnip.includes(normSel));
};

const getDocMetadata = (content: string) => {
  const lines = content.split('\n');
  let docId = 'N/A';
  let effDate = 'N/A';
  let owner = 'GLOBAL TECH CORP';
  
  if (lines.length > 0 && lines[0].toUpperCase() === lines[0] && lines[0].trim().length > 0) {
    owner = lines[0].trim();
  }

  const idMatch = content.match(/Document ID:\s*(.+)/i);
  if (idMatch) docId = idMatch[1].trim();

  const dateMatch = content.match(/Effective Date:\s*(.+)/i);
  if (dateMatch) effDate = dateMatch[1].trim();

  let bodyStartIdx = 0;
  for (let i = 0; i < Math.min(lines.length, 6); i++) {
    if (lines[i].includes('Document ID:') || lines[i].includes('Effective Date:') || lines[i].trim() === owner) {
      bodyStartIdx = i + 1;
    } else if (lines[i].trim() === '' && bodyStartIdx === i) {
      bodyStartIdx = i + 1;
    }
  }
  
  const cleanContent = lines.slice(bodyStartIdx).join('\n').trim();

  return { docId, effDate, owner, cleanContent };
};

const renderTextWithStyles = (text: string) => {
  const parts = text.split(/(<<REVISION_START>>|<<REVISION_END>>|<<REDACTED_START>>|<<REDACTED_END>>)/g);
  let isRevision = false;
  let isRedacted = false;
  
  if (parts.length === 1) return text;

  return parts.map((part, i) => {
    if (part === '<<REVISION_START>>') { isRevision = true; return null; }
    if (part === '<<REVISION_END>>') { isRevision = false; return null; }
    if (part === '<<REDACTED_START>>') { isRedacted = true; return null; }
    if (part === '<<REDACTED_END>>') { isRedacted = false; return null; }
    if (!part) return null;
    
    let className = '';
    if (isRevision) className += ' revision';
    if (isRedacted) className += ' redacted';
    
    if (className) {
      return <span key={i} className={className.trim()}>{part}</span>;
    }
    return <span key={i}>{part}</span>;
  });
};

interface Highlight {
  contradictionId: string;
  text: string;
  docId: string;
}

export default function App() {
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [penaltyCount, setPenaltyCount] = useState(() => {
    const saved = localStorage.getItem('policyEscapePenalties');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [selectedDocId, setSelectedDocId] = useState<string | null>(roomsData[0].documents[0].id);
  const [keypadInput, setKeypadInput] = useState('');
  const [error, setError] = useState('');
  const [gameStatus, setGameStatus] = useState<'playing' | 'won'>('playing');
  const [isKeypadModalOpen, setIsKeypadModalOpen] = useState(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState(() => {
    return !localStorage.getItem('policyEscapeTutorialSeen');
  });
  const [completionHash, setCompletionHash] = useState('');
  const [isMuted, setIsMuted] = useState(true);

  // Contradiction Linker State
  const [activeHighlights, setActiveHighlights] = useState<Highlight[]>([]);
  const [foundContradictions, setFoundContradictions] = useState<string[]>([]);
  const [logicError, setLogicError] = useState(false);
  const [penaltyFlash, setPenaltyFlash] = useState(false);

  const currentRoom = roomsData[currentRoomIndex];
  const selectedDoc = currentRoom.documents.find(d => d.id === selectedDocId) || currentRoom.documents[0];

  const closeTutorial = () => {
    setIsTutorialOpen(false);
    localStorage.setItem('policyEscapeTutorialSeen', 'true');
  };

  useEffect(() => {
    if (gameStatus === 'won') {
      const generateHash = async () => {
        const scoreString = `PENALTIES:${penaltyCount}-SALT:GRC-AUDIT-2026`;
        const msgUint8 = new TextEncoder().encode(scoreString);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
        setCompletionHash(hashHex);
      };
      generateHash();
    }
  }, [gameStatus, penaltyCount]);

  useEffect(() => {
    localStorage.setItem('policyEscapePenalties', penaltyCount.toString());
  }, [penaltyCount]);

  useEffect(() => {
    // Reset selected doc when room changes
    setSelectedDocId(roomsData[currentRoomIndex].documents[0].id);
    setKeypadInput('');
    setError('');
    setActiveHighlights([]);
    setFoundContradictions([]);
  }, [currentRoomIndex]);

  const applyPenalty = () => {
    setPenaltyCount(p => p + 1);
    setPenaltyFlash(true);
    setTimeout(() => setPenaltyFlash(false), 1000);
  };

  const handleKeypadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keypadInput === currentRoom.keypadCode) {
      if (currentRoomIndex < roomsData.length - 1) {
        setCurrentRoomIndex(prev => prev + 1);
        setIsKeypadModalOpen(false);
      } else {
        setGameStatus('won');
        localStorage.removeItem('policyEscapePenalties');
      }
    } else {
      setError('ACCESS DENIED. Incorrect Code.');
      applyPenalty();
      setTimeout(() => setError(''), 3000);
      setKeypadInput('');
    }
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    
    const text = selection.toString().trim();
    if (text.length < 5) return;

    let matchedSnippet: Highlight | null = null;
    let fallbackContradictionId = 'dummy-' + Date.now();

    for (const c of currentRoom.contradictions) {
      if (foundContradictions.includes(c.id)) continue;
      
      if (c.doc1Id === selectedDoc.id && isMatch(text, c.snippet1)) {
        matchedSnippet = { contradictionId: c.id, text: c.snippet1, docId: c.doc1Id };
        break;
      }
      if (c.doc2Id === selectedDoc.id && isMatch(text, c.snippet2)) {
        matchedSnippet = { contradictionId: c.id, text: c.snippet2, docId: c.doc2Id };
        break;
      }
    }

    const newHighlight = matchedSnippet || { contradictionId: fallbackContradictionId, text, docId: selectedDoc.id };

    if (activeHighlights.length === 0) {
      setActiveHighlights([newHighlight]);
      selection.removeAllRanges();
    } else if (activeHighlights.length === 1) {
      const first = activeHighlights[0];
      // Check if it's a valid pair (same contradiction ID, different documents)
      if (
        !first.contradictionId.startsWith('dummy-') &&
        first.contradictionId === newHighlight.contradictionId && 
        first.docId !== newHighlight.docId
      ) {
        // Connection Found!
        audioManager.play('stamp');
        setFoundContradictions(prev => [...prev, newHighlight.contradictionId]);
        setActiveHighlights([]);
      } else {
        // Logic Error
        audioManager.play('error');
        setActiveHighlights(prev => [...prev, newHighlight]);
        setLogicError(true);
        applyPenalty();
        setTimeout(() => {
          setActiveHighlights([]);
          setLogicError(false);
        }, 1500);
      }
      selection.removeAllRanges();
    }
  };

  // Helper to render text with highlights
  const renderDocumentContent = () => {
    if (!selectedDoc) return null;
    const metadata = getDocMetadata(selectedDoc.content);
    const content = metadata.cleanContent;

    const highlightsToRender: { text: string, type: 'active' | 'error' | 'found' }[] = [];
    
    activeHighlights.forEach(h => {
      if (h.docId === selectedDoc.id) {
        highlightsToRender.push({ text: h.text, type: logicError ? 'error' : 'active' });
      }
    });

    foundContradictions.forEach(cId => {
      const c = currentRoom.contradictions.find(x => x.id === cId);
      if (c) {
        if (c.doc1Id === selectedDoc.id) highlightsToRender.push({ text: c.snippet1, type: 'found' });
        if (c.doc2Id === selectedDoc.id) highlightsToRender.push({ text: c.snippet2, type: 'found' });
      }
    });

    let segments = [{ text: content, type: 'normal' }];

    highlightsToRender.forEach(h => {
      const newSegments: { text: string, type: string }[] = [];
      segments.forEach(seg => {
        if (seg.type !== 'normal') {
          newSegments.push(seg);
          return;
        }
        const parts = seg.text.split(h.text);
        parts.forEach((part, i) => {
          if (part) newSegments.push({ text: part, type: 'normal' });
          if (i < parts.length - 1) newSegments.push({ text: h.text, type: h.type });
        });
      });
      segments = newSegments;
    });

    return (
      <div className="doc-text whitespace-pre-wrap cursor-text doc-content-layer" onMouseUp={handleTextSelection}>
        {segments.map((seg, i) => {
          if (seg.type === 'normal') return <span key={i}>{renderTextWithStyles(seg.text)}</span>;
          
          let className = 'comic-highlight ';
          if (seg.type === 'active') className += 'highlight-active';
          if (seg.type === 'error') className += 'highlight-error animate-bounce';
          if (seg.type === 'found') className += 'highlight-found';
          
          return <mark key={i} className={` px-1 font-semibold ${className} transition-all duration-300`}>{renderTextWithStyles(seg.text)}</mark>;
        })}
      </div>
    );
  };

  const downloadReport = () => {
    const element = document.getElementById('audit-report-pdf');
    if (element) {
      const opt = {
        margin:       0.5,
        filename:     'Escape_Room_Audit_Report.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      html2pdf().from(element).set(opt).save();
    }
  };

  if (gameStatus === 'won') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-4xl comic-panel p-12 relative">
          
          <div className="flex justify-between items-start mb-12">
            <div className="flex gap-4 items-center">
              <div className="w-16 h-16 bg-[#facc15]  flex items-center justify-center">
                <Award className="w-8 h-8 text-black" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-black tracking-tight">Audit Complete</h1>
                <p className="text-black font-bold uppercase font-medium mt-1">ISO 27001:2022 Follow-up Assessment</p>
              </div>
            </div>
            <button 
              onClick={downloadReport}
              className="flex items-center gap-2 comic-btn comic-btn-blue px-6 py-3 text-2xl "
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
          </div>

          <div id="audit-report-pdf" className="p-8 comic-panel">
            <div className="border-b-4 border-black pb-6 mb-8 flex justify-between items-end">
              <div>
                <h2 className="text-xl font-bold text-black uppercase tracking-widest mb-2">Final Audit Report</h2>
                <p className="text-black font-bold uppercase text-sm">Generated: {new Date().toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <div className="inline-block bg-white border-4 border-black  px-4 py-2 text-left mb-2">
                  <p className="text-[10px] uppercase font-bold text-black font-bold uppercase">Logic Penalties</p>
                  <p className="text-lg font-mono font-bold text-red-600">{penaltyCount}</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-bold text-black font-bold uppercase tracking-widest mb-4">Identified Policy Contradictions</h3>
              <div className="space-y-4">
                {roomsData.map(room => (
                  <div key={room.id} className="bg-white border-4 border-black p-4 ">
                    <h4 className="font-bold text-black border-b-4 border-black pb-2 mb-3">{room.name}</h4>
                    <ul className="space-y-3">
                      {room.contradictions.map(c => (
                        <li key={c.id} className="flex gap-3 text-sm">
                          <AlertCircle className="w-4 h-4 text-black shrink-0 mt-0.5" />
                          <span className="text-black font-bold">{c.explanation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t-4 border-black text-center">
              <p className="text-xs text-black font-bold uppercase mb-2 uppercase tracking-widest font-bold">LMS Completion Hash</p>
              <code className="bg-white text-black px-4 py-2  font-mono text-sm break-all">
                {completionHash || 'Generating...'}
              </code>
            </div>
          </div>

          <div className="mt-12 text-center">
             <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2 text-black font-bold uppercase hover:text-black font-medium transition-colors"
              >
                Start New Assessment
              </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      {/* Top Navigation Shell */}
      <nav className="h-16 bg-white border-b-4 border-black flex items-center justify-between px-8 shrink-0  z-10 relative">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#facc15]  flex items-center justify-center font-bold">
              <Lock className="w-4 h-4 text-black" />
            </div>
            <span className="font-bold text-lg tracking-tight">Clause for Alarm</span>
          </div>
          <div className="h-6 w-px bg-white"></div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-black font-bold uppercase tracking-wider">Current Location</span>
            <span className="text-sm font-semibold text-black">Room {String(currentRoomIndex + 1).padStart(2, '0')}: {currentRoom.name}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setIsTutorialOpen(true)}
            className="comic-btn text-sm px-3 py-1.5"
            title="How to Play"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="text-xs font-semibold">How to Play</span>
          </button>
          
          <button 
            onClick={() => {
              const newMuted = !isMuted;
              setIsMuted(newMuted);
              audioManager.setMuted(newMuted);
            }}
            className="comic-btn text-sm px-3 py-1.5"
            title={isMuted ? "Enable Audio for full experience" : "Mute Audio"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-black" />}
            <span className="text-xs font-semibold">{isMuted ? 'Muted' : 'Audio On'}</span>
          </button>
          
          <div className="flex gap-2">
            <div className={`px-4 py-2 text-black  text-sm font-bold flex items-center gap-2 transition-colors duration-300 ${foundContradictions.length === currentRoom.contradictions.length ? 'bg-[#4ade80]' : 'bg-white'}`}>
              <CheckCircle2 className="w-4 h-4" />
              {foundContradictions.length} / {currentRoom.contradictions.length} Conflicts Found
            </div>
          </div>
        </div>
      </nav>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar (Evidence Locker) */}
        <aside className="w-72 bg-white border-r-4 border-black flex flex-col shrink-0 z-0">
          <div className="p-6 border-b-4 border-black flex-1 overflow-y-auto">
            <h3 className="text-xs font-bold text-black font-bold uppercase tracking-widest mb-4">Evidence Locker</h3>
            <p className="text-[11px] text-black font-bold uppercase mb-6 leading-relaxed">{currentRoom.description}</p>
            
            <div className="space-y-2">
              {currentRoom.documents.map(doc => (
                <button
                  key={doc.id}
                  onClick={() => {
                    setSelectedDocId(doc.id);
                    audioManager.play('paper');
                  }}
                  className={`w-full text-left flex items-center gap-3 p-3  cursor-pointer transition-all ${
                    selectedDocId === doc.id 
                      ? 'bg-[#facc15] border-4 border-black' 
                      : 'hover:bg-[#facc15] border-4 border-black'
                  }`}
                >
                  <div className={`w-8 h-10 bg-white border-4 border-black  flex items-center justify-center  shrink-0 ${selectedDocId === doc.id ? 'text-black' : 'text-slate-300'}`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className={`text-xs font-bold truncate ${selectedDocId === doc.id ? 'text-black' : 'text-black'}`}>
                      {doc.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Document Viewer Area */}
        <main className="flex-1 p-8 overflow-y-auto doc-scroll flex justify-center">
          <div className="a4-doc w-full max-w-3xl flex flex-col mx-auto">
            <div className="watermark">STRICTLY CONFIDENTIAL</div>
            <div className="stamp">INTERNAL USE ONLY</div>
            
            {selectedDoc ? (
              <>
                {(() => {
                  const metadata = getDocMetadata(selectedDoc.content);
                  return (
                    <>
                      {/* CSS-only Logo and Header */}
                      <div className="flex items-center justify-between mb-8 border-b-2 border-black pb-6 doc-content-layer">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[#facc15] transform translate-y-6 rotate-45"></div>
                            <div className="absolute w-4 h-4 bg-white -full"></div>
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-black tracking-tighter uppercase">{metadata.owner}</h2>
                            <p className="text-[10px] font-semibold text-black font-bold uppercase tracking-widest">Global Risk & Compliance</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-black uppercase">Policy Document</p>
                          <p className="text-xs text-black font-bold uppercase font-mono">{metadata.docId}</p>
                        </div>
                      </div>

                      {/* Document Control Block */}
                      <table className="doc-control-block">
                        <tbody>
                          <tr>
                            <th>Document ID</th>
                            <td>{metadata.docId}</td>
                            <th>Classification</th>
                            <td>Strictly Confidential</td>
                          </tr>
                          <tr>
                            <th>Effective Date</th>
                            <td>{metadata.effDate}</td>
                            <th>Version</th>
                            <td>2.4.1</td>
                          </tr>
                          <tr>
                            <th>Document Owner</th>
                            <td colSpan={3}>{metadata.owner}</td>
                          </tr>
                        </tbody>
                      </table>

                      {/* Title */}
                      <h1 className="text-xl font-bold mb-6 text-black uppercase doc-content-layer border-l-4 border-[#2563EB] pl-3">
                        {selectedDoc.title}
                      </h1>
                    </>
                  );
                })()}

                {renderDocumentContent()}

                {/* Signatures */}
                <div className="signature-block">
                  <div className="relative">
                    <div className="signature-ink">J. Sterling</div>
                    <div className="signature-line">
                      <div className="signature-name">Jonathan Sterling</div>
                      <div className="signature-title">Chief Information Security Officer</div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="signature-ink" style={{ transform: 'rotate(2deg)', color: '#0F172A' }}>M. Vance</div>
                    <div className="signature-line">
                      <div className="signature-name">Margaret Vance</div>
                      <div className="signature-title">Chief Executive Officer</div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-black font-bold uppercase text-sm">
                Select a document to view
              </div>
            )}
          </div>
        </main>

        {/* Right Sidebar (Notes & Exit) */}
        <aside className="w-60 bg-white border-l-4 border-black p-6 flex flex-col shrink-0 z-0">
          <h3 className="text-xs font-bold text-black font-bold uppercase tracking-widest mb-6">Action Panel</h3>
          
          <button
            onClick={() => setIsKeypadModalOpen(true)}
            className="comic-btn comic-btn-blue w-full py-4 text-xl flex justify-center items-center gap-2 "
          >
            <Unlock className="w-4 h-4" />
            Open Keypad
          </button>

          {/* Extracted Code Pieces */}
          <div className="mt-8 p-4 bg-white border-4 border-black ">
            <h4 className="text-[10px] font-bold text-black uppercase mb-3 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Decrypted Code Fragments
            </h4>
            <div className="space-y-2">
              {currentRoom.contradictions.map((c, i) => {
                const isFound = foundContradictions.includes(c.id);
                return (
                  <div key={c.id} className={`flex items-center justify-between text-xs p-2  border-4 ${isFound ? 'bg-white border-black' : 'bg-transparent border-dashed border-black opacity-50'}`}>
                    <span className="text-black font-medium">Contradiction {i + 1}</span>
                    <span className={`font-mono font-bold ${isFound ? 'text-black' : 'text-black font-bold uppercase'}`}>
                      {isFound ? c.codePiece : '?'}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[10px] text-black leading-tight mt-3">
              Highlight conflicting policy statements across documents to reveal code fragments.
            </p>
          </div>
        </aside>

      </div>

      {/* Digital Keypad Modal */}
      {isKeypadModalOpen && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white  shadow-2xl w-full max-w-sm overflow-hidden flex flex-col border-4 border-black">
            <div className="bg-white p-4 border-b-4 border-black flex justify-between items-center">
              <h3 className="font-bold text-black flex items-center gap-2">
                <Lock className="w-4 h-4 text-black" />
                Security Override
              </h3>
              <button onClick={() => setIsKeypadModalOpen(false)} className="text-black font-bold uppercase hover:text-black font-bold font-bold px-2 py-1">✕</button>
            </div>
            
            <form onSubmit={handleKeypadSubmit} className="p-8 flex flex-col items-center">
              <div className="bg-white p-6  w-full mb-6 ">
                <input
                  type="text"
                  value={keypadInput}
                  onChange={(e) => setKeypadInput(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                  placeholder="_ _ _ _"
                  className="comic-input w-full text-center tracking-[0.25em] focus:outline-none"
                  autoFocus
                />
              </div>
              
              <button
                type="submit"
                disabled={keypadInput.length === 0}
                className="w-full bg-[#F1F5F9] border-4 border-[#E2E8F0] text-black font-bold py-4  hover:bg-[#facc15] hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed  text-lg"
              >
                AUTHORIZE EXIT
              </button>
              
              {error && (
                <div className="flex items-center justify-center space-x-1 text-red-600 text-xs font-bold mt-4 animate-pulse">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Tutorial Modal */}
      {isTutorialOpen && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white  shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-4 border-black">
            <div className="bg-white p-6 border-b-4 border-black flex justify-between items-center">
              <h3 className="text-xl font-bold text-black flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-black" />
                How to Play: Clause for Alarm
              </h3>
              <button onClick={closeTutorial} className="text-black font-bold uppercase hover:text-black font-bold font-bold px-2 py-1">✕</button>
            </div>
            
            <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
              <div>
                <h4 className="font-bold text-black text-lg mb-2">The Objective</h4>
                <p className="text-black font-bold leading-relaxed">
                  You are a GRC Auditor trapped in the corporate offices. To escape each room, you must find contradictions between poorly written corporate policies and enter the correct 4-digit code into the door keypad.
                </p>
              </div>

              <div className="bg-[#facc15] border-4 border-black p-4 ">
                <h4 className="font-bold text-black mb-2">The Mechanic: The Contradiction Linker</h4>
                <ol className="list-decimal list-inside space-y-2 text-black">
                  <li>Read the documents in the <strong>Evidence Locker</strong> (left sidebar).</li>
                  <li><strong>Highlight</strong> a suspicious sentence or phrase in one document (it will turn yellow).</li>
                  <li>Switch to a different document and <strong>highlight</strong> the conflicting policy statement.</li>
                  <li>If correct, the link turns <strong>green</strong> and reveals a fragment of the keypad code.</li>
                  <li>If incorrect, the link flashes <strong>red</strong> and you suffer a time penalty!</li>
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="border-4 border-black p-4 ">
                  <h4 className="font-bold text-black flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    Penalties
                  </h4>
                  <p className="text-sm text-black font-bold">
                    Every incorrect contradiction link or wrong keypad guess adds a penalty to your score. Try to find the contradictions with minimum mistakes!
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t-4 border-black bg-white flex justify-end">
              <button
                onClick={closeTutorial}
                className="comic-btn comic-btn-blue text-xl px-6 py-3 "
              >
                Understood, let's start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
