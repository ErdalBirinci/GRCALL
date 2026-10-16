import React, { useState } from 'react';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';

interface ToolboxTalkModalProps {
  onClose: () => void;
}

export const ToolboxTalkSimulatorModal: React.FC<ToolboxTalkModalProps> = ({ onClose }) => {
  const [selectedTopic, setSelectedTopic] = useState('Forklift Safety & Pedestrian Walkways');
  const [attendees, setAttendees] = useState(12);
  const [hazardAddressed, setHazardAddressed] = useState('Blind corners in aisle 4 and speeding forklifts');
  const [controlChosen, setControlChosen] = useState('Installed convex mirrors, floor pedestrian walkways, and speed limiters');
  const [submitted, setSubmitted] = useState(false);

  const topics = [
    'Forklift Safety & Pedestrian Walkways',
    'Chemical Handling & SDS Verification',
    'Lockout/Tagout (LOTO) Maintenance Protocols',
    'Ergonomics & Heavy Lifting Techniques',
    'Emergency Evacuation & Assembly Points'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-2xl w-full p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white font-black w-10 h-10 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-red-600"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
          <div className="w-12 h-12 bg-amber-400 border-3 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-2xl">
            🗣️
          </div>
          <div>
            <h3 className="text-2xl font-black text-black">Toolbox Talk & Safety Briefing Builder</h3>
            <p className="text-xs font-bold text-gray-600">Clause 7.3 & 5.4 Daily Safety Communication</p>
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-black text-xs uppercase mb-1">Select Toolbox Talk Topic</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50 focus:outline-none"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-black text-xs uppercase mb-1">Number of Attendees</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={attendees}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
                />
              </div>
              <div>
                <label className="block font-black text-xs uppercase mb-1">Shift / Location</label>
                <input
                  type="text"
                  defaultValue="Morning Shift - Plant A Assembly"
                  className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
                />
              </div>
            </div>

            <div>
              <label className="block font-black text-xs uppercase mb-1">Key Hazard Discussed</label>
              <input
                type="text"
                value={hazardAddressed}
                onChange={(e) => setHazardAddressed(e.target.value)}
                className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
              />
            </div>

            <div>
              <label className="block font-black text-xs uppercase mb-1">Hierarchy of Control / Action Agreed</label>
              <textarea
                rows={3}
                value={controlChosen}
                onChange={(e) => setControlChosen(e.target.value)}
                className="w-full p-3 border-3 border-black rounded-xl font-bold bg-amber-50"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-amber-400 hover:bg-amber-500 font-black text-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-4 active:translate-x-1 active:translate-y-1"
            >
              Generate & Record Toolbox Talk Log 📋
            </button>
          </form>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-20 h-20 bg-emerald-400 border-4 border-black rounded-2xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-4xl mx-auto">
              ✅
            </div>
            <h4 className="text-2xl font-black text-black">Toolbox Talk Successfully Recorded!</h4>
            <div className="bg-amber-50 border-3 border-black p-4 rounded-xl text-left font-bold text-sm space-y-2">
              <p>🗣️ <strong>Topic:</strong> {selectedTopic}</p>
              <p>👥 <strong>Attendees Signed:</strong> {attendees} Workers</p>
              <p>⚠️ <strong>Hazard:</strong> {hazardAddressed}</p>
              <p>🛡️ <strong>Control:</strong> {controlChosen}</p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-3 bg-black text-amber-400 font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              Create Another Talk
            </button>
          </div>
        )}

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-200 text-black font-black border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-300"
          >
            Close Simulator
          </button>
        </div>
      </div>
    </div>
  );
};
