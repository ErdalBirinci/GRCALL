import { motion } from 'motion/react';
import { BookOpen, FileCheck, LineChart, Search, ServerOff, Shield } from 'lucide-react';
import { CATALOG_SUMMARY, TRAININGS } from '../../data/catalog';

/**
 * "What's inside the platform?"
 *
 * The six cards here used to describe a product that has never existed: a Central
 * Management Dashboard that monitors and reports on an organization's compliance, live
 * regulatory monitoring ("stay instantly informed about changes"), risk scoring for your
 * organization's own profile, an "Expert Community" to connect with peers, and audit
 * evidence management. Every card ended with a "Learn More →" affordance that was not a
 * link, and each one hid a tooltip that only appeared on hover, so keyboard and touch users
 * never saw it.
 *
 * The replacements describe the system as built: a catalog of interactive scenario
 * trainings, progress that lives in the reader's own browser, a printable record, and a
 * self-hosted deployment with no third-party requests.
 */
const features = [
  {
    Icon: BookOpen,
    title: 'Interactive Scenario Trainings',
    description: `Every one of the ${CATALOG_SUMMARY.trainingCount} trainings is a scenario you play through in the browser, with your decisions judged inside the exercise.`,
  },
  {
    Icon: Search,
    title: 'One Searchable Catalog',
    description:
      'The whole library sits in a single grid: filter by category, search by title or framework, sort by what you opened last.',
  },
  {
    Icon: Shield,
    title: 'Frameworks, Not Vague Claims',
    description:
      'The descriptions name the standards each training actually covers — GDPR, CCPA, ISO 27001 and its family, PCI DSS, the EU AI Act.',
  },
  {
    Icon: LineChart,
    title: 'Progress On Your Device',
    description:
      'Opened, marked-complete and favourite trainings are stored in this browser alone. No account, no server, nothing transmitted.',
  },
  {
    Icon: FileCheck,
    title: 'A Printable Record',
    description:
      'A print-friendly page summarises that local progress, including the notice that it is a self-reported record and not an accredited certificate.',
  },
  {
    Icon: ServerOff,
    title: 'Nothing Leaves This Origin',
    description:
      'Fonts, avatars and scripts are self-hosted with the site, so reading or training works with no third-party requests at all.',
  },
];

export function Features() {
  const frameworks = new Set(TRAININGS.flatMap((t) => t.landingTerms)).size;
  const bgColors = ['bg-white', 'bg-[#ffdc58]', 'bg-[#ff6b6b]', 'bg-[#2dd4bf]', 'bg-white', 'bg-[#7c3aed]'];
  const textColors = ['text-black', 'text-black', 'text-white', 'text-black', 'text-black', 'text-white'];
  const descColors = ['text-gray-700', 'text-gray-900', 'text-white', 'text-gray-900', 'text-gray-700', 'text-purple-100'];

  return (
    <section id="features" className="flex flex-col gap-12 pt-16">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          What's Inside the Platform?
        </h2>
        <p className="text-gray-800 font-bold text-xl bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {CATALOG_SUMMARY.trainingCount} trainings, {CATALOG_SUMMARY.categoryCount} categories and{' '}
          {frameworks} named frameworks — held together by a catalog, a runner and your own browser.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const { Icon } = feature;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className={`relative ${bgColors[index]} ${textColors[index]} border-4 border-black rounded-[2rem] p-8 flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all`}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-white border-4 border-black text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-black text-2xl mb-4 uppercase leading-tight">{feature.title}</h3>
              <p className={`font-bold text-base leading-relaxed ${descColors[index]}`}>
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
