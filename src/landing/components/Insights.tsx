import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

const articles = [
  {
    category: 'Compliance',
    date: 'Oct 24, 2023',
    title: 'Navigating the New SEC Cybersecurity Disclosure Rules',
    summary: 'The SEC\'s new rules mandate public companies to disclose material cybersecurity incidents within four days. Organizations must revamp their incident response playbooks and establish board-level oversight to ensure compliance.'
  },
  {
    category: 'Risk',
    date: 'Oct 18, 2023',
    title: 'Integrating ESG into Enterprise Risk Management',
    summary: 'ESG factors are no longer just reputational; they are operational risks. Effective ERM now requires quantifying climate risks and social governance metrics alongside traditional financial risks.'
  },
  {
    category: 'Governance',
    date: 'Oct 12, 2023',
    title: 'The Role of AI in Corporate Governance',
    summary: 'Boardrooms are increasingly leveraging AI to process vast amounts of compliance data. While AI offers predictive insights for better decision-making, it also introduces new algorithmic biases that require strict governance guardrails.'
  }
];

export function Insights() {
  return (
    <section id="insights" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Industry Insights
        </h2>
        <p className="text-black font-bold text-xl bg-[#ffdc58] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Latest trends and AI-summarized updates in Governance, Risk, and Compliance.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full px-4">
        {articles.map((article, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all overflow-hidden"
          >
            <div className="p-6 flex flex-col flex-grow border-b-4 border-black">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-black px-3 py-1 bg-black text-white rounded-full uppercase tracking-wider">
                  {article.category}
                </span>
                <span className="text-sm font-bold text-gray-500">{article.date}</span>
              </div>
              <h3 className="text-2xl font-black uppercase mb-4 leading-tight">
                {article.title}
              </h3>
              
              <div className="bg-[#Fdfbf7] p-5 rounded-xl border-2 border-black/10 flex-grow">
                <div className="flex items-center gap-2 mb-3 text-[#7c3aed]">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-sm font-black uppercase tracking-wider">AI Summary</span>
                </div>
                <p className="text-gray-700 font-medium text-sm leading-relaxed">
                  {article.summary}
                </p>
              </div>
            </div>
            <button className="flex items-center justify-center gap-2 w-full py-4 bg-[#2dd4bf] text-black font-black uppercase transition-colors hover:bg-[#ffdc58]">
              Read Full Article
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
