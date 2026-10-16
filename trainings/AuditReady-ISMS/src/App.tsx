import { motion, AnimatePresence } from "motion/react";
import React, { useState, useMemo, useEffect } from 'react';
import { SmartTemplateForm } from './components/SmartTemplateForm';
import { DocumentViewer } from './components/DocumentViewer';
import { BrandingForm } from './components/BrandingForm';
import { SoaTable } from './components/SoaTable';
import { RiskEngine } from './components/RiskEngine';
import { AuditDashboard } from './components/AuditDashboard';
import { Reminders } from './components/Reminders';
import { IsoStandard } from './components/IsoStandard';
import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { SetupWizard } from './components/SetupWizard';
import { CapaTracker } from './components/CapaTracker';
import { TrainingRecords } from './components/TrainingRecords';
import { ManagementReview } from './components/ManagementReview';
import { Glossary } from './components/Glossary';
import { InternalAudit } from './components/InternalAudit';
import { IncidentManagement } from './components/IncidentManagement';
import { EvidenceRepository } from './components/EvidenceRepository';
import { GlobalSearch } from './components/GlobalSearch';
import { PolicyHierarchy } from './components/PolicyHierarchy';
import { BrandingContext, OnboardingData } from './types';
import { 
  Shield,
  CheckCircle2,
  AlertCircle, 
  Settings, 
  LayoutTemplate, 
  Table, 
  ShieldAlert, 
  FolderArchive,
  Activity,
  GraduationCap,
  LayoutDashboard,
  Users,
  Network,
  FileText,
  BookOpen
, Book, ClipboardCheck, AlertTriangle} from 'lucide-react';

type Route = 'dashboard' | 'settings' | 'policies' | 'risk' | 'soa' | 'capa' | 'training' | 'mr' | 'internal-audit' | 'incident-management' | 'evidence' | 'glossary' | 'standard';


const routeColors: Record<string, { bg: string, text: string, border: string, glow: string }> = {
  dashboard: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/50', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.15)]' },
  policies: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/50', glow: 'shadow-[0_0_15px_rgba(99,102,241,0.15)]' },
  risk: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/50', glow: 'shadow-[0_0_15px_rgba(245,158,11,0.15)]' },
  soa: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/50', glow: 'shadow-[0_0_15px_rgba(168,85,247,0.15)]' },
  capa: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/50', glow: 'shadow-[0_0_15px_rgba(244,63,94,0.15)]' },
  training: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/50', glow: 'shadow-[0_0_15px_rgba(6,182,212,0.15)]' },
  mr: { bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/50', glow: 'shadow-[0_0_15px_rgba(20,184,166,0.15)]' },
  settings: { bg: 'bg-slate-500/10', text: 'text-slate-300', border: 'border-slate-500/50', glow: 'shadow-[0_0_15px_rgba(148,163,184,0.15)]' },
  glossary: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/50', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.15)]' }
};

