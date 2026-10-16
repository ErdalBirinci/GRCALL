import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Download, Copy, Printer, CheckCircle2, FileEdit, Eye, History, Save, RotateCcw, GitCompare } from 'lucide-react';
import { diffWordsWithSpace } from 'diff';
import { BrandingContext } from '../types';
import { TiptapEditor } from './TiptapEditor';
import { DocumentApprovalWorkflow } from './DocumentApprovalWorkflow';


interface DocumentVersion {
  id: string;
  timestamp: number;
  type: string;
  content: string;
}

interface DocumentViewerProps {
  documentText: string | null;
  documentType: string | null;
  branding: BrandingContext;
  onUpdateText: (text: string) => void;
}

export function DocumentViewer({ documentText, documentType, branding, onUpdateText }: DocumentViewerProps) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'edit' | 'diff'>('preview');
  const [isExporting, setIsExporting] = useState(false);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const pdfContainerRef = useRef<HTMLDivElement>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [versions, setVersions] = useState<DocumentVersion[]>([]);
  const [approvals, setApprovals] = useState<Record<string, {status: any, owner: string, approver: string}>>({});

  useEffect(() => {
    const saved = localStorage.getItem('isms_doc_approvals');
    if (saved) {
      setApprovals(JSON.parse(saved));
    }
  }, []);

  const handleUpdateApproval = (type: string, data: any) => {
    const newApprovals = { ...approvals, [type]: data };
    setApprovals(newApprovals);
    localStorage.setItem('isms_doc_approvals', JSON.stringify(newApprovals));
    
    // Also sync to isms_docStatuses for Dashboard to read if needed
    try {
        const savedStatuses = localStorage.getItem('isms_docStatuses') || '{}';
        const docStatuses = JSON.parse(savedStatuses);
        docStatuses[type] = data.status === 'Approved' ? 'Approved' : 'Draft';
        localStorage.setItem('isms_docStatuses', JSON.stringify(docStatuses));
    } catch (e) {}
  };


  useEffect(() => {
    const saved = localStorage.getItem('isms_doc_versions');
    if (saved) {
      setVersions(JSON.parse(saved));
    }
  }, []);

  const saveSnapshot = () => {
    if (!documentText || !documentType) return;
    const newVersion: DocumentVersion = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      type: documentType,
      content: documentText
    };
    const updated = [newVersion, ...versions];
    setVersions(updated);
    localStorage.setItem('isms_doc_versions', JSON.stringify(updated));
  };

  const revertToVersion = (content: string) => {
    onUpdateText(content);
  };


  if (!documentText) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center bg-white border border-slate-200/60 rounded-xl shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 shadow-sm">
          <svg className="w-6 h-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-sm font-bold text-slate-700 mb-1">NO DOCUMENT SELECTED</h3>
        <p className="text-xs">Select a template from the left panel to begin.</p>
      </div>
    );
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(documentText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };


  
  const generatePrintHTML = () => {
    const contentHtml = document.getElementById('pdf-content-wrapper')?.innerHTML || '';
    return `
        <!DOCTYPE html>
        <html>
          <head>
            <title>${documentType?.replace(/\s+/g, '_') || 'Document'}</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <script src="https://cdn.tailwindcss.com?plugins=typography"></script>
            <style>
              @page { margin: 20mm; }
              @media print {
                body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                .page-break { page-break-before: always; }
                .header-space { height: 100px; }
                .footer-space { height: 80px; }
                .header { position: fixed; top: 0; width: 100%; border-bottom: 2px solid ${branding.primaryColor || '#1e293b'}; padding-bottom: 20px; }
                .footer { position: fixed; bottom: 0; width: 100%; border-top: 1px solid #e2e8f0; padding-top: 15px; font-size: 10px; color: #64748b; text-align: center; }
              }
              body { font-family: 'Inter', sans-serif; }
              /* Also apply styling for screen so it looks good in iframe */
              .header { border-bottom: 2px solid ${branding.primaryColor || '#1e293b'}; padding-bottom: 20px; margin-bottom: 30px; }
              .footer { border-top: 1px solid #e2e8f0; padding-top: 15px; font-size: 10px; color: #64748b; text-align: center; margin-top: 50px;}
            </style>
          </head>
          <body class="bg-white">
            <div class="header" id="print-header">
              <div style="display: flex; justify-content: space-between; align-items: flex-end;">
                <div>
                  ${branding.logoBase64 ? `<img src="${branding.logoBase64}" alt="Logo" style="height: 40px; margin-bottom: 10px; object-fit: contain;" />` : ''}
                  <div style="font-size: 18px; font-weight: bold; color: ${branding.primaryColor || '#1e293b'};">${branding.headerText || 'Organization Name'}</div>
                </div>
                <div style="text-align: right; color: #64748b; font-size: 12px;">
                  <div>Document: ${documentType}</div>
                  <div>Date: ${new Date().toLocaleDateString()}</div>
                  <div>Status: ${approvals[documentType || '']?.status || 'Draft'}</div>
                </div>
              </div>
            </div>
            
            <table>
              <thead><tr><td><div class="header-space">&nbsp;</div></td></tr></thead>
              <tbody><tr><td>
                <div class="prose prose-slate max-w-none prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:text-sm prose-li:text-sm" style="color: #334155;">
                   ${contentHtml}
                </div>
              </td></tr></tbody>
              <tfoot><tr><td><div class="footer-space">&nbsp;</div></td></tr></tfoot>
            </table>
            
            <div class="footer" id="print-footer">
              CONFIDENTIAL - Internal Use Only. This document is property of ${branding.headerText || 'Organization Name'}.
              <br/>Generated from ISMS Compliance Platform
            </div>
          </body>
        </html>
      `;
  };

  const handlePrint = () => {
    const iframe = document.getElementById('print-preview-iframe') as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.print();
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full">
      <DocumentApprovalWorkflow 
        documentType={documentType}
        approvalData={documentType && approvals[documentType] ? approvals[documentType] : { status: 'Draft', owner: '', approver: '' }}
        onUpdateApproval={(data) => {
          if (documentType) handleUpdateApproval(documentType, data);
        }}
      />
      
      <div className="flex flex-col flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm overflow-hidden min-h-0">
        <div className="p-4 border-b border-slate-200/60 bg-white flex justify-between items-center shrink-0">
        <h2 className="text-base font-display font-bold text-slate-800 flex items-center gap-2 tracking-tight">
          {documentType}
        </h2>
        
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setViewMode('preview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold tracking-wide rounded-md transition-all ${viewMode === 'preview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Eye className="w-3 h-3" />
            PREVIEW
          </button>
          <button
            onClick={() => setViewMode('edit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold tracking-wide rounded-md transition-all ${viewMode === 'edit' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <FileEdit className="w-3 h-3" />
            WYSIWYG EDITOR
          </button>
          <button
            onClick={() => setViewMode('diff')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold tracking-wide rounded-md transition-all ${viewMode === 'diff' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <GitCompare className="w-3 h-3" />
            DIFF VIEW
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'COPIED' : 'COPY'}
          </button>
          <button
            onClick={() => setShowPrintPreview(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors shadow-sm shadow-indigo-500/20"
          >
            <Printer className="w-3.5 h-3.5" />
            PRINT PREVIEW
          </button>
          
          <div className="w-px h-6 bg-slate-200 mx-1"></div>
          
          <button
            onClick={() => setIsHistoryOpen(!isHistoryOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${isHistoryOpen ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <History className="w-3.5 h-3.5" />
            HISTORY
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden relative flex bg-slate-50">
        <div className="flex-1 overflow-hidden relative flex flex-col p-4">
          {viewMode === 'edit' ? (
          <div className="h-full flex flex-col shadow-sm">
             <TiptapEditor content={documentText} onChange={onUpdateText} />
          </div>
        ) : viewMode === 'diff' ? (
          <div className="flex-1 overflow-y-auto px-4 py-8 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-12 sm:p-16 md:p-20 rounded shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-200/60 w-full max-w-[210mm] min-h-[297mm]"
            >
              <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                {(() => {
                  const lastSavedVersion = versions.find(v => v.type === documentType);
                  if (!lastSavedVersion) {
                    return <div className="text-slate-500 text-center italic mt-10">No previously saved version found to compare against.</div>;
                  }
                  const diff = diffWordsWithSpace(lastSavedVersion.content, documentText);
                  return diff.map((part, index) => {
                    const color = part.added ? 'bg-emerald-100 text-emerald-800 rounded px-0.5' : part.removed ? 'bg-red-100 text-red-800 line-through rounded px-0.5 opacity-70' : 'text-slate-700';
                    return <span key={index} className={color}>{part.value}</span>;
                  });
                })()}
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4 py-8 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-12 sm:p-16 md:p-20 rounded shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-200/60 w-full max-w-[210mm] min-h-[297mm]"
            >
              <div className="prose prose-slate prose-sm prose-headings:font-display prose-headings:font-bold prose-h1:tracking-tight prose-a:text-blue-600 hover:prose-a:text-blue-500 max-w-none">
                <ReactMarkdown>{documentText}</ReactMarkdown>
              </div>
            </motion.div>
          </div>
        )}
        </div>
        
        {/* Version History Sidebar */}
        <AnimatePresence>
          {isHistoryOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-l border-slate-200/60 bg-white flex flex-col shadow-sm"
            >
              <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <History className="w-4 h-4 text-indigo-500" />
                  Version History
                </h3>
                <button
                  onClick={saveSnapshot}
                  className="p-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded transition-colors"
                  title="Save current state"
                >
                  <Save className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {versions.filter(v => v.type === documentType).length === 0 ? (
                  <div className="text-center text-slate-400 text-xs py-8">
                    No saved versions for this document type. Click the save icon above to create a snapshot.
                  </div>
                ) : (
                  versions.filter(v => v.type === documentType).map(v => (
                    <div key={v.id} className="p-3 border border-slate-200 rounded-lg bg-white hover:border-indigo-300 transition-colors group">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        {new Date(v.timestamp).toLocaleString()}
                      </div>
                      <div className="text-xs text-slate-600 line-clamp-2 mb-3 bg-slate-50 p-2 rounded">
                        {v.content.substring(0, 100)}...
                      </div>
                      <button
                        onClick={() => revertToVersion(v.content)}
                        className="w-full flex items-center justify-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded text-[10px] font-bold transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        RESTORE
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      
      {/* Print Preview Modal */}
      <AnimatePresence>
        {showPrintPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden border border-slate-200"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50">
                <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Printer className="w-4 h-4 text-indigo-500" />
                  Print Preview
                </h2>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowPrintPreview(false)} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                    CANCEL
                  </button>
                  <button onClick={handlePrint} className="px-4 py-2 text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm shadow-indigo-500/20">
                    <Printer className="w-3.5 h-3.5" />
                    PRINT DOCUMENT
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-slate-200/50 p-6 overflow-hidden">
                <div className="w-full h-full bg-white shadow-sm border border-slate-200 mx-auto rounded overflow-hidden">
                  <iframe
                    id="print-preview-iframe"
                    srcDoc={generatePrintHTML()}
                    className="w-full h-full border-none"
                    title="Print Preview"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hidden container for PDF rendering */}
      <div 
        ref={pdfContainerRef} 
        style={{ display: 'none', width: '800px', backgroundColor: 'white', padding: '0 20px' }}
        className="text-slate-900"
      >
        <div className="prose prose-slate prose-sm max-w-none" id="pdf-content-wrapper">
          <ReactMarkdown>{documentText}</ReactMarkdown>
        </div>
      </div>
    </div>
    </div>
  );
}
