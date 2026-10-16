import React, { useState } from "react";
import { useGame } from "./context/GameContext";
import Dashboard from "./components/Dashboard";
import { Shield, Play, Save, Info } from "lucide-react";
import Achievements from "./components/Achievements";
import HowToPlayModal from "./components/HowToPlayModal";

export default function GameManager() {
  const { state, dispatch } = useGame();
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  if (state.appScreen === "START") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#ffffff] p-8 border-[6px] border-black text-center shadow-[12px_12px_0_0_#000] relative">
          <div className="flex justify-center mb-6">
            <div className="bg-[#fde047] p-4 border-[4px] border-black shadow-[4px_4px_0_0_#000]">
              <Shield className="w-16 h-16 text-black stroke-[2.5]" />
            </div>
          </div>
          <h1 className="text-6xl font-[Bangers] text-black mb-2 tracking-widest uppercase">
            Sanity Check
          </h1>
          <p className="font-sans font-bold text-black mb-10 text-lg uppercase tracking-wide">
            Cybersecurity Compliance Simulator
          </p>

          <div className="space-y-6">
            {state.hasSavedGame && (
              <button
                onClick={() => dispatch({ type: "CONTINUE_GAME" })}
                className="w-full bg-[#fde047] hover:bg-yellow-300 text-black font-[Bangers] text-3xl py-4 px-6 border-[4px] border-black flex items-center justify-center gap-3 transition-all shadow-[6px_6px_0_0_#000] active:translate-y-1 active:shadow-none uppercase tracking-wide"
              >
                <Save className="w-8 h-8 stroke-[3]" />
                Continue Game
              </button>
            )}
            <button
              onClick={() => dispatch({ type: "START_GAME" })}
              className="w-full bg-[#60a5fa] hover:bg-blue-300 text-black font-[Bangers] text-3xl py-4 px-6 border-[4px] border-black flex items-center justify-center gap-3 transition-all shadow-[6px_6px_0_0_#000] active:translate-y-1 active:shadow-none uppercase tracking-wide"
            >
              <Play className="w-8 h-8 fill-black stroke-[3]" />
              Start New Game
            </button>
            <button
              onClick={() => setShowHowToPlay(true)}
              className="w-full bg-[#f1f5f9] hover:bg-slate-200 text-black font-[Bangers] text-3xl py-4 px-6 border-[4px] border-black flex items-center justify-center gap-3 transition-all shadow-[6px_6px_0_0_#000] active:translate-y-1 active:shadow-none uppercase tracking-wide"
            >
              <Info className="w-8 h-8 stroke-[3]" />
              How to Play
            </button>
          </div>
        </div>

        <HowToPlayModal
          isOpen={showHowToPlay}
          onClose={() => setShowHowToPlay(false)}
        />
      </div>
    );
  }

  return (
    <>
      <Dashboard />
      <Achievements />
    </>
  );
}
