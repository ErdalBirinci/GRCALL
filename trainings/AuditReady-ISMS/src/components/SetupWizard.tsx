import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, ArrowLeft, Upload, Building2, User, MapPin, Calendar } from 'lucide-react';
import { OnboardingData, BrandingContext } from '../types';

interface SetupWizardProps {
  onComplete: (data: OnboardingData, logo: string | null) => void;
}

export function SetupWizard({ onComplete }: SetupWizardProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({
    companyName: '',
    cisoName: '',
    companyAddress: '',
    ismsYear: new Date().getFullYear().toString(),
    isWizardCompleted: false
  });
  const [logoBase64, setLogoBase64] = useState<string | null>(null);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 5));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));
  const handleFinish = () => {
    onComplete({ ...data, isWizardCompleted: true }, logoBase64);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl border-4 border-black shadow-[12px_12px_0_#000] max-w-xl w-full overflow-hidden flex flex-col comic-panel-tilt-left comic-halftone-blue">
        <div className="p-6 border-b border-slate-100 bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-10 h-10 p-2 rounded-xl bg-blue-50 text-blue-600" />
            <div>
              <h2 className="text-3xl font-display font-bold tracking-tight text-black leading-none drop-shadow-[2px_2px_0_#ef4444]" style={{textShadow: "2px 2px 0px #fff"}}>ISMS Initialization!</h2>
              <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1.5">Global Variables Setup</p>
            </div>
          </div>
          <div className="text-[10px] font-bold tracking-widest text-blue-500 bg-blue-50 px-3 py-1.5 rounded-full">STEP {step} OF 5</div>
        </div>

        <div className="p-8 flex-1 bg-slate-50/50">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-3 text-blue-600">
                <Building2 className="w-6 h-6" />
                <h3 className="text-lg font-display font-bold text-slate-800">Company Identity</h3>
              </div>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">Enter the official legal name of your organization. This will be automatically injected into all policies and the SoA.</p>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Company Name</label>
                <input
                  type="text"
                  autoFocus
                  value={data.companyName}
                  onChange={(e) => setData({ ...data, companyName: e.target.value })}
                  placeholder="e.g. Acme Corporation Ltd."
                  className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-3 text-blue-600">
                <User className="w-6 h-6" />
                <h3 className="text-lg font-display font-bold text-slate-800">Security Leadership</h3>
              </div>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">Who is responsible for the ISMS? (e.g. CISO, Security Officer). This sets the Document Owner.</p>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">CISO / Security Officer Name</label>
                <input
                  type="text"
                  autoFocus
                  value={data.cisoName}
                  onChange={(e) => setData({ ...data, cisoName: e.target.value })}
                  placeholder="e.g. Jane Doe"
                  className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-3 text-blue-600">
                <MapPin className="w-6 h-6" />
                <h3 className="text-lg font-display font-bold text-slate-800">Headquarters Address</h3>
              </div>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">This sets the organizational boundaries in the ISMS Scope Document (Clause 4.3).</p>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Primary Location</label>
                <textarea
                  autoFocus
                  value={data.companyAddress}
                  onChange={(e) => setData({ ...data, companyAddress: e.target.value })}
                  placeholder="e.g. 123 Secure Blvd, Tech City, Country"
                  rows={3}
                  className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm resize-none"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-3 text-blue-600">
                <Calendar className="w-6 h-6" />
                <h3 className="text-lg font-display font-bold text-slate-800">Implementation Year</h3>
              </div>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">What year are you implementing the ISMS? This populates headers and version dates.</p>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">ISMS Year</label>
                <input
                  type="text"
                  autoFocus
                  value={data.ismsYear}
                  onChange={(e) => setData({ ...data, ismsYear: e.target.value })}
                  placeholder="e.g. 2024"
                  className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-3 text-blue-600">
                <Upload className="w-6 h-6" />
                <h3 className="text-lg font-display font-bold text-slate-800">Corporate Letterhead</h3>
              </div>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">Upload a company logo to automatically brand your exported PDFs.</p>
              <div className="border-2 border-dashed border-slate-300/80 rounded-2xl p-8 flex flex-col items-center justify-center bg-white hover:bg-slate-50 hover:border-blue-400 transition-all cursor-pointer relative group">
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/svg+xml"
                  onChange={handleLogoUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {logoBase64 ? (
                  <img src={logoBase64} alt="Company Logo" className="max-h-24 object-contain mb-2" />
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-slate-400 mb-2" />
                    <span className="text-sm font-bold text-slate-600">Click or drag image here</span>
                  </>
                )}
                <span className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest">PNG, JPG up to 1MB</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-5 border-t border-slate-100 bg-white flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={handlePrev}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> BACK
            </button>
          ) : (
            <div></div>
          )}
          
          {step < 5 ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shadow-slate-900/10"
            >
              NEXT STEP <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shadow-blue-600/20"
            >
              FINISH INITIALIZATION <ShieldCheck className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
