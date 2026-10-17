import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#ffdc58] border-t-4 border-black pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 bg-white border-4 border-black p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#2dd4bf] border-4 border-black rounded-xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <ShieldCheck className="w-8 h-8 text-black" />
                </div>
                <span className="text-3xl font-black tracking-tight text-black font-heading uppercase">GRC<span className="text-[#ff6b6b]">HUB</span></span>
              </div>
              <p className="text-gray-900 font-bold text-lg max-w-md leading-relaxed mb-8">
                All the training and management tools you need in the field of Corporate Governance, Risk Management, and Compliance in a single platform.
              </p>
            </div>
            
            <div>
              {/* There is no newsletter and no mailing list. The form hands the address to the
                  reader's own mail client, so it is labelled as what it is. */}
              <h4 className="text-black font-black uppercase mb-3 text-sm">Write to us</h4>
              <form className="flex gap-2 max-w-md" onSubmit={(e) => { e.preventDefault(); const email = String(new FormData(e.currentTarget).get('email') || ''); window.location.href = `mailto:hello@grchub.eu?subject=${encodeURIComponent('Message from the GRCHub site')}&body=${encodeURIComponent(email)}`; }}>
                <label htmlFor="footer-email" className="sr-only">Your email address</label>
                <input 
                  id="footer-email"
                  type="email" 
                  name="email" placeholder="Enter your email" 
                  className="flex-1 px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-bold placeholder:text-gray-400 placeholder:font-bold"
                  required
                />
                <button 
                  type="submit"
                  className="px-6 py-3 bg-[#7c3aed] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
          
          <div className="bg-white border-4 border-black p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1">
            <h4 className="text-black font-black mb-6 text-xl uppercase bg-[#ff6b6b] text-white px-3 py-1 rounded-lg border-2 border-black inline-block w-fit">Platform</h4>
            <ul className="space-y-4">
              <li><a href="#features" className="text-lg text-gray-800 font-bold hover:text-[#7c3aed] transition-colors hover:underline decoration-4 underline-offset-4">Features</a></li>
              <li><a href="#learn" className="text-lg text-gray-800 font-bold hover:text-[#7c3aed] transition-colors hover:underline decoration-4 underline-offset-4">Training Modules</a></li>
              <li><a href="#why-grchub" className="text-lg text-gray-800 font-bold hover:text-[#7c3aed] transition-colors hover:underline decoration-4 underline-offset-4">Why Us?</a></li>
            </ul>
          </div>
          
          <div className="bg-white border-4 border-black p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1">
            <h4 className="text-black font-black mb-6 text-xl uppercase bg-[#7c3aed] text-white px-3 py-1 rounded-lg border-2 border-black inline-block w-fit">Contact</h4>
            <ul className="space-y-4">
              <li><a href="mailto:hello@grchub.eu" className="text-lg text-gray-800 font-bold hover:text-[#2dd4bf] transition-colors hover:underline decoration-4 underline-offset-4">hello@grchub.eu</a></li>
              <li><a href="mailto:support@grchub.eu" className="text-lg text-gray-800 font-bold hover:text-[#2dd4bf] transition-colors hover:underline decoration-4 underline-offset-4">support@grchub.eu</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t-4 border-black pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-black text-black uppercase bg-white p-6 rounded-2xl border-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <p>© {new Date().getFullYear()} GRCHub.eu. All rights reserved.</p>
          {/* These pointed at href="#": nothing behind them. Rather than link to pages that do
              not exist, say so — a compliance platform should not ship fake legal links. */}
          <p className="normal-case font-bold text-black/70 max-w-sm md:text-right">
            Privacy policy and terms of service are not published yet. Write to{' '}
            <a href="mailto:hello@grchub.eu" className="underline decoration-4 underline-offset-4">
              hello@grchub.eu
            </a>{' '}
            for either.
          </p>
        </div>

        {/* The Micah avatars the trainings use are CC BY 4.0, which requires attribution where
            the work appears — not merely in the repository. Kept to one factual line; the full
            inventory with licences is THIRD-PARTY.md. */}
        <p className="mt-6 text-xs font-bold text-black/60 normal-case leading-relaxed max-w-4xl">
          Speaker avatars by{' '}
          <a
            href="https://www.dicebear.com/styles/micah/"
            className="underline decoration-2 underline-offset-2"
            rel="noreferrer noopener"
            target="_blank"
          >
            DiceBear
          </a>
          : “Avatar Illustration System” by Micah Lanier, licensed{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            className="underline decoration-2 underline-offset-2"
            rel="noreferrer noopener"
            target="_blank"
          >
            CC BY 4.0
          </a>
          , and Avataaars by Pablo Stanley. Typefaces from Google Fonts under the SIL Open Font
          License and Apache 2.0. Every one of these is served from this site — the trainings load
          nothing from a third party.
        </p>
      </div>
    </footer>
  );
}
