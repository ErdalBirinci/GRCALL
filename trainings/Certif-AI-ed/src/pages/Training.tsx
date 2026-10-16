import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { BookOpen, BrainCircuit, ShieldAlert } from 'lucide-react';

export const Training = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-vp-dark">ISO 42001 Awareness Training</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-vp-teal" />
              </div>
              <h3 className="text-lg font-bold text-vp-dark">AIMS Fundamentals</h3>
            </div>
            <p className="text-vp-dark/80 text-sm">Learn the objectives, scope, and ethical principles of the Artificial Intelligence Management System (AIMS).</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded bg-vp-orange/10 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6 text-vp-orange" />
              </div>
              <h3 className="text-lg font-bold text-vp-dark">AI Risk Management</h3>
            </div>
            <p className="text-vp-dark/80 text-sm">Understand how to identify and manage technical and ethical risks in artificial intelligence models.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
