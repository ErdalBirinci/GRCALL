import React, { useEffect, useRef } from 'react';
import { CheckCircle, XCircle, Circle, GitBranch, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { PanelData } from '../types';

interface MissionPathProps {
  path: { panelId: string; panelTitle: string; choiceText: string; isCorrect: boolean }[];
  modulePanels?: PanelData[];
}

export const MissionPath: React.FC<MissionPathProps> = ({ path, modulePanels }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [path, modulePanels]);

  if (!modulePanels || modulePanels.length === 0) return null;

  // Determine which panels have been reached based on path
  // Since progress is linear (unless choice explicitly changes it, but we assume linear for now),
  // a panel is reached if it's the first panel, OR if the previous panel had a correct choice in path,
  // OR if the previous panel didn't have choices.
  // We can just rely on the path array to see which choices were made.
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto mt-8 bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
    >
      <div className="bg-black text-white p-3 border-b-[4px] border-black">
        <h3 className="text-lg font-black uppercase tracking-wider flex items-center gap-2">
          <GitBranch size={20} />
          Story Tree: Narrative Branches
        </h3>
      </div>
      <div ref={containerRef} className="p-4 md:p-8 bg-gray-50 flex flex-col gap-6 max-h-[500px] overflow-y-auto comic-scroll">
        {modulePanels.map((panel, panelIndex) => {
          // Check if user has made any choices for this panel
          const choicesMadeForPanel = path.filter(p => p.panelId === panel.id);
          const hasCorrectChoice = choicesMadeForPanel.some(p => p.isCorrect);
          
          // A panel is 'unlocked' if it's the first one, or if the previous panel doesn't have choices (like a story panel),
          // or if the previous panel had a correct choice made.
          // Let's compute isUnlocked:
          let isUnlocked = panelIndex === 0;
          if (panelIndex > 0) {
            const prevPanel = modulePanels[panelIndex - 1];
            if (!prevPanel.choices || prevPanel.choices.length === 0) {
                // If previous panel had no choices, did user reach it?
                // Actually, we can just say if we have a path entry for any panel >= prevPanel, or if prevPanel is also unlocked and has no choices.
                // Let's simplify: find the furthest correct choice in path.
                const lastPathEntry = path[path.length - 1];
                const lastPathPanelIndex = lastPathEntry ? modulePanels.findIndex(p => p.id === lastPathEntry.panelId) : 0;
                
                if (panelIndex <= lastPathPanelIndex) {
                    isUnlocked = true;
                } else if (panelIndex === lastPathPanelIndex + 1 && lastPathEntry?.isCorrect) {
                    isUnlocked = true;
                } else {
                    // Check if previous panels were choice-less
                    let allPrevUnlocked = true;
                    for (let i = lastPathPanelIndex + 1; i < panelIndex; i++) {
                        if (modulePanels[i].choices && modulePanels[i].choices!.length > 0) {
                            allPrevUnlocked = false;
                            break;
                        }
                    }
                    if (allPrevUnlocked && (lastPathPanelIndex === -1 || lastPathEntry?.isCorrect || !modulePanels[lastPathPanelIndex].choices)) {
                       isUnlocked = true;
                    }
                }
            } else {
                const prevChoices = path.filter(p => p.panelId === prevPanel.id);
                isUnlocked = prevChoices.some(p => p.isCorrect);
            }
          }

          // Force unlock current if it has choices made
          if (choicesMadeForPanel.length > 0) isUnlocked = true;

          return (
            <div key={panel.id} className={`relative flex flex-col ${!isUnlocked ? 'opacity-50 grayscale' : ''}`}>
              
              {/* Panel Node */}
              <div className="flex items-center gap-4 relative z-10">
                <div className={`w-12 h-12 rounded-full border-[3px] border-black flex items-center justify-center shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white`}>
                  {!isUnlocked ? <Lock size={20} className="text-gray-400" /> : <Circle size={20} className="text-black fill-black" />}
                </div>
                <div className="bg-white border-[3px] border-black px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-grow">
                  <h4 className="font-black uppercase text-sm md:text-base">{panel.title || 'Narrative Segment'}</h4>
                  <p className="text-xs font-bold text-gray-500 uppercase">{panel.type}</p>
                </div>
              </div>

              {/* Trunk connecting to next panel */}
              {panelIndex < modulePanels.length - 1 && (
                <div className="absolute left-6 top-12 bottom-0 w-1 bg-black -mb-6 z-0"></div>
              )}

              {/* Choices Branches */}
              {panel.choices && panel.choices.length > 0 && (
                <div className="ml-6 mt-4 pl-8 flex flex-col gap-3 relative z-10 border-l-[3px] border-black border-dashed">
                  {panel.choices.map((choice, choiceIdx) => {
                    const wasSelected = choicesMadeForPanel.some(p => p.choiceText === choice.text);
                    const isCorrect = choice.isCorrect;
                    
                    let branchColor = 'bg-gray-100 border-gray-400 text-gray-500';
                    let icon = <Circle size={16} />;
                    
                    if (wasSelected) {
                        branchColor = isCorrect ? 'bg-green-100 border-green-600 text-green-700' : 'bg-red-100 border-red-600 text-red-700';
                        icon = isCorrect ? <CheckCircle size={16} /> : <XCircle size={16} />;
                    } else if (isUnlocked) {
                        branchColor = 'bg-white border-black text-black hover:bg-gray-50'; // Missed branch but visible
                        icon = <Circle size={16} />;
                    }

                    return (
                      <div key={choice.id} className="flex flex-col gap-2 relative">
                        <div className="flex items-center gap-3 relative">
                          <div className="absolute -left-8 top-1/2 w-8 h-[3px] bg-black border-dashed"></div>
                          <div className={`px-3 py-2 border-[2px] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 text-xs font-bold w-full max-w-md ${branchColor}`}>
                             {icon}
                             <span className="truncate">{choice.text}</span>
                             {!wasSelected && isUnlocked && <span className="ml-auto text-[9px] uppercase tracking-wider opacity-60">Missed</span>}
                             {wasSelected && <span className="ml-auto text-[9px] uppercase tracking-wider font-black">{isCorrect ? 'Traversed' : 'Failed'}</span>}
                          </div>
                        </div>
                        {wasSelected && !isCorrect && (
                          <div className="flex items-center gap-3 relative ml-8 mt-1">
                            <div className="absolute -left-8 top-1/2 w-8 h-[3px] bg-red-500 border-dashed"></div>
                            <div className="px-3 py-1 bg-red-100 border-[2px] border-red-600 shadow-[2px_2px_0px_0px_rgba(220,38,38,1)] flex items-center gap-2 text-xs font-black text-red-700 w-full max-w-xs uppercase">
                               <XCircle size={14} />
                               DEAD END: RETRAINING REQUIRED
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
