import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { motion, AnimatePresence } from 'motion/react';
import { User, GameState } from '../../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  auditCompleted: boolean;
  gameState?: GameState;
  onOpenSettings?: () => void;
  onOpenHowToPlay?: () => void;
}

export const Layout = ({ children, user, activeTab, setActiveTab, auditCompleted, gameState, onOpenSettings, onOpenHowToPlay }: LayoutProps) => {
  return (
    <div className="flex h-screen bg-[#fffdf2] overflow-hidden font-sans relative">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} auditCompleted={auditCompleted} gameState={gameState} onOpenSettings={onOpenSettings} onOpenHowToPlay={onOpenHowToPlay} />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header gameState={gameState} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="max-w-7xl mx-auto h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

