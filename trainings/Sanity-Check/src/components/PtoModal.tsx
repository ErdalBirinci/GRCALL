import React from "react";
import { useGame } from "../context/GameContext";
import { Plane, Flower, X, DollarSign } from "lucide-react";
import { motion } from "motion/react";

interface PtoModalProps {
  onClose: () => void;
}

export default function PtoModal({ onClose }: PtoModalProps) {
  const { state, dispatch } = useGame();

  const handleTakePto = (id: "euro_roadtrip" | "garden_therapy") => {
    dispatch({ type: "TAKE_PTO", payload: { id } });
    onClose();
  };

  const roadtripCost = 50000;
  const gardenCost = 20000;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#ffffff] border-[6px] border-[#000] w-full max-w-2xl rounded-none shadow-[12px_12px_0_0_#000] overflow-hidden flex flex-col"
      >
        <div className="p-6 border-b-[6px] border-[#000] bg-yellow-400 flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-[Bangers] text-black mb-1 uppercase tracking-wider text-shadow-[2px_2px_0_#fff]">
              Personal Time Off
            </h2>
            <p className="text-black font-bold text-sm bg-white border-2 border-black inline-block px-2">
              Spend budget on vacation to recover Sanity.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-black border-2 border-black bg-white hover:bg-slate-200 shadow-[2px_2px_0_0_#000] active:translate-y-1 active:shadow-none transition-all"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        <div className="p-6 space-y-6 bg-white">
          <div className="bg-white p-5 border-[4px] border-black shadow-[6px_6px_0_0_#000] flex gap-4">
            <div className="p-3 bg-blue-500 rounded-none h-fit text-white border-2 border-black shadow-[2px_2px_0_0_#000]">
              <Plane className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-[Bangers] text-black tracking-wide">
                EUROPEAN ROADTRIP
              </h3>
              <p className="text-sm text-black font-bold mt-1 mb-4 leading-relaxed">
                Take a massive break traveling through Nuremberg, Düsseldorf,
                and taking the ferry from Travemünde to Helsinki. A massive
                sanity boost that takes you offline.
              </p>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 font-[Bangers] text-xl">
                  <span
                    className={
                      state.resources.budget < roadtripCost
                        ? "text-white bg-rose-600 px-2 py-1 border-2 border-black"
                        : "text-white bg-emerald-500 px-2 py-1 border-2 border-black"
                    }
                  >
                    Cost: ${roadtripCost.toLocaleString()}
                  </span>
                  <span className="text-white bg-blue-500 px-2 py-1 border-2 border-black">+50 Sanity</span>
                </div>
                <button
                  disabled={
                    state.resources.budget < roadtripCost ||
                    state.sanity === 100
                  }
                  onClick={() => handleTakePto("euro_roadtrip")}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-[Bangers] text-xl uppercase tracking-wider border-2 border-black shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-1"
                >
                  Book Trip
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 border-[4px] border-black shadow-[6px_6px_0_0_#000] flex gap-4">
            <div className="p-3 bg-emerald-500 rounded-none h-fit text-white border-2 border-black shadow-[2px_2px_0_0_#000]">
              <Flower className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-[Bangers] text-black tracking-wide">
                GARDEN & PET THERAPY
              </h3>
              <p className="text-sm text-black font-bold mt-1 mb-4 leading-relaxed">
                Stay in Espoo, upgrade the home garden with a smart irrigation
                system, plant pet-friendly grass, and spend time with the dogs.
                A medium sanity boost.
              </p>
              <div className="flex justify-between items-center">
                <div className="flex gap-4 font-[Bangers] text-xl">
                  <span
                    className={
                      state.resources.budget < gardenCost
                        ? "text-white bg-rose-600 px-2 py-1 border-2 border-black"
                        : "text-white bg-emerald-500 px-2 py-1 border-2 border-black"
                    }
                  >
                    Cost: ${gardenCost.toLocaleString()}
                  </span>
                  <span className="text-white bg-emerald-500 px-2 py-1 border-2 border-black">+25 Sanity</span>
                </div>
                <button
                  disabled={
                    state.resources.budget < gardenCost || state.sanity === 100
                  }
                  onClick={() => handleTakePto("garden_therapy")}
                  className="px-6 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-[Bangers] text-xl uppercase tracking-wider border-2 border-black shadow-[4px_4px_0_0_#000] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-1"
                >
                  Staycation
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
