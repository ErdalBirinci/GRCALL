import { ShieldAlert, ChevronRight, ServerCrash, AlertTriangle, ShieldCheck, FileText } from 'lucide-react';
import React from 'react';

interface Props {
  onStart: () => void;
}

export function CoverScreen({ onStart }: Props) {
  return (
    <div className="min-h-screen bg-sky-50 p-4 md:p-8 flex items-center justify-center relative overflow-hidden"
         style={{ backgroundImage: 'radial-gradient(#bae6fd 2px, transparent 2px)', backgroundSize: '24px 24px' }}>
      
      {/* Decorative comic panels in background */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-white border-2 border-slate-800 rounded-2xl transform -rotate-6 opacity-70 shadow-xl hidden lg:flex flex-col overflow-hidden">
        <div className="bg-red-500 h-1/2 flex items-center justify-center p-4 relative overflow-hidden border-b-2 border-slate-800">
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }}></div>
           <ServerCrash className="w-16 h-16 text-white relative z-10" strokeWidth={1.5} />
        </div>
        <div className="h-1/2 p-4 flex flex-col justify-center items-center text-center bg-slate-50 relative">
          <div className="absolute top-2 left-2 flex gap-1">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500 border border-slate-800"></div>
          </div>
          <AlertTriangle className="w-8 h-8 text-red-500 mb-2" strokeWidth={2.5} />
          <p className="font-black text-slate-800 uppercase text-sm leading-tight tracking-wide">Critical Infrastructure<br/>Under Attack!</p>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 w-80 h-48 bg-white border-2 border-slate-800 rounded-2xl transform rotate-3 opacity-70 shadow-xl hidden lg:flex overflow-hidden">
         <div className="w-1/3 bg-blue-600 flex items-center justify-center relative overflow-hidden border-r-2 border-slate-800">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }}></div>
            <ShieldCheck className="w-14 h-14 text-white relative z-10" strokeWidth={1.5} />
         </div>
         <div className="w-2/3 p-6 flex flex-col justify-center bg-slate-50 relative">
            <div className="absolute top-3 right-3 flex gap-1.5">
               <div className="w-2.5 h-2.5 rounded-full bg-blue-600 border border-slate-800"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-slate-800"></div>
            </div>
            <FileText className="w-8 h-8 text-blue-600 mb-3" strokeWidth={2.5} />
            <p className="font-black text-slate-800 uppercase text-sm leading-tight tracking-wide">Directive Enforced:<br/>Compliance is<br/>Mandatory</p>
         </div>
      </div>

      <div className="max-w-4xl w-full bg-white border-2 border-slate-800 rounded-[2rem] shadow-2xl p-8 md:p-16 relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-300 border-2 border-slate-800 rounded-full px-6 py-2 text-sm font-bold tracking-widest uppercase text-slate-900 shadow-md">
          Issue #1 • Cybersecurity Directive
        </div>

        <div className="flex flex-col items-center text-center mt-4">
          <div className="w-24 h-24 bg-red-50 rounded-2xl flex items-center justify-center mb-8 border-2 border-slate-800 shadow-sm transform rotate-3">
            <ShieldAlert className="w-12 h-12 text-red-500 transform -rotate-3" strokeWidth={2} />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            NIS2: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">The Awakening</span>
          </h1>
          
          <p className="text-xl md:text-2xl font-medium text-slate-600 mb-10 max-w-2xl leading-relaxed">
            The European Union has activated the most comprehensive cybersecurity directive in history. 
            Step into the shoes of the defense team and secure the perimeter.
          </p>
          
          <button
            onClick={onStart}
            className="group relative inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl text-xl font-bold overflow-hidden transition-all hover:-translate-y-1 active:scale-95 shadow-lg hover:shadow-xl shadow-slate-900/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start the Simulation <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>
      </div>
    </div>
  );
}
