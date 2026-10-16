import React, { useRef } from 'react';
import { BrandingContext } from '../types';
import { Upload, Image as ImageIcon, Type, Baseline, Palette } from 'lucide-react';

interface BrandingFormProps {
  branding: BrandingContext;
  onChange: (branding: BrandingContext) => void;
}

export function BrandingForm({ branding, onChange }: BrandingFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...branding, logoBase64: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ ...branding, [name]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <ImageIcon className="w-3 h-3 text-slate-400" />
          Company Logo
        </label>
        <div className="flex items-center gap-3">
          {branding.logoBase64 ? (
            <div className="relative group">
              <img src={branding.logoBase64} alt="Company Logo" className="h-10 object-contain border border-slate-200 bg-white rounded p-1" />
              <button 
                onClick={() => onChange({ ...branding, logoBase64: null })}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
              >
                &times;
              </button>
            </div>
          ) : (
            <div className="h-10 w-24 border border-dashed border-slate-300 bg-slate-50 rounded flex items-center justify-center text-xs text-slate-400">
              No Logo
            </div>
          )}
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded hover:bg-slate-50 flex items-center gap-1 shadow-sm transition-colors"
          >
            <Upload className="w-3 h-3" />
            Upload Image
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleLogoUpload} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      </div>

      <div>
        <label htmlFor="headerText" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <Type className="w-3 h-3 text-slate-400" />
          Header Text
        </label>
        <input
          id="headerText"
          name="headerText"
          type="text"
          placeholder="e.g. STRICTLY CONFIDENTIAL - INTERNAL USE ONLY"
          value={branding.headerText}
          onChange={handleTextChange}
          className="w-full px-2.5 py-1.5 border border-slate-200 bg-slate-50 rounded text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        />
      </div>

      <div>
        <label htmlFor="footerText" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <Baseline className="w-3 h-3 text-slate-400" />
          Footer Text
        </label>
        <input
          id="footerText"
          name="footerText"
          type="text"
          placeholder="e.g. Acme Corp ISMS Documentation - Uncontrolled when printed"
          value={branding.footerText}
          onChange={handleTextChange}
          className="w-full px-2.5 py-1.5 border border-slate-200 bg-slate-50 rounded text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        />
      </div>

      <div>
        <label htmlFor="primaryColor" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <Palette className="w-3 h-3 text-slate-400" />
          Primary Theme Color
        </label>
        <div className="flex items-center gap-2">
          <input
            id="primaryColor"
            name="primaryColor"
            type="color"
            value={branding.primaryColor}
            onChange={handleTextChange}
            className="w-8 h-8 rounded cursor-pointer border-0 p-0"
          />
          <span className="text-xs font-mono text-slate-500 uppercase">{branding.primaryColor}</span>
        </div>
      </div>
    </div>
  );
}
