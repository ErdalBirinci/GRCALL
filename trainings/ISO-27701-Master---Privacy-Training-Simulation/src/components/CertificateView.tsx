import React, { useEffect, useRef } from 'react';
import { UserProgress } from '../types';
import { comicSound } from '../utils/sound';
import { fireCelebratoryConfetti } from '../utils/confetti';
import { Award, Download, Printer, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface CertificateViewProps {
  progress: UserProgress;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ progress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Launch comic celebration victory confetti
    fireCelebratoryConfetti();
    comicSound.playFanfare();

    // Draw Certificate on HTML5 Canvas
    drawCertificate();
  }, [progress.userName, progress.examScore]);

  const certId = `ISO27701-${Math.floor(100000 + Math.random() * 900000)}`;
  const issueDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const drawCertificate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 1200;
    const height = 850;
    canvas.width = width;
    canvas.height = height;

    // Background Gradient (Pop-Art Yellow/Cyan)
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#fef08a'); // Warm yellow
    bgGrad.addColorStop(0.5, '#ffffff');
    bgGrad.addColorStop(1, '#a5f3fc'); // Cyan
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Thick Outer Ink Border
    ctx.lineWidth = 16;
    ctx.strokeStyle = '#0f172a';
    ctx.strokeRect(24, 24, width - 48, height - 48);

    // Inner Accent Border
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#f43f5e';
    ctx.strokeRect(40, 40, width - 80, height - 80);

    // Header Badge Icon & Title
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 38px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('INTERNATIONAL PRIVACY ACADEMY', width / 2, 110);

    ctx.fillStyle = '#2563eb';
    ctx.font = '900 56px sans-serif';
    ctx.fillText('CERTIFICATE OF MASTERY', width / 2, 180);

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 24px sans-serif';
    ctx.fillText('ISO/IEC 27701:2019 PRIVACY INFORMATION MANAGEMENT SYSTEM', width / 2, 230);

    // Divider Line
    ctx.beginPath();
    ctx.moveTo(200, 260);
    ctx.lineTo(width - 200, 260);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    // Recipient Name
    ctx.fillStyle = '#475569';
    ctx.font = '600 24px sans-serif';
    ctx.fillText('THIS IS OFFICIALLY AWARDED TO', width / 2, 330);

    ctx.fillStyle = '#0f172a';
    ctx.font = '900 64px sans-serif';
    ctx.fillText(progress.userName.toUpperCase(), width / 2, 420);

    // Achievement Description
    ctx.fillStyle = '#1e293b';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('For successfully completing the 45+ minute intensive comic training simulation,', width / 2, 490);
    ctx.fillText('demonstrating complete mastery across PIMS Clauses 5, 6, 7, 8 & Annexes A & B,', width / 2, 525);
    ctx.fillText(`and passing the ISO 27701 Lead Auditor Simulation & Final Exam with a score of ${progress.examScore}%.`, width / 2, 560);

    // Footer Metadata & Stamps
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(`Certificate ID: ${certId}`, width / 2 - 250, 720);
    ctx.fillText(`Issue Date: ${issueDate}`, width / 2 + 250, 720);

    // Official Stamp Badge
    ctx.beginPath();
    ctx.arc(width / 2, 680, 50, 0, Math.PI * 2);
    ctx.fillStyle = '#f43f5e';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 16px sans-serif';
    ctx.fillText('PASSED', width / 2, 675);
    ctx.fillText('VERIFIED', width / 2, 695);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `ISO27701_Certificate_${progress.userName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    comicSound.playSuccess();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Victory Banner */}
      <div className="bg-yellow-400 border-4 border-slate-900 rounded-2xl p-6 shadow-[8px_8px_0_0_#0f172a] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-rose-500 text-white rounded-2xl border-3 border-slate-900 flex items-center justify-center font-black">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-slate-900 text-yellow-300 font-black text-xs px-2.5 py-0.5 rounded">
                OFFICIAL CREDENTIAL
              </span>
              <span className="bg-emerald-400 text-slate-900 font-black text-xs px-2.5 py-0.5 rounded border border-slate-900">
                PASSED ({progress.examScore}%)
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 italic mt-1">
              ISO/IEC 27701:2019 Master Certificate
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownload}
            className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>

          <button
            onClick={handlePrint}
            className="bg-white hover:bg-slate-100 text-slate-900 font-black text-xs px-4 py-2.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate</span>
          </button>
        </div>
      </div>

      {/* Canvas Certificate Renderer */}
      <div className="bg-white border-4 border-slate-900 rounded-2xl p-4 shadow-[8px_8px_0_0_#0f172a] flex justify-center overflow-x-auto">
        <canvas ref={canvasRef} className="max-w-full h-auto rounded-lg border-2 border-slate-900 shadow" />
      </div>
    </div>
  );
};
