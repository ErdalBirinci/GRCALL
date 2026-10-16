import React, { forwardRef } from 'react';
import { ShieldCheck } from 'lucide-react';

interface CertificateProps {
  name: string;
  date: string;
  score: number;
}

export const CertificateTemplate = forwardRef<HTMLDivElement, CertificateProps>(
  ({ name, date, score }, ref) => {
    return (
      <div
        style={{ position: 'absolute', top: '-10000px', left: '-10000px' }}
      >
        <div
          ref={ref}
          style={{
            width: '800px',
            height: '600px',
            backgroundColor: '#ffffff',
            padding: '40px',
            boxSizing: 'border-box',
            fontFamily: 'Inter, system-ui, sans-serif',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background decorations */}
          <div
            style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '300px',
              height: '300px',
              backgroundColor: '#10b981', // emerald-500
              borderRadius: '50%',
              opacity: 0.1,
              filter: 'blur(40px)',
            }}
          ></div>
          <div
            style={{
              position: 'absolute',
              bottom: '-100px',
              left: '-100px',
              width: '400px',
              height: '400px',
              backgroundColor: '#3b82f6', // blue-500
              borderRadius: '50%',
              opacity: 0.1,
              filter: 'blur(60px)',
            }}
          ></div>

          {/* Border */}
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '4px solid #e2e8f0', // slate-200
              borderRadius: '24px',
              padding: '40px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: '80px',
                height: '80px',
                backgroundColor: '#ecfdf5', // emerald-50
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
              }}
            >
              <ShieldCheck style={{ width: '40px', height: '40px', color: '#10b981' }} />
            </div>

            <h1
              style={{
                fontSize: '32px',
                fontWeight: 900,
                color: '#0f172a', // slate-900
                margin: 0,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              CloudComply Sandbox
            </h1>
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: '#10b981', // emerald-500
                margin: '8px 0 32px 0',
              }}
            >
              Certified Expert
            </h2>

            <p style={{ fontSize: '16px', color: '#64748b', margin: '0 0 16px 0' }}>
              This certifies that
            </p>

            <h3
              style={{
                fontSize: '40px',
                fontWeight: 800,
                color: '#0f172a',
                margin: '0 0 32px 0',
                borderBottom: '2px solid #cbd5e1',
                paddingBottom: '8px',
                minWidth: '300px',
                textAlign: 'center',
              }}
            >
              {name || 'CloudComply User'}
            </h3>

            <p
              style={{
                fontSize: '16px',
                color: '#475569', // slate-600
                textAlign: 'center',
                maxWidth: '500px',
                lineHeight: '1.5',
                margin: '0 0 40px 0',
              }}
            >
              Has successfully completed all incident response and remediation scenarios,
              demonstrating mastery of critical GRC frameworks including ISO 27001, NIS2,
              and SOC 2.
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '40px',
                width: '100%',
                marginTop: 'auto',
                borderTop: '1px solid #e2e8f0',
                paddingTop: '24px',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0', textTransform: 'uppercase', fontWeight: 700 }}>Date of Completion</p>
                <p style={{ fontSize: '16px', color: '#334155', margin: 0, fontWeight: 600 }}>{date}</p>
              </div>
              <div style={{ textAlign: 'center', borderLeft: '1px solid #e2e8f0', paddingLeft: '40px', borderRight: '1px solid #e2e8f0', paddingRight: '40px' }}>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0', textTransform: 'uppercase', fontWeight: 700 }}>Final Score</p>
                <p style={{ fontSize: '24px', color: '#10b981', margin: 0, fontWeight: 900 }}>{score}</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0', textTransform: 'uppercase', fontWeight: 700 }}>Verification</p>
                <p style={{ fontSize: '16px', color: '#334155', margin: 0, fontWeight: 600 }}>CCSE-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
