import React from 'react';
import { StoryPanel } from './StoryPanel';
import { Sparkles, CheckCircle2, ShieldCheck, Eye, Cpu } from 'lucide-react';

export const EnhancementsView: React.FC = () => {
  const visualEnhancements = [
    { id: 1, title: "1. Dynamic Story Speech Bubbles", desc: "Animated pop-in speech bubbles with custom emotion avatars and floating sound effect badges (*DING-DONG!*, *ALARM!*)." },
    { id: 2, title: "2. Neo-Seoul Retro Art Style", desc: "High-contrast 3px solid borders, brutalism shadow offsets, and warm retro paper backgrounds avoiding generic AI slop." },
    { id: 3, title: "3. Interactive Badge Showcase", desc: "Visual grid and modal displaying unlocked compliance badges with glowing borders and commemorative iconography." },
    { id: 4, title: "4. Live Compliance & Budget Gauges", desc: "Real-time animated meters tracking organization compliance percentage and budget depletion during CISO decisions." },
    { id: 5, title: "5. Action Interstitials", desc: "Floating action banners and audio-visual cues signaling critical audit events and milestone completions." },
    { id: 6, title: "6. Responsive Chapter Progress Timeline", desc: "Horizontal step-by-step chapter progress bar with live completion checkmarks and smooth navigation." },
    { id: 7, title: "7. Interactive Sandbox Visualizers", desc: "Live data transformation views (Before vs After encryption and pseudonymization) with color-coded alerts." },
    { id: 8, title: "8. Printable Official Certificate Generator", desc: "Beautiful formal certificate layout with badge watermarks, scoring breakdown, and print/PDF export support." },
    { id: 9, title: "9. Hover-to-Zoom Story Cards", desc: "Micro-interactions with narrative panels lifting up and casting sharp brutalist shadows on cursor hover." },
    { id: 10, title: "10. Precision Regulation Reference Tags", desc: "Styled pill tags highlighting exact K-ISMS (16+64) and PIPA (21) clause references for every scenario." }
  ];

  const functionalEnhancements = [
    { id: 1, title: "1. Full 6-Chapter Interactive Storyline", desc: "Deep scenario branches with real consequences on budget, compliance, and CISO reputation across all compliance domains." },
    { id: 2, title: "2. Data 3 Acts Pseudonymization Sandbox", desc: "Interactive tool to mask PII, separate linkage keys into secure vaults, and test compliance under amended Korean laws." },
    { id: 3, title: "3. K-ISMS Risk Assessment Matrix Calculator", desc: "Interactive Likelihood x Impact matrix calculating risk scores (1-25) and mandatory RTP mitigation thresholds." },
    { id: 4, title: "4. 72-Hour PIPC Breach Notification Timer", desc: "Real-time countdown clock and decision engine for mandatory data breach reporting under PIPA Article 34." },
    { id: 5, title: "5. KISA Official Certification Exam Simulator", desc: "15 comprehensive multi-choice exam questions with instant grading, explanations, and 80% passing thresholds." },
    { id: 6, title: "6. Local State Persistence (localStorage)", desc: "Automatic progress saving so users can resume 45+ minutes of training across sessions without data loss." },
    { id: 7, title: "7. Comprehensive Glossary of Korean Terms", desc: "Detailed definitions for K-ISMS, ISMS-P, KISA, PIPC, CSAP, Data 3 Acts, and CISO governance mandates." },
    { id: 8, title: "8. Interactive Lab Completion Tracker", desc: "Tracks completion of all practical sandboxes and awards XP bonuses and certification readiness scores." },
    { id: 9, title: "9. Reset & Replay Engine", desc: "Allows resetting progress to retake choices, explore alternative audit outcomes, and optimize compliance strategies." },
    { id: 10, title: "10. Zero External API & Offline Ready", desc: "100% self-contained client-side application requiring no paid API keys, external databases, or internet dependencies." }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <span className="bg-yellow-300 text-zinc-950 font-black px-3 py-1 text-xs uppercase tracking-widest border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] rounded">
          Masterclass Blueprint
        </span>
        <h2 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-zinc-100">
          10 Görsel ve 10 İşlevsel Geliştirme Raporu
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Bu K-ISMS / ISMS-P Eğitim Simülasyonu, 45+ dakika kesintisiz ve eğlenceli öğrenme deneyimi sunmak için aşağıda listelenen 10 görsel ve 10 işlevsel mimari özellikle donatılmıştır.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* Visual Enhancements */}
        <StoryPanel title="🎨 10 Görsel Geliştirme (Visual Enhancements)" soundEffect="*VISUALS*">
          <div className="space-y-4 pt-2">
            {visualEnhancements.map((item) => (
              <div key={item.id} className="bg-white dark:bg-zinc-800 border-2 border-zinc-900 dark:border-zinc-700 p-3 rounded-xl shadow-[3px_3px_0px_#18181b] space-y-1">
                <h4 className="font-black text-xs uppercase tracking-wide text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                  <Eye className="w-3.5 h-3.5" /> {item.title}
                </h4>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </StoryPanel>

        {/* Functional Enhancements */}
        <StoryPanel title="⚡ 10 İşlevsel Geliştirme (Functional Enhancements)" soundEffect="*LOGIC*">
          <div className="space-y-4 pt-2">
            {functionalEnhancements.map((item) => (
              <div key={item.id} className="bg-white dark:bg-zinc-800 border-2 border-zinc-900 dark:border-zinc-700 p-3 rounded-xl shadow-[3px_3px_0px_#18181b] space-y-1">
                <h4 className="font-black text-xs uppercase tracking-wide text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" /> {item.title}
                </h4>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </StoryPanel>
      </div>
    </div>
  );
};
