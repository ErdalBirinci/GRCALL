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
 *
 * One section was removed: the testimonial carousel, whose three quotes, names and employer
 * logos were invented. Nothing in this file invents evidence any more; the numbers shown by
 * the sections come from `data/catalog.ts` and `lib/progress.ts`.
 *
 * There is no signed-in state here. The page used to hold an `isLoggedIn` flag flipped by
 * a modal that never contacted anything, which then changed the header, the badges and the
 * printable record to look like an account existed. Nothing on this page depends on a
 * session now; the only learner state is the progress stored in this browser.
 */
export function Home() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const openTraining = (training: Training) => navigate(training.route);

  return (
    <div className="min-h-screen bg-[#Fdfbf7] text-black font-sans selection:bg-[#ffdc58] overflow-x-hidden print:bg-white">
      <ProgressReport />

      {/* Background Grid */}
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] print:hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Keyboard users land here first: the header, catalogue and every section are below. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-5 focus:py-3 focus:bg-[#ffdc58] focus:text-black focus:font-black focus:uppercase focus:border-4 focus:border-black focus:rounded-xl print:hidden"
      >
        Skip to main content
      </a>

      <div className="relative z-10 flex flex-col pt-24 md:pt-32 print:hidden">
        <Header onJoinClick={() => setIsJoinModalOpen(true)} />
        <main id="main" className="flex-grow max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20 flex flex-col gap-24">
          <Hero />
          <TrustedBy />
          <Challenge />
          <Achievements />
          <WhyGrc />
          <Features />
          <Learn />
          <TrainingCatalog onOpen={openTraining} />
          <Roadmap />
          <Glossary />
          <Insights />
          <Contact />
          <FAQ />
        </main>
        <Footer />
      </div>

      <div className="print:hidden">
        <JoinModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} />
        <BackToTop />
      </div>
    </div>
  );
}
