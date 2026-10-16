import React, { useState, useEffect, useRef } from 'react';
import { Download, FileText, CheckCircle2, Circle } from 'lucide-react';
import { BrandingContext } from '../types';
import { initialSoaControls, SoaControl } from '../data/soaControls';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface SoaTableProps {
  branding: BrandingContext;
}

export function SoaTable({ branding }: SoaTableProps) {
  const [controls, setControls] = useState<SoaControl[]>(initialSoaControls);
  const [isExporting, setIsExporting] = useState(false);


  useEffect(() => {
    const saved = localStorage.getItem('isms_soa_controls');
    if (saved) {
      setControls(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      localStorage.setItem('isms_soa_controls', JSON.stringify(controls));
    }, 5000);
    return () => clearInterval(intervalId);
  }, [controls]);

  const toggleApplicable = (id: string) => {
    setControls(prev => 
      prev.map(c => c.id === id ? { ...c, applicable: !c.applicable } : c)
    );
  };

  const updateJustification = (id: string, text: string) => {
    setControls(prev => 
      prev.map(c => c.id === id ? { ...c, justification: text } : c)
    );
  };

  const exportPDF = async () => {
    setIsExporting(true);
    try {
      const doc = new jsPDF('p', 'pt', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      
      const primaryColor = branding.primaryColor || '#0f172a';
      let r = 15, g = 23, b = 42;
      if (primaryColor.startsWith('#')) {
        const hex = primaryColor.replace('#', '');
        r = parseInt(hex.substring(0, 2), 16) || r;
        g = parseInt(hex.substring(2, 4), 16) || g;
        b = parseInt(hex.substring(4, 6), 16) || b;
      }

      // Add custom header & footer via didDrawPage hook
      let totalPagesExp = '{total_pages_count_string}';
      
      const drawHeaderFooter = (data: any) => {
        // --- HEADER ---
        doc.setDrawColor(r, g, b);
        doc.setLineWidth(1);
        doc.line(40, 50, pageWidth - 40, 50);

        if (branding.logoBase64) {
           doc.addImage(branding.logoBase64, 'PNG', 40, 20, 100, 25);
        } else {
           doc.setFontSize(14);
           doc.setTextColor(r, g, b);
           doc.setFont('helvetica', 'bold');
           doc.text('COMPANY DOCUMENT', 40, 40);
        }

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.setFont('helvetica', 'normal');
        const headerText = branding.headerText || 'CONFIDENTIAL';
        const headerWidth = doc.getStringUnitWidth(headerText) * 10 / doc.internal.scaleFactor;
        doc.text(headerText, pageWidth - 40 - headerWidth, 40);

        // --- FOOTER ---
        doc.setDrawColor(200);
        doc.line(40, pageHeight - 50, pageWidth - 40, pageHeight - 50);

        doc.setFontSize(8);
        doc.setTextColor(150);
        const footerStr = branding.footerText || 'ISMS Documentation';
        doc.text(footerStr, 40, pageHeight - 35);

        let pageStr = `Page ${data.pageNumber} of ${totalPagesExp}`;
        const pageStrWidth = doc.getStringUnitWidth(pageStr) * 8 / doc.internal.scaleFactor;
        doc.text(pageStr, pageWidth - 40 - pageStrWidth, pageHeight - 35);
      };

      // Add a title page or just a title above the table
      doc.setFontSize(18);
      doc.setTextColor(r, g, b);
      doc.setFont('helvetica', 'bold');
      doc.text('Statement of Applicability (SoA)', 40, 90);
      
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.setFont('helvetica', 'normal');
      doc.text('Annex A Controls - ISO/IEC 27001:2022', 40, 105);

      const tableData = controls.map(c => [
        c.id,
        c.control,
        c.applicable ? 'Yes' : 'No',
        c.justification
      ]);

      (doc as any).autoTable({
        startY: 120,
        head: [['Ref', 'Control Description', 'Applicable', 'Justification']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [r, g, b], textColor: 255, fontStyle: 'bold' },
        columnStyles: {
          0: { cellWidth: 40 },
          1: { cellWidth: 150 },
          2: { cellWidth: 60, halign: 'center' },
          3: { cellWidth: 'auto' }
        },
        styles: { fontSize: 9, cellPadding: 6 },
        margin: { top: 70, bottom: 70, left: 40, right: 40 },
        didDrawPage: drawHeaderFooter
      });

      // Resolve total pages
      if (typeof doc.putTotalPages === 'function') {
        doc.putTotalPages(totalPagesExp);
      }

      doc.save('Statement_of_Applicability.pdf');

    } catch (error) {
      console.error('Failed to generate SoA PDF', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50 border border-slate-200/60 rounded-xl shadow-sm">
      <div className="flex items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2 text-slate-700">
          <FileText className="w-5 h-5 text-blue-500" />
          <h2 className="text-base font-display font-bold tracking-tight">Interactive SoA (ISO 27001:2022)</h2>
        </div>
        <button
          onClick={exportPDF}
          disabled={isExporting}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all shadow-md shadow-blue-500/20 disabled:opacity-70 disabled:active:scale-100"
        >
          <Download className="w-4 h-4" />
          {isExporting ? 'EXPORTING...' : 'EXPORT TO PDF'}
        </button>
      </div>

      <div className="flex-1 overflow-auto bg-slate-50 relative p-4">
        <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-slate-100 uppercase tracking-widest text-[10px] font-bold">
                <th className="p-3 font-semibold w-16">Ref</th>
                <th className="p-3 font-semibold w-24">Theme</th>
                <th className="p-3 font-semibold w-64">Control</th>
                <th className="p-3 font-semibold w-24 text-center">Applicable</th>
                <th className="p-3 font-semibold">Justification for Inclusion / Exclusion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {controls.map((item) => (
                <tr key={item.id} className="hover:bg-white transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 relative z-10">
                  <td className="p-3 align-top font-mono text-slate-500">{item.id}</td>
                  <td className="p-3 align-top">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold
                      ${item.theme === 'Organizational' ? 'bg-purple-100 text-purple-700' : ''}
                      ${item.theme === 'People' ? 'bg-orange-100 text-orange-700' : ''}
                      ${item.theme === 'Physical' ? 'bg-green-100 text-green-700' : ''}
                      ${item.theme === 'Technological' ? 'bg-blue-100 text-blue-700' : ''}
                    `}>
                      {item.theme}
                    </span>
                  </td>
                  <td className="p-3 align-top font-medium text-slate-900">{item.control}</td>
                  <td className="p-3 align-top text-center">
                    <button 
                      onClick={() => toggleApplicable(item.id)}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${item.applicable ? "bg-emerald-50 hover:bg-emerald-100" : "bg-slate-50 hover:bg-slate-100 border border-slate-200/60"}`}
                    >
                      {item.applicable ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300" />
                      )}
                    </button>
                  </td>
                  <td className="p-3 align-top">
                    <textarea
                      value={item.justification}
                      onChange={(e) => updateJustification(item.id, e.target.value)}
                      className="w-full min-h-[40px] px-2 py-1.5 text-xs bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded resize-y transition-all"
                      placeholder="Type justification here..."
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
