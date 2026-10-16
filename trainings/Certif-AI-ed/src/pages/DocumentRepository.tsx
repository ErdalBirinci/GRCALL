import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { FileText, History, FilePlus, FileDown } from 'lucide-react';
import { Document } from '../types';

const initialDocs: Document[] = [
  {
    id: 'D001',
    title: 'Organization Ethics Policy',
    type: 'Policy',
    status: 'Published',
    versions: [
      { version: '1.0', createdAt: '2026-01-10', author: 'Jane D.', changeLog: 'Initial draft created.' }
    ]
  },
  {
    id: 'D002',
    title: 'Q1 Internal Audit Report',
    type: 'AuditLog',
    status: 'Draft',
    versions: [
        { version: '0.1', createdAt: '2026-06-14', author: 'John S.', changeLog: 'Added audit findings.' }
    ]
  }
];

export const DocumentRepository = () => {
  const [docs] = useState<Document[]>(initialDocs);

  const handleExportPDF = (doc: Document) => {
    const content = `ISO 42001 Compliance Report\n\nDocument: ${doc.title}\nType: ${doc.type}\nStatus: ${doc.status}\n\nVersion History:\n${doc.versions.map(v => `- ${v.version} (${v.createdAt}): ${v.changeLog}`).join('\n')}`;
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/\s+/g, '_')}_${doc.id}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-vp-dark">Document Management System</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-vp-teal text-vp-dark text-white rounded-xl hover:bg-vp-teal/80 text-vp-dark transition-colors">
            <FilePlus className="w-4 h-4" /> Create New Document
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {docs.map(doc => (
          <Card key={doc.id}>
            <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded bg-vp-bg/80 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-vp-dark/80" />
                    </div>
                    <div>
                        <h3 className="font-bold text-vp-dark">{doc.title}</h3>
                        <p className="text-xs text-vp-dark/60">Type: {doc.type} | Status: {doc.status}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {doc.type === 'AuditLog' && (
                        <button onClick={() => handleExportPDF(doc)} className="p-2 text-vp-teal hover:bg-vp-teal/10 rounded-xl" title="Export as PDF">
                            <FileDown className="w-5 h-5" />
                        </button>
                    )}
                    <button className="p-2 text-vp-dark/60 hover:bg-vp-bg/80 rounded-xl">
                        <History className="w-5 h-5" />
                    </button>
                    <button className="px-3 py-1 bg-vp-bg/80 text-vp-dark/90 rounded text-xs font-semibold hover:bg-slate-200">
                        Edit
                    </button>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
