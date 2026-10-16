import React from 'react';
import { Chapter, GameEvent } from '../types';
import { GitMerge, Check, X, ArrowRight } from 'lucide-react';

interface DecisionMapModalProps {
  gameData: Chapter[];
  completedScenes: string[];
  events: GameEvent[];
  onClose: () => void;
}

export const DecisionMapModal: React.FC<DecisionMapModalProps> = ({ gameData, completedScenes, events, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-yellow-400/90 backdrop-blur-sm">
      <div className="bg-white border-8 border-black w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative flex flex-col">
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <GitMerge className="w-8 h-8" />
            <h2 className="text-2xl font-black uppercase tracking-tighter italic">Decision Map</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-black hover:text-red-500 font-black text-3xl px-2 leading-none"
          >
            &times;
          </button>
        </div>
        
        <div className="p-8">
          {completedScenes.length === 0 ? (
            <p className="text-lg font-bold uppercase text-center text-gray-500">No decisions made yet.</p>
          ) : (
            <div className="space-y-8 relative">
              {/* Connecting line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-black z-0 hidden md:block"></div>
              
              {gameData.map(chapter => {
                const chapterScenes = chapter.scenes.filter(s => completedScenes.includes(s.id));
                if (chapterScenes.length === 0) return null;
                
                return (
                  <div key={chapter.id} className="relative z-10">
                    <h3 className="text-xl font-black bg-black text-white px-4 py-2 inline-block mb-6 shadow-[4px_4px_0px_0px_rgba(253,224,71,1)]">
                      {chapter.title}
                    </h3>
                    
                    <div className="space-y-8 md:pl-12">
                      {chapterScenes.map(scene => {
                        const sceneEvents = events.filter(e => e.sceneId === scene.id);
                        const takenChoiceTexts = sceneEvents.map(e => e.choiceText);
                        
                        return (
                          <div key={scene.id} className="border-4 border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative">
                            {/* Node connector */}
                            <div className="absolute -left-12 top-6 w-12 h-1 bg-black hidden md:block"></div>
                            
                            <h4 className="font-bold text-sm mb-4 border-b-2 border-black pb-2 text-gray-700">
                              Scene: {scene.id}
                            </h4>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              {scene.choices.map((choice, idx) => {
                                const isTaken = takenChoiceTexts.includes(choice.text);
                                return (
                                  <div 
                                    key={idx} 
                                    className={`border-4 p-3 flex flex-col gap-2 ${
                                      isTaken 
                                        ? 'border-black bg-yellow-100' 
                                        : 'border-gray-300 bg-gray-50 opacity-70'
                                    }`}
                                  >
                                    <div className="flex items-start gap-2">
                                      {isTaken ? (
                                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                      ) : (
                                        <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                                      )}
                                      <p className={`font-bold text-sm uppercase ${isTaken ? 'text-black' : 'text-gray-500'}`}>
                                        {choice.text}
                                      </p>
                                    </div>
                                    <div className="mt-auto pt-2 border-t border-gray-300 flex items-center justify-between">
                                      <span className={`text-xs font-black uppercase ${choice.scoreChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {choice.scoreChange >= 0 ? '+' : ''}{choice.scoreChange} pts
                                      </span>
                                      <span className="text-xs font-bold text-gray-500 flex items-center gap-1">
                                        Leads to <ArrowRight className="w-3 h-3" /> {choice.nextSceneId === 'NEXT_CHAPTER' ? 'Next Chapter' : choice.nextSceneId === 'GAME_OVER' ? 'Game Over' : choice.nextSceneId}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          <div className="mt-12 text-center border-t-4 border-black pt-8 relative z-10">
            <button 
              onClick={onClose}
              className="bg-black hover:bg-gray-800 text-white font-black uppercase tracking-widest border-4 border-black px-12 py-4 text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              CLOSE MAP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
