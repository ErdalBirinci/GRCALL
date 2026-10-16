import React, { useState } from 'react';
import { X, Save, Download, Trash2, Clock, Calendar } from 'lucide-react';
import { GameState, HistoryEntry } from '../types';
import { getSaveSlots, saveToSlot, deleteSaveSlot, SaveSlot } from '../metaState';

interface Props {
  currentState: GameState;
  currentHistory: HistoryEntry[];
  onLoad: (state: GameState, history: HistoryEntry[]) => void;
  onClose: () => void;
}

export function SaveLoadModal({ currentState, currentHistory, onLoad, onClose }: Props) {
  const [slots, setSlots] = useState<SaveSlot[]>(getSaveSlots());
  const maxSlots = 3;

  const handleSave = (index: number) => {
    const id = `slot_${index}`;
    const name = `Save Slot ${index + 1}`;
    saveToSlot(id, name, currentState, currentHistory);
    setSlots(getSaveSlots());
  };

  const handleDelete = (id: string) => {
    deleteSaveSlot(id);
    setSlots(getSaveSlots());
  };

  const handleLoad = (slot: SaveSlot) => {
    onLoad(slot.gameState, slot.history);
    onClose();
  };

  const formatTime = (ms: number) => {
    return new Date(ms).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-2xl h-[70vh] flex flex-col shadow-2xl overflow-hidden">
        
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
          <div className="flex items-center gap-3">
            <Save className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-heading font-extrabold text-gray-900 tracking-widest uppercase">Simulation States</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 flex flex-col gap-4">
          {[0, 1, 2].map(index => {
            const id = `slot_${index}`;
            const slot = slots.find(s => s.id === id);

            return (
              <div 
                key={id}
                className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-sm hover:border-blue-300 transition-colors"
              >
                <div className="flex flex-col w-full sm:w-auto flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Slot {index + 1}</h3>
                  {slot ? (
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Month {slot.gameState.month}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatTime(slot.timestamp)}</span>
                      <span>Comp: <span className={slot.gameState.complianceScore >= 80 ? 'text-teal-600' : 'text-gray-700'}>{slot.gameState.complianceScore}%</span></span>
                    </div>
                  ) : (
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Empty Slot</span>
                  )}
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                  {slot && (
                    <>
                      <button 
                        onClick={() => handleLoad(slot)}
                        className="flex items-center gap-1 px-4 py-2 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold rounded text-xs uppercase tracking-wider border border-teal-200 transition-colors"
                      >
                        <Download className="w-4 h-4" /> Load
                      </button>
                      <button 
                        onClick={() => handleDelete(slot.id)}
                        className="flex items-center justify-center w-9 h-9 bg-red-50 hover:bg-red-100 text-red-600 rounded border border-red-200 transition-colors"
                        title="Delete Save"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  
                  <button 
                    onClick={() => handleSave(index)}
                    disabled={currentState.isGameOver}
                    className="flex items-center gap-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:text-gray-500 text-white font-bold rounded text-xs uppercase tracking-wider transition-colors"
                  >
                    <Save className="w-4 h-4" /> {slot ? 'Overwrite' : 'Save'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
