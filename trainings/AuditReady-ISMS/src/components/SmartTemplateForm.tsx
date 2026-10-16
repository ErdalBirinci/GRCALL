import React, { useState, useEffect } from 'react';
import { FileText, Edit3 } from 'lucide-react';
import { templates } from '../data/templates';

interface SmartTemplateFormProps {
  onTemplateChange: (templateText: string, documentType: string) => void;
  onValuesChange: (values: Record<string, string>) => void;
}

export function SmartTemplateForm({ onTemplateChange, onValuesChange }: SmartTemplateFormProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('Information Security Policy');
  const [placeholders, setPlaceholders] = useState<string[]>([]);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const templateContent = templates[selectedTemplate];
    if (templateContent) {
      // Extract all placeholders matching {{Variable Name}}
      const regex = /\{\{([^}]+)\}\}/g;
      const matches = Array.from(templateContent.matchAll(regex)).map(m => m[1]);
      
      // Get unique placeholders
      const uniquePlaceholders = Array.from(new Set(matches));
      setPlaceholders(uniquePlaceholders);
      
      // Initialize form values
      const newValues: Record<string, string> = {};
      uniquePlaceholders.forEach(p => {
        newValues[p] = formValues[p] || ''; // Preserve existing values if they share placeholder names
      });
      setFormValues(newValues);
      
      onTemplateChange(templateContent, selectedTemplate);
      onValuesChange(newValues);
    }
  }, [selectedTemplate]);

  const handleInputChange = (placeholder: string, value: string) => {
    const updatedValues = { ...formValues, [placeholder]: value };
    setFormValues(updatedValues);
    onValuesChange(updatedValues); // Trigger real-time update
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="documentType" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <FileText className="w-3 h-3 text-slate-400" />
          Select Template
        </label>
        <select
          id="documentType"
          value={selectedTemplate}
          onChange={(e) => setSelectedTemplate(e.target.value)}
          className="w-full px-2.5 py-1.5 border border-slate-200 bg-slate-50 rounded text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        >
          {Object.keys(templates).map((doc) => (
            <option key={doc} value={doc}>
              {doc}
            </option>
          ))}
        </select>
      </div>

      <div className="pt-2 border-t border-slate-100">
        <h3 className="text-xs font-bold text-slate-700 uppercase mb-3 flex items-center gap-1.5">
          <Edit3 className="w-3.5 h-3.5 text-blue-500" />
          Template Variables
        </h3>
        
        {placeholders.length === 0 ? (
          <p className="text-[10px] text-slate-500 italic">No variables found in this template.</p>
        ) : (
          <div className="space-y-3">
            {placeholders.map((placeholder) => (
              <div key={placeholder}>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  {placeholder}
                </label>
                <input
                  type="text"
                  placeholder={`Enter ${placeholder}`}
                  value={formValues[placeholder] || ''}
                  onChange={(e) => handleInputChange(placeholder, e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-200 bg-slate-50 rounded text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
