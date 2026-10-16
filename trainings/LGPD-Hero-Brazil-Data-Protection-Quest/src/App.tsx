import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';
import { EPISODES } from './data/lgpdData';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { EpisodeListView } from './components/EpisodeListView';
import { EpisodeView } from './components/EpisodeView';
import { IncidentGame } from './components/IncidentGame';
import { GlossaryModal } from './components/GlossaryModal';
import { ExamModal } from './components/ExamModal';
import { CertificateView } from './components/CertificateView';
import { BadgeModal } from './components/BadgeModal';
import { soundFX } from './utils/sound';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('lgpd_hero_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentView, setCurrentView] = useState<'hub' | 'episode' | 'incident' | 'certificate'>(() => {
    return localStorage.getItem('lgpd_hero_user') ? 'hub' : 'hub';
  });

  const [selectedEpisodeId, setSelectedEpisodeId] = useState<number | null>(null);
  const [showGlossary, setShowGlossary] = useState(false);
  const [showExam, setShowExam] = useState(false);
  const [showBadges, setShowBadges] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('lgpd_hero_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('lgpd_hero_user');
    }
  }, [user]);

  const handleStartUser = (profile: Partial<UserProfile>) => {
    soundFX.playTriumphant();
    setUser({
      name: profile.name || 'Hero',
      avatar: profile.avatar || '🕵️‍♂️',
      title: profile.title || 'Data Detective',
      xp: 50,
      completedEpisodes: [],
      badges: ['Recruit']
    });
    setCurrentView('hub');
  };

  const handleCompleteEpisode = (episodeId: number, xpEarned: number) => {
    if (!user) return;
    const isAlreadyCompleted = user.completedEpisodes.includes(episodeId);
    const updatedEpisodes = isAlreadyCompleted
      ? user.completedEpisodes
      : [...user.completedEpisodes, episodeId];

    if (!isAlreadyCompleted) {
      soundFX.playTriumphant();
    }

    setUser({
      ...user,
      xp: user.xp + (isAlreadyCompleted ? 0 : xpEarned),
      completedEpisodes: updatedEpisodes
    });
  };

  const handleAddXp = (xp: number) => {
    if (!user) return;
    soundFX.playTriumphant();
    setUser({ ...user, xp: user.xp + xp });
  };

  const handlePassExam = (score: number) => {
    if (!user) return;
    soundFX.playTriumphant();
    setUser({
      ...user,
      examScore: score,
      completedAt: new Date().toISOString()
    });
  };

  const handleResetUser = () => {
    if (window.confirm("Are you sure you want to reset your LGPD training progress?")) {
      soundFX.playClick();
      setUser(null);
      setCurrentView('hub');
      setSelectedEpisodeId(null);
    }
  };

  if (!user) {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-zinc-950 text-yellow-300' : 'bg-yellow-50 text-black'} font-sans selection:bg-yellow-300 transition-colors`}>
        <WelcomeScreen onStart={handleStartUser} />
      </div>
    );
  }

  const selectedEpisode = EPISODES.find(ep => ep.id === selectedEpisodeId);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-zinc-950 text-yellow-300' : 'bg-yellow-50 text-black'} font-sans pb-16 selection:bg-yellow-300 transition-colors`}>
      
      <Header
        user={user}
        onOpenGlossary={() => setShowGlossary(true)}
        onOpenExam={() => setShowExam(true)}
        onOpenBadges={() => setShowBadges(true)}
        onResetUser={handleResetUser}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      <main className="pt-6">
        {currentView === 'hub' && (
          <EpisodeListView
            episodes={EPISODES}
            user={user}
            onSelectEpisode={(id) => {
              soundFX.playPageTurn();
              setSelectedEpisodeId(id);
              setCurrentView('episode');
            }}
            onOpenIncidentGame={() => {
              soundFX.playAlertSiren();
              setCurrentView('incident');
            }}
            onOpenExam={() => {
              soundFX.playClick();
              setShowExam(true);
            }}
          />
        )}

        {currentView === 'episode' && selectedEpisode && (
          <EpisodeView
            episode={selectedEpisode}
            user={user}
            onBack={() => {
              soundFX.playClick();
              setSelectedEpisodeId(null);
              setCurrentView('hub');
            }}
            onCompleteEpisode={handleCompleteEpisode}
          />
        )}

        {currentView === 'incident' && (
          <IncidentGame
            user={user}
            onBack={() => {
              soundFX.playClick();
              setCurrentView('hub');
            }}
            onAddXp={handleAddXp}
          />
        )}

        {currentView === 'certificate' && (
          <CertificateView
            user={user}
            onBack={() => {
              soundFX.playClick();
              setCurrentView('hub');
            }}
          />
        )}
      </main>

      {/* Modals */}
      {showGlossary && (
        <GlossaryModal onClose={() => setShowGlossary(false)} />
      )}

      {showExam && (
        <ExamModal
          user={user}
          onClose={() => setShowExam(false)}
          onPassExam={handlePassExam}
          onViewCertificate={() => {
            setShowExam(false);
            setCurrentView('certificate');
          }}
        />
      )}

      {showBadges && (
        <BadgeModal user={user} onClose={() => setShowBadges(false)} />
      )}

    </div>
  );
}
