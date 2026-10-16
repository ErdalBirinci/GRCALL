import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, PlayCircle, Shield, Briefcase, AlertTriangle, Target, DollarSign, Users, Award, Star } from 'lucide-react';

export function HowToPlayModal() {
  const { state, dispatch } = useGame();

  if (!state.showHowToPlay) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm font-neue"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl shadow-[12px_12px_0px_0px_#000] w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden border-4 border-black bg-halftone relative"
        >
          <div className="p-6 border-b-4 border-black flex items-center justify-between bg-yellow-300">
            <h2 className="text-3xl font-black font-bangers tracking-wide text-black flex items-center gap-3">
              <PlayCircle className="w-8 h-8 text-black fill-black/20 stroke-[2.5]" />
              HOW TO PLAY BOARDROOM FIREWALL!
            </h2>
            <button 
              onClick={() => dispatch({ type: 'TOGGLE_HOW_TO_PLAY' })}
              className="hero-btn text-black hover:text-stone-700 bg-white p-2 rounded-2xl border-3 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer"
            >
              <X className="w-6 h-6 stroke-[3]" />
            </button>
          </div>
          
          <div className="p-6 md:p-8 overflow-y-auto flex-1 bg-white space-y-8">
            {/* Introduction Section */}
            <section className="text-center max-w-2xl mx-auto bg-cyan-300 border-3 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_#000]">
              <h3 className="text-2xl font-black font-bangers text-black mb-2">WELCOME, CISO SUPERHERO!</h3>
              <p className="text-black font-extrabold text-base leading-relaxed font-neue">
                You are the newly appointed Chief Information Security Officer. Your mission: navigate high-stakes security threats, balance competing corporate priorities, and safeguard the enterprise without running out of budget or losing executive trust!
              </p>
            </section>

            {/* Step 1: Choose Your Contract */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-yellow-300 border-3 border-black text-black flex items-center justify-center font-black font-bangers text-xl shadow-[2px_2px_0px_0px_#000]">1</div>
                <h3 className="text-2xl font-black font-bangers text-black">SELECT YOUR CONTRACT</h3>
              </div>
              <div className="bg-white border-3 border-black rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start shadow-[4px_4px_0px_0px_#000]">
                <div className="bg-yellow-300 p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000] shrink-0">
                  <Briefcase className="w-12 h-12 text-black stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-black font-extrabold text-base leading-relaxed mb-4">
                    Choose a company contract from the Dashboard. Each corporation operates in a different industry with unique initial threat levels, starting budgets, and executive expectations.
                  </p>
                  <div className="space-y-2 text-sm font-bold">
                    <div className="flex items-center gap-2 bg-yellow-300 p-2 rounded-xl border-2 border-black">
                      <Target className="w-5 h-5 text-black stroke-[2.5]" /> 
                      <span className="font-bangers text-base text-black">STANDARD MODE: Survive 10 tactical scenarios to successfully fulfill your contract.</span>
                    </div>
                    <div className="flex items-center gap-2 bg-cyan-300 p-2 rounded-xl border-2 border-black">
                      <Star className="w-5 h-5 text-black stroke-[2.5]" /> 
                      <span className="font-bangers text-base text-black">ENDLESS SURVIVAL: Play indefinitely until metrics fail. Test your true endurance!</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: Manage Your Metrics */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-yellow-300 border-3 border-black text-black flex items-center justify-center font-black font-bangers text-xl shadow-[2px_2px_0px_0px_#000]">2</div>
                <h3 className="text-2xl font-black font-bangers text-black">BALANCE YOUR CORE METRICS</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-6 h-6 text-black stroke-[2.5]" />
                    <h4 className="font-black font-bangers text-lg text-black">SECURITY POSTURE</h4>
                  </div>
                  <p className="text-sm font-extrabold text-stone-800">Measures overall defense strength. Higher is better! If it drops too low, threat levels skyrocket.</p>
                </div>
                <div className="bg-rose-400 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-6 h-6 text-black stroke-[2.5]" />
                    <h4 className="font-black font-bangers text-lg text-black">RISK LEVEL</h4>
                  </div>
                  <p className="text-sm font-extrabold text-black">The probability and impact of security incidents. Keep it low! <strong className="font-bangers text-base">IF RISK REACHES 100%, IT'S A MASSIVE BREACH GAME OVER!</strong></p>
                </div>
                <div className="bg-emerald-300 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-6 h-6 text-black stroke-[2.5]" />
                    <h4 className="font-black font-bangers text-lg text-black">BUDGET</h4>
                  </div>
                  <p className="text-sm font-extrabold text-black">Funds needed to implement controls and quick actions. <strong className="font-bangers text-base">IF BUDGET DROPS TO $0, IT'S BANKRUPTCY GAME OVER!</strong></p>
                </div>
                <div className="bg-purple-300 border-3 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000]">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-6 h-6 text-black stroke-[2.5]" />
                    <h4 className="font-black font-bangers text-lg text-black">EXECUTIVE BUY-IN</h4>
                  </div>
                  <p className="text-sm font-extrabold text-black">Board trust in your leadership. <strong className="font-bangers text-base">IF BUY-IN DROPS TO 0%, YOU ARE FIRED!</strong></p>
                </div>
              </div>
            </section>

            {/* Step 3: Handle Scenarios */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-yellow-300 border-3 border-black text-black flex items-center justify-center font-black font-bangers text-xl shadow-[2px_2px_0px_0px_#000]">3</div>
                <h3 className="text-2xl font-black font-bangers text-black">MAKE STRATEGIC DECISIONS</h3>
              </div>
              <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000]">
                <p className="text-black font-extrabold text-base leading-relaxed mb-4">
                  Each turn presents a real-world CISM scenario. Read the intelligence report carefully and select the best course of action.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 bg-yellow-300 p-3 rounded-xl border-2 border-black">
                    <Award className="w-6 h-6 text-black stroke-[2.5] shrink-0 mt-0.5" />
                    <div><strong className="font-bangers text-base text-black">THINK LIKE A MANAGER:</strong> The best choice aligns with business goals, risk assessment, and CISM governance rules rather than purely technical quick fixes.</div>
                  </div>
                  <div className="flex items-start gap-3 bg-cyan-300 p-3 rounded-xl border-2 border-black">
                    <Target className="w-6 h-6 text-black stroke-[2.5] shrink-0 mt-0.5" />
                    <div><strong className="font-bangers text-base text-black">FEEDBACK & RATIONALE:</strong> Receive immediate ISACA/CISM methodology analysis explaining the rationale behind every decision.</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 4: Progression */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-yellow-300 border-3 border-black text-black flex items-center justify-center font-black font-bangers text-xl shadow-[2px_2px_0px_0px_#000]">4</div>
                <h3 className="text-2xl font-black font-bangers text-black">EARN XP & UNLOCK SKILLS</h3>
              </div>
              <div className="bg-white border-3 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000]">
                <p className="text-black font-extrabold text-base leading-relaxed mb-4">
                  Successfully resolving scenarios and executing quick actions earns you <strong>Hero XP</strong>!
                </p>
                <p className="text-black font-extrabold text-base leading-relaxed mb-4">
                  Visit the <strong>Career Profile</strong> to unlock permanent skill tree nodes that grant advantages across future runs, such as starting budget bonuses and enhanced risk reduction!
                </p>
                <div className="bg-yellow-300 border-2 border-black rounded-xl p-4 text-black font-extrabold text-sm shadow-[2px_2px_0px_0px_#000]">
                  <span className="font-bangers text-base">PRO TIP:</span> Fast responses (under 10s) and streak combos activate bonus XP multipliers!
                </div>
              </div>
            </section>

            <div className="pt-4 flex justify-center">
              <button 
                onClick={() => dispatch({ type: 'TOGGLE_HOW_TO_PLAY' })}
                className="hero-btn bg-yellow-300 hover:bg-yellow-400 text-black font-black font-bangers py-4 px-10 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] text-2xl uppercase tracking-wider cursor-pointer"
              >
                I'M READY TO PLAY!
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
