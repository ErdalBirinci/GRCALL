import React, { useState } from "react";
import { X, Book, Lock, ChevronRight, FileText } from "lucide-react";
import { policyLibrary, PolicyDocument } from "../policies";
import { audio } from "../audio";

interface Props {
  unlockedPolicies: string[];
  onClose: () => void;
}

export function PolicyLibraryModal({ unlockedPolicies, onClose }: Props) {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyDocument | null>(
    null,
  );

  const policies = Object.values(policyLibrary);

  const handleSelect = (policy: PolicyDocument) => {
    if (unlockedPolicies.includes(policy.id)) {
      audio.playClick();
      setSelectedPolicy(policy);
    } else {
      audio.playError();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
          <div className="flex items-center gap-3">
            <Book className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-heading font-extrabold text-gray-900 tracking-widest uppercase">
              Corporate Policy Library
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto">
            <div className="p-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                Available Documents
              </p>
              <div className="space-y-2">
                {policies.map((policy) => {
                  const isUnlocked = unlockedPolicies.includes(policy.id);
                  const isSelected = selectedPolicy?.id === policy.id;

                  return (
                    <button
                      key={policy.id}
                      onClick={() => handleSelect(policy)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        isSelected
                          ? "bg-teal-50 border-teal-200 shadow-sm"
                          : isUnlocked
                            ? "bg-white border-gray-200 hover:border-teal-300 hover:shadow-sm"
                            : "bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${isSelected ? "text-teal-600" : "text-gray-500"}`}
                        >
                          {policy.category}
                        </span>
                        {!isUnlocked && (
                          <Lock className="w-3 h-3 text-gray-400" />
                        )}
                      </div>
                      <h4
                        className={`text-sm font-semibold leading-tight ${isSelected ? "text-teal-900" : "text-gray-800"}`}
                      >
                        {policy.title}
                      </h4>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-2/3 bg-white overflow-y-auto p-8 relative">
            {selectedPolicy ? (
              <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="mb-8 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-4 h-4 text-teal-600" />
                    <span className="text-xs font-bold text-teal-600 tracking-widest uppercase">
                      Internal Document
                    </span>
                  </div>
                  <h1 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                    {selectedPolicy.title}
                  </h1>
                  <p className="text-sm font-medium text-gray-600 bg-gray-50 p-4 rounded-lg border border-gray-100">
                    {selectedPolicy.summary}
                  </p>
                </div>
                <div className="prose prose-sm prose-teal max-w-none">
                  {selectedPolicy.content.split("\n").map((paragraph, i) => {
                    if (paragraph.trim() === "") return <br key={i} />;
                    if (paragraph.match(/^\d\./)) {
                      return (
                        <h3
                          key={i}
                          className="text-lg font-bold text-gray-800 mt-6 mb-2"
                        >
                          {paragraph}
                        </h3>
                      );
                    }
                    if (paragraph.startsWith("- ")) {
                      return (
                        <li key={i} className="text-gray-600 ml-4">
                          {paragraph.substring(2)}
                        </li>
                      );
                    }
                    return (
                      <p key={i} className="text-gray-600 leading-relaxed mb-4">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center px-8 opacity-50">
                <Book className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-bold text-gray-500 mb-2">
                  No Document Selected
                </h3>
                <p className="text-sm text-gray-400 max-w-sm">
                  Select a policy from the sidebar to read its contents.
                  Policies are unlocked as you make relevant decisions in the
                  simulation.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
