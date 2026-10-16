import React, { useState } from 'react';
import { Edit3, Save, Check } from 'lucide-react';

export const NotesManager: React.FC = () => {
  const [note, setNote] = useState(localStorage.getItem('iso_study_notes') || 'Key Takeaways:\n- Always prioritize Clause 5 Leadership.\n- Keep risk registers updated under Clause 6.\n- Maintain zero retaliation for whistleblowers.');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('iso_study_notes', note);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600">
          <Edit3 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Personal Study Notes & Key Takeaways</h3>
          <p className="text-sm text-slate-600">Jot down notes during your training session.</p>
        </div>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={5}
        className="w-full p-3 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-3"
      />

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition"
      >
        {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
        {saved ? 'Notes Saved!' : 'Save Notes'}
      </button>
    </div>
  );
};
