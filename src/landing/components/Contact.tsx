import React from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin } from 'lucide-react';

export function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // There is no backend, so the honest thing is to hand the message to the reader's own
    // mail client rather than pretend it was delivered.
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`GRCALL enquiry from ${data.get('name') || 'the website'}`);
    const body = encodeURIComponent(String(data.get('message') || ''));
    window.location.href = `mailto:support@grchub.eu?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact-us" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Get in Touch
        </h2>
        <p className="text-black font-bold text-xl bg-[#ffdc58] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Have questions? We're here to help you navigate your GRC journey.
        </p>
      </div>

      <div className="max-w-5xl mx-auto w-full px-4 grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white border-4 border-black p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between"
        >
          <div>
            <h3 className="text-3xl font-black uppercase mb-6 text-black">Contact Information</h3>
            <p className="font-bold text-gray-700 mb-8 text-lg">
              One address, read by a person: questions about a training, a broken link, or anything
              the catalog does not answer. There is no sales team, no paid tier and no roadmap to
              sell you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2dd4bf] border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Mail className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="font-black uppercase text-sm text-gray-500">Email Us</p>
                  <p className="font-bold text-black text-lg">support@grchub.eu</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#ff6b6b] border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <MapPin className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="font-black uppercase text-sm text-gray-500">Location</p>
                  <p className="font-bold text-black text-lg">Espoo, Finland</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white border-4 border-black p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-black text-black uppercase mb-2">Full Name</label>
              <input
                id="contact-name"
                required
                type="text"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-bold"
                name="name" placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-black text-black uppercase mb-2">Email Address</label>
              <input
                id="contact-email"
                required
                type="email"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-bold"
                name="email" placeholder="jane@example.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-black text-black uppercase mb-2">Message</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-black rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-black/20 transition-all font-bold resize-none"
                name="message" placeholder="How can we help you?"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-[#7c3aed] text-white font-black uppercase rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              Open in your mail app
              <Send className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