export default function App() {
  const [rawTemplate, setRawTemplate] = useState<string>('');
  const [templateValues, setTemplateValues] = useState<Record<string, string>>({});
  const [currentDocType, setCurrentDocType] = useState<string>('Information Security Policy');
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  
  const [currentRoute, setCurrentRoute] = useState<Route>('dashboard');
  const [policyView, setPolicyView] = useState<'editor' | 'hierarchy'>('editor');
  
  const [branding, setBranding] = useState<BrandingContext>({
    logoBase64: null,
    headerText: 'STRICTLY CONFIDENTIAL - INTERNAL USE ONLY',
    footerText: 'ISMS Documentation - Uncontrolled when printed',
    primaryColor: '#0f172a', // slate-900
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem('isms_tour_completed');
    if (!hasSeenTour) {
      setTimeout(() => {
        const driverObj = driver({
          showProgress: true,
          steps: [
            { element: '#tour-dashboard', popover: { title: 'Audit Dashboard', description: 'View your overall ISMS compliance status and metrics here.' } },
            { element: '#tour-settings', popover: { title: 'Global Settings', description: 'Configure your company details and global variables used across templates here.' } },
            { element: '#tour-policies', popover: { title: 'Policies & Procedures', description: 'Generate and manage your ISO 27001 policies using smart templates.' } },
            { element: '#tour-risk', popover: { title: 'Risk Management', description: 'Identify, assess, and treat risks in your organization.' } },
            { element: '#tour-soa', popover: { title: 'Statement of Applicability', description: 'Track your Annex A controls implementation.' } },
            { element: '#tour-capa', popover: { title: 'CAPA Tracker', description: 'Manage your corrective and preventive actions.' } },
            { element: '#tour-global-search', popover: { title: 'Global Search', description: 'Quickly find policies, controls, or sections across your ISMS.' } },
            { element: '#tour-reminders', popover: { title: 'Reminders', description: 'Stay on top of overdue tasks, CAPAs, and training records.' } },
            { element: '#tour-standard', popover: { title: 'ISO 27001 Standard', description: 'View the full ISO 27001:2022 clauses and Annex A controls in English.' } },
          ],
          onDestroyStarted: () => {
            if (!driverObj.hasNextStep() || confirm('Are you sure you want to skip the tour?')) {
              localStorage.setItem('isms_tour_completed', 'true');
              driverObj.destroy();
            }
          },
        });
        driverObj.drive();
      }, 1000);
    }
  }, []);


  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('isms_onboarding_data');
    if (saved) {
      setOnboardingData(JSON.parse(saved));
    } else {
      setOnboardingData({
        companyName: '',
        cisoName: '',
        companyAddress: '',
        ismsYear: new Date().getFullYear().toString(),
        isWizardCompleted: false
      });
    }
  }, []);


  // Load document editor state
  useEffect(() => {
    const savedTemplate = localStorage.getItem('isms_rawTemplate');
    if (savedTemplate) setRawTemplate(savedTemplate);

    const savedValues = localStorage.getItem('isms_templateValues');
    if (savedValues) setTemplateValues(JSON.parse(savedValues));

    const savedDocType = localStorage.getItem('isms_currentDocType');
    if (savedDocType) setCurrentDocType(savedDocType);
  }, []);

  // Auto-save document editor state periodically
  useEffect(() => {
    const intervalId = setInterval(() => {
      localStorage.setItem('isms_rawTemplate', rawTemplate);
      localStorage.setItem('isms_templateValues', JSON.stringify(templateValues));
      localStorage.setItem('isms_currentDocType', currentDocType);
    }, 5000); // Autosave every 5 seconds

    return () => clearInterval(intervalId);
  }, [rawTemplate, templateValues, currentDocType]);

  const handleWizardComplete = (data: OnboardingData, logo: string | null) => {
    setOnboardingData(data);
    localStorage.setItem('isms_onboarding_data', JSON.stringify(data));
    if (logo) {
      setBranding(prev => ({ ...prev, logoBase64: logo }));
    }
  };

  // Calculate the compiled markdown document in real-time
  const compiledDocument = useMemo(() => {
    let result = rawTemplate;
    if (!result) return '';
    
    if (onboardingData?.isWizardCompleted) {
      result = result.replace(/\{\{COMPANY_NAME\}\}/g, onboardingData.companyName || '{{COMPANY_NAME}}');
      result = result.replace(/\{\{CISO_NAME\}\}/g, onboardingData.cisoName || '{{CISO_NAME}}');
      result = result.replace(/\{\{HEADQUARTERS_ADDRESS\}\}/g, onboardingData.companyAddress || '{{HEADQUARTERS_ADDRESS}}');
      result = result.replace(/\{\{ISMS_YEAR\}\}/g, onboardingData.ismsYear || '{{ISMS_YEAR}}');
    }
    
    Object.entries(templateValues).forEach(([key, value]) => {
      // Create a global regex to replace all instances of {{Variable Name}}
      // If the user hasn't provided a value, we leave the placeholder visible for clarity
      const replacement = value && value.trim() !== '' ? value : `{{${key}}}`;
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
      result = result.replace(regex, replacement);
    });
    return result;
  }, [rawTemplate, templateValues, onboardingData]);

  // For manual edits coming back from DocumentViewer
  const handleUpdateText = (newText: string) => {
    setRawTemplate(newText);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Global Settings', icon: Settings },
    { id: 'policies', label: '1. Policies & Procedures', icon: LayoutTemplate },
    { id: 'risk', label: '2. Risk Management', icon: ShieldAlert },
    { id: 'soa', label: '3. Annex A / SoA', icon: Table },
    { id: 'capa', label: '4. Audits & CAPA', icon: Activity },
    { id: 'training', label: '5. Training Records', icon: GraduationCap },
    { id: 'mr', label: '6. Management Review', icon: Users },
    { id: 'internal-audit', label: '7. Internal Audit', icon: ClipboardCheck },
    { id: 'incident-management', label: '8. Incident Management', icon: AlertTriangle },
    { id: 'evidence', label: '9. Evidence Repository', icon: FolderArchive },
    { id: 'glossary', label: 'Glossary of Terms', icon: BookOpen },
    { id: 'standard', label: 'ISO 27001 Standard', icon: Book },
  ];

  return (
    <div className="h-screen flex bg-slate-100 font-sans overflow-hidden">
      {onboardingData && !onboardingData.isWizardCompleted && (
        <SetupWizard onComplete={handleWizardComplete} />
      )}
      
      {/* Sidebar */}
      <aside className="w-64 flex flex-col shrink-0 z-20 relative comic-halftone-blue bg-blue-600">
        
        
        <div className="p-5 border-b-4 border-black flex items-center gap-3 relative z-10 bg-white/10">
          <div className="w-10 h-10 rounded-lg bg-yellow-400 border-[3px] border-black flex items-center justify-center comic-burst shadow-[2px_2px_0px_#000]">
            <Shield className="w-5 h-5 text-black stroke-[3px]" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-white tracking-widest leading-none drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" style={{textShadow: "2px 2px 0px #000"}}>AuditReady</h1>
            <p className="text-[10px] text-yellow-300 font-bold tracking-widest uppercase mt-1">ISMS System 27001</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1.5 relative z-10">
          {navItems.map((item) => {
            const isActive = currentRoute === item.id;
            const colors = routeColors[item.id] || routeColors.settings;
            return (
            <button
              id={`tour-${item.id}`}
              key={item.id}
              onClick={() => setCurrentRoute(item.id as Route)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden group
                ${isActive 
                  ? `${colors.bg} ${colors.text} ${colors.border} ${colors.glow} border` 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'}`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className={`absolute left-0 top-0 bottom-0 w-1 ${colors.bg.replace('/10', '')} rounded-r`}
                />
              )}
              <item.icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? colors.text : 'text-slate-500 group-hover:scale-110'}`} />
              <span className="relative z-10">{item.label}</span>
            </button>
            );
          })}
</nav>

        <div className="p-5 border-t border-slate-800/60 relative z-10 bg-slate-950/50 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2 text-slate-400 font-semibold uppercase tracking-widest text-[9px]">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Local Sandbox
          </div>
          <p className="text-[10px] leading-relaxed text-slate-500">
            Processing locally. No data leaves your browser.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(#cbd5e1_2px,transparent_2px)] [background-size:20px_20px] relative">

        
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 flex items-center justify-between shrink-0 shadow-sm z-10 sticky top-0">
          <div className="flex-1 flex items-center">
            <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center gap-2">
              {navItems.find(n => n.id === currentRoute)?.label}
            </h2>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div id="tour-global-search"><GlobalSearch onNavigate={(route) => setCurrentRoute(route as Route)} /></div>
          </div>

          <div className="flex-1 flex items-center justify-end gap-4">
            <div id="tour-reminders"><Reminders /></div>
            {onboardingData?.companyName && (
              <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-semibold text-slate-900">{onboardingData.companyName}</div>
                  <div className="text-[10px] text-slate-500 font-medium">Active Workspace</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center border border-blue-200 text-blue-700 font-bold text-xs shrink-0">
                  {onboardingData.companyName.charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </header>
        
        <main className="flex-1 overflow-hidden relative p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
          {currentRoute === 'dashboard' && (
            <AuditDashboard branding={branding} />
          )}

          {currentRoute === 'settings' && (
            <div className="h-full overflow-auto flex gap-5 max-w-4xl mx-auto">
              <div className="flex-1 bg-white/80 backdrop-blur-sm border border-slate-200/60 p-6 rounded-xl shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-5 border-b border-slate-100 pb-3">Global Variables</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Company Name</label>
                    <input 
                      type="text" 
                      value={onboardingData?.companyName || ''} 
                      onChange={e => setOnboardingData(prev => prev ? { ...prev, companyName: e.target.value } : null)}
                      className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200/80 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-blue-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Security Officer</label>
                    <input 
                      type="text" 
                      value={onboardingData?.cisoName || ''} 
                      onChange={e => setOnboardingData(prev => prev ? { ...prev, cisoName: e.target.value } : null)}
                      className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200/80 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-blue-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Company Address</label>
                    <textarea 
                      value={onboardingData?.companyAddress || ''} 
                      onChange={e => setOnboardingData(prev => prev ? { ...prev, companyAddress: e.target.value } : null)}
                      className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200/80 rounded-lg text-sm focus:outline-none focus:bg-white focus:border-blue-400 transition-all"
                      rows={2}
                    />
                  </div>
                  <button 
                    onClick={() => {
                      if (onboardingData) {
                        localStorage.setItem('isms_onboarding_data', JSON.stringify(onboardingData));
                        showToast('Settings saved locally!');
                      }
                    }}
                    className="mt-4 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md active:scale-95 w-full"
                  >
                    SAVE VARIABLES
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-white/80 backdrop-blur-sm border border-slate-200/60 p-6 rounded-xl shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-5 border-b border-slate-100 pb-3">Letterhead Branding</h3>
                <BrandingForm branding={branding} onChange={setBranding} />
              </div>
            </div>
          )}

          {currentRoute === 'policies' && (
            <div className="flex flex-col gap-4 h-full">
              <div className="flex items-center gap-2 bg-slate-200/50 p-1 rounded-lg self-start">
                <button
                  onClick={() => setPolicyView('editor')}
                  className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${policyView === 'editor' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <FileText className="w-4 h-4" />
                  Document Editor
                </button>
                <button
                  onClick={() => setPolicyView('hierarchy')}
                  className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${policyView === 'hierarchy' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Network className="w-4 h-4" />
                  Hierarchy Map
                </button>
              </div>

              {policyView === 'editor' ? (
                <div className="flex gap-5 h-full flex-1 overflow-hidden">
                  <div className="w-80 flex-shrink-0 bg-white/80 backdrop-blur-sm border border-slate-200/60 p-5 rounded-xl shadow-sm overflow-auto">
                    <div className="mb-4">
                      <h2 className="text-sm font-bold text-slate-700 uppercase">Smart Engine</h2>
                      <p className="text-[10px] text-slate-500 mt-1">Local real-time template processing.</p>
                    </div>
                    <SmartTemplateForm 
                      onTemplateChange={(template, docType) => {
                        setRawTemplate(template);
                        setCurrentDocType(docType);
                      }}
                      onValuesChange={setTemplateValues}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <DocumentViewer 
                      documentText={compiledDocument} 
                      documentType={currentDocType} 
                      branding={branding}
                      onUpdateText={handleUpdateText}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
                  <PolicyHierarchy />
                </div>
              )}
            </div>
          )}

          {currentRoute === 'risk' && (
            <RiskEngine />
          )}

          {currentRoute === 'soa' && (
            <SoaTable branding={branding} />
          )}

          {currentRoute === 'capa' && (
            <CapaTracker branding={branding} onboardingData={onboardingData} />
          )}

          {currentRoute === 'training' && (
            <TrainingRecords branding={branding} onboardingData={onboardingData} />
          )}

          {currentRoute === 'mr' && (
            <ManagementReview branding={branding} onboardingData={onboardingData} />
          )}
          {currentRoute === 'internal-audit' && (
            <InternalAudit branding={branding} onboardingData={onboardingData} />
          )}
          {currentRoute === 'incident-management' && (
            <IncidentManagement branding={branding} onboardingData={onboardingData} />
          )}
          {currentRoute === 'evidence' && (
            <EvidenceRepository branding={branding} onboardingData={onboardingData} />
          )}
          {currentRoute === 'glossary' && (
            <Glossary />
          )}
          {currentRoute === 'standard' && (
            <IsoStandard />
          )}

        
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

