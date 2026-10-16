import { useState, useEffect } from "react";
import documentsData from "../data/documents.json";

export interface DocumentOption {
  id: string;
  text: string;
  action: "conformity" | "minorNC" | "majorNC";
}

export interface DocumentTask {
  id: string;
  documentName: string;
  contentSnippet: string;
  correctClause: string;
  hasFlaw: boolean;
  flawDescription: string;
  playerOptions: DocumentOption[];
}

export function useDocumentReview() {
  const [documents, setDocuments] = useState<DocumentTask[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Initialize and randomize documents on load
  useEffect(() => {
    const shuffled = [...documentsData].sort(() => 0.5 - Math.random());
    setDocuments(shuffled as DocumentTask[]);
  }, []);

  const currentDocument = documents[currentIndex] || null;

  const nextDocument = () => {
    if (currentIndex < documents.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const getRemainingCount = () => documents.length - currentIndex;

  const isComplete =
    documents.length > 0 && currentIndex >= documents.length - 1;

  return {
    documents,
    currentDocument,
    currentIndex,
    nextDocument,
    getRemainingCount,
    isComplete,
  };
}
