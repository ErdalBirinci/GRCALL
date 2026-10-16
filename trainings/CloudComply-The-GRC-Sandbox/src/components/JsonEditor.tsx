import React, { useState } from 'react';
import { Code, Play, CheckCircle, XCircle } from 'lucide-react';

interface JsonEditorProps {
  title?: string;
  onDeploy: (json: string) => { success: boolean; hint?: string; message?: string };
  initialJson: string;
}

export function JsonEditor({ title = 'Policy Editor', onDeploy, initialJson }: JsonEditorProps) {
  const [json, setJson] = useState(initialJson);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  React.useEffect(() => {
    setJson(initialJson);
    setError(null);
    setHint(null);
    setSuccess(false);
  }, [initialJson]);

  const handleDeploy = () => {
    setError(null);
    setSuccess(false);
    setHint(null);
    
    try {
      const parsed = JSON.parse(json);
      // Valid JSON
      const result = onDeploy(json);
      if (result.success) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(result.message || 'Validation failed');
        setHint(result.hint || null);
      }
    } catch (e: any) {
      setError('Invalid JSON syntax');
      setHint('Check for missing quotes or commas.');
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl border border-slate-800 shadow-sm overflow-hidden font-mono text-sm" role="region" aria-label="JSON Configuration Editor">
      <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{title}</span>
        </div>
        <button 
          onClick={handleDeploy}
          className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-bold transition-colors"
        >
          <Play className="w-3.5 h-3.5" />
          DEPLOY
        </button>
      </div>
      
      <div className="flex-1 relative">
        <textarea aria-label="Edit JSON Configuration"
          value={json}
          onChange={(e) => {
            setJson(e.target.value);
            setError(null);
            setSuccess(false);
          }}
          className="absolute inset-0 w-full h-full bg-slate-900 text-slate-600 p-4 resize-none outline-none focus:ring-1 focus:ring-blue-500/50 leading-relaxed font-mono text-[13px] selection:bg-blue-900"
          spellCheck="false"
        />
      </div>

      {(error || success) && (
        <div className={`px-4 py-3 border-t flex flex-col gap-1 ${error ? 'bg-rose-950/50 border-rose-900/50 text-rose-400' : 'bg-emerald-950/50 border-emerald-900/50 text-emerald-400'}`}>
          <div className="flex items-center gap-2 text-xs font-bold">
            {error ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
            {error || 'Policy deployed successfully.'}
          </div>
          {hint && (
            <div className="pl-6 text-[11px] text-rose-300/80 font-medium leading-relaxed">
              💡 Hint: {hint}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
