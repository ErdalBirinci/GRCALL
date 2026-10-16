import { useState } from 'react';
import { Achievements } from '../landing/components/Achievements';
import { BackToTop } from '../landing/components/BackToTop';
import { Challenge } from '../landing/components/Challenge';
import { Contact } from '../landing/components/Contact';
import { FAQ } from '../landing/components/FAQ';
import { Features } from '../landing/components/Features';
import { Footer } from '../landing/components/Footer';
import { Glossary } from '../landing/components/Glossary';
import { Header } from '../landing/components/Header';
import { Hero } from '../landing/components/Hero';
import { Insights } from '../landing/components/Insights';
import { JoinModal } from '../landing/components/JoinModal';
import { Learn } from '../landing/components/Learn';
import { ProgressReport } from '../landing/components/ProgressReport';
import { Roadmap } from '../landing/components/Roadmap';
import { Testimonials } from '../landing/components/Testimonials';
import { TrainingCatalog } from '../landing/components/TrainingCatalog';
import { TrustedBy } from '../landing/components/TrustedBy';
import { WhyGrc } from '../landing/components/WhyGrc';
import type { Training } from '../data/catalog';
import { navigate } from '../lib/router';

/**
 * The GRCHub landing page, unchanged in composition from GRCHub-Landing-Page.
 *
 * Exactly one section is added — <TrainingCatalog /> — which is what turns the home page
 * into the entry point of the unified system: every training in the organization is
 * listed, searchable and launchable from here.
 */
export function Home() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const openTraining = (training: Training) => navigate(training.route);

  return (
    <div className="min-h-screen bg-[#Fdfbf7] text-black font-sans selection:bg-[#ffdc58] overflow-x-hidden print:bg-white">
      <ProgressReport isLoggedIn={isLoggedIn} />

      {/* Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] print:hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 flex flex-col pt-24 md:pt-32 print:hidden">
        <Header
          onJoinClick={() => setIsJoinModalOpen(true)}
          isLoggedIn={isLoggedIn}
          onLogout={() => setIsLoggedIn(false)}
        />
        <main className="flex-grow max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-24">
          <Hero />
          <TrustedBy />
          <Challenge onJoinClick={() => setIsJoinModalOpen(true)} />
          <Achievements onJoinClick={() => setIsJoinModalOpen(true)} />
          <WhyGrc />
          <Features />
          <Learn onJoinClick={() => setIsJoinModalOpen(true)} />
          <TrainingCatalog onOpen={openTraining} />
          <Roadmap />
          <Glossary />
          <Insights />
          <Testimonials />
          <Contact />
          <FAQ />
        </main>
        <Footer />
      </div>

      <div className="print:hidden">
        <JoinModal
          isOpen={isJoinModalOpen}
          onClose={() => setIsJoinModalOpen(false)}
          onSuccess={() => setIsLoggedIn(true)}
        />
        <BackToTop />
      </div>
    </div>
  );
}
