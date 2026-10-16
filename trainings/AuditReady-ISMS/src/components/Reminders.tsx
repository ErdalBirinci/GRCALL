import React, { useState, useEffect } from 'react';
import { Bell, Calendar, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Reminder {
  id: string;
  title: string;
  date: string;
  type: 'capa' | 'training';
  status: 'upcoming' | 'overdue';
  daysDiff: number;
}

export function Reminders() {
  const [isOpen, setIsOpen] = useState(false);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [hasNotified, setHasNotified] = useState(false);

  useEffect(() => {
    const checkReminders = () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const newReminders: Reminder[] = [];
      
      // Check CAPAs
      const savedCapas = localStorage.getItem('isms_capas');
      if (savedCapas) {
        const capas = JSON.parse(savedCapas);
        capas.forEach((c: any) => {
          if (c.status === 'Open' && c.dueDate) {
            const dueDate = new Date(c.dueDate);
            const diffTime = dueDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays < 0) {
              newReminders.push({ id: `capa-${c.id}`, title: `CAPA Overdue: ${c.description.substring(0, 30)}${c.description.length > 30 ? '...' : ''}`, date: c.dueDate, type: 'capa', status: 'overdue', daysDiff: diffDays });
            } else if (diffDays <= 7) {
              newReminders.push({ id: `capa-${c.id}`, title: `CAPA Due Soon: ${c.description.substring(0, 30)}${c.description.length > 30 ? '...' : ''}`, date: c.dueDate, type: 'capa', status: 'upcoming', daysDiff: diffDays });
            }
          }
        });
      }
      
      // Check Training
      const savedTraining = localStorage.getItem('isms_training_records');
      if (savedTraining) {
        const records = JSON.parse(savedTraining);
        records.forEach((r: any) => {
          if (r.status === 'Pending' && r.dateCompleted) {
            const dueDate = new Date(r.dateCompleted);
            const diffTime = dueDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays < 0) {
              newReminders.push({ id: `train-${r.id}`, title: `Training Overdue: ${r.topic}`, date: r.dateCompleted, type: 'training', status: 'overdue', daysDiff: diffDays });
            } else if (diffDays <= 7) {
              newReminders.push({ id: `train-${r.id}`, title: `Training Due Soon: ${r.topic}`, date: r.dateCompleted, type: 'training', status: 'upcoming', daysDiff: diffDays });
            }
          }
        });
      }
      
      // Sort: overdue first, then nearest days
      newReminders.sort((a, b) => a.daysDiff - b.daysDiff);
      setReminders(newReminders);
      
      if (newReminders.length > 0 && !hasNotified) {
        if ('Notification' in window) {
          if (Notification.permission === 'granted') {
            new Notification('ISMS Compliance Alert', {
              body: `You have ${newReminders.length} upcoming or overdue compliance tasks.`,
            });
            setHasNotified(true);
          } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
              if (permission === 'granted') {
                new Notification('ISMS Compliance Alert', {
                  body: `You have ${newReminders.length} upcoming or overdue compliance tasks.`
                });
                setHasNotified(true);
              }
            });
          }
        }
      }
    };
    
    checkReminders();
    // Poll every minute
    const interval = setInterval(checkReminders, 60000);
    return () => clearInterval(interval);
  }, [hasNotified]);

  const unreadCount = reminders.length;

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500 hover:text-slate-800"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50"
          >
            <div className="bg-slate-50 p-3 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Compliance Reminders</h3>
              <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{unreadCount}</span>
            </div>
            <div className="max-h-96 overflow-y-auto p-2 space-y-1">
              {reminders.length === 0 ? (
                <div className="text-center p-4 text-sm text-slate-500">
                  <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-50" />
                  All caught up!
                </div>
              ) : (
                reminders.map(rem => (
                  <div key={rem.id} className="p-3 bg-white hover:bg-slate-50 border border-slate-100 rounded-lg transition-colors flex gap-3 items-start">
                    <div className={`mt-0.5 shrink-0 ${rem.status === 'overdue' ? 'text-red-500' : 'text-amber-500'}`}>
                      {rem.status === 'overdue' ? <AlertTriangle className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800 mb-0.5">{rem.title}</p>
                      <div className="flex gap-2 text-[10px] font-medium">
                        <span className="text-slate-500">{rem.date}</span>
                        <span className={rem.status === 'overdue' ? 'text-red-600' : 'text-amber-600'}>
                          {rem.status === 'overdue' ? `${Math.abs(rem.daysDiff)} days overdue` : (rem.daysDiff === 0 ? 'Due today' : `${rem.daysDiff} days left`)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
