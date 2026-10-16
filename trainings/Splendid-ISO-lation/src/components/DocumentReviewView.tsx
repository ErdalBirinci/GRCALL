import React, { useEffect } from "react";
import { useDocumentReview } from "../hooks/useDocumentReview";
import { useGameContext } from "../GameContext";
import { FileText, ArrowRight, BookmarkPlus } from "lucide-react";
import { playSound } from "../utils/audio";

export default function DocumentReviewView() {
  const { currentDocument, nextDocument, isComplete, getRemainingCount } =
    useDocumentReview();
  const { addEvidence, addNote, addTimeMinutes } = useGameContext();

  useEffect(() => {
    if (currentDocument) {
      playSound("blip");
    }
  }, [currentDocument?.id]);

  if (!currentDocument)
    return (
      <div className="p-8 text-center text-black font-comic text-xl animate-pulse bg-white comic-border comic-shadow">
        Loading target documentation...
      </div>
    );

  if (isComplete) {
    return (
      <div className="p-8 text-center bg-cyan-100 comic-border comic-shadow font-comic">
        <h2 className="text-3xl font-bold text-black mb-4 uppercase tracking-widest bg-white inline-block px-2 border-2 border-black">
          Document Review Complete
        </h2>
        <p className="text-black text-xl bg-white p-2 border-2 border-black inline-block">
          All provided documentation has been analyzed.
        </p>
      </div>
    );
  }

  const handleCollectEvidence = () => {
    let severity = "conformity";
    if (currentDocument.hasFlaw) {
      const minorDocs = ["doc_1", "doc_2", "doc_4", "doc_6", "doc_7", "doc_9"];
      const majorDocs = ["doc_10", "doc_12", "doc_13", "doc_15"];
      if (minorDocs.includes(currentDocument.id)) severity = "minorNC";
      if (majorDocs.includes(currentDocument.id)) severity = "majorNC";
    }

    const timeTaken = Math.max(
      10,
      Math.floor(currentDocument.contentSnippet.length / 20),
    );

    addEvidence({
      title: `Doc Review: ${currentDocument.documentName}`,
      description: currentDocument.contentSnippet,
      type: "document",
      sourceId: currentDocument.id,
      correctClause: currentDocument.correctClause,
      correctSeverity: severity as any,
    });
    addNote(
      `Reviewed ${currentDocument.documentName} (${timeTaken} min). Saved to Evidence.`,
    );
    addTimeMinutes(timeTaken);
    nextDocument();
  };

  const handleSkip = () => {
    const timeTaken = Math.max(
      5,
      Math.floor(currentDocument.contentSnippet.length / 40),
    );
    addNote(
      `Skimmed ${currentDocument.documentName} without adding to evidence (${timeTaken} min).`,
    );
    addTimeMinutes(timeTaken);
    nextDocument();
  };

  return (
    <div className="bg-white comic-border comic-shadow overflow-hidden relative group font-comic">
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
        <FileText className="w-48 h-48 text-cyan-500" />
      </div>

      <div className="bg-cyan-400 px-6 py-4 flex items-center justify-between border-b-[3px] border-black relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-white p-1 comic-border">
            <FileText className="w-6 h-6 text-black" />
          </div>
          <h2 className="text-xl font-bold text-black uppercase tracking-widest">
            Document Analysis
          </h2>
        </div>
        <span className="px-3 py-1 bg-yellow-400 text-black text-sm font-bold border-2 border-black uppercase tracking-widest shadow-[2px_2px_0_0_#000]">
          {getRemainingCount()} Remaining
        </span>
      </div>

      <div className="p-8 relative z-10 bg-white" style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 2px, transparent 2px)', backgroundSize: '16px 16px' }}>
        <h3 className="text-3xl font-bold text-black mb-6 flex items-center gap-3 uppercase tracking-widest bg-white inline-block px-2 border-2 border-black">
          <span className="w-3 h-3 bg-red-500 comic-border animate-pulse inline-block"></span>
          {currentDocument.documentName}
        </h3>

        <div className="bg-yellow-50 comic-border p-6 mb-8 comic-shadow-sm">
          <p className="font-comic text-xl text-black leading-relaxed whitespace-pre-wrap">
            {currentDocument.contentSnippet}
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleCollectEvidence}
            className="flex-1 comic-button bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-4 text-xl uppercase tracking-widest transition-all flex items-center justify-center gap-3"
          >
            <BookmarkPlus className="w-6 h-6" />
            Add to Evidence Bag
          </button>
          <button
            onClick={handleSkip}
            className="flex-1 comic-button bg-white hover:bg-gray-100 text-black font-bold py-4 text-xl uppercase tracking-widest transition-all flex items-center justify-center gap-3"
          >
            Looks fine (Skip)
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
