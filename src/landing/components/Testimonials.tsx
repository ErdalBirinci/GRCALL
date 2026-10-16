import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Compliance Officer',
    text: 'GRCHub completely transformed how I approach risk assessments. The practical modules are exactly what I needed to advance my career.',
    rating: 5,
    bgColor: 'bg-[#ffdc58]'
  },
  {
    name: 'Michael Chen',
    role: 'Risk Analyst',
    text: 'The most comprehensive GRC training platform I have found. The clear roadmap and industry insights keep me ahead of regulatory changes.',
    rating: 5,
    bgColor: 'bg-[#2dd4bf]'
  },
  {
    name: 'Elena Rodriguez',
    role: 'IT Audit Manager',
    text: 'Exceptional content! The breakdown of complex compliance frameworks like GDPR and ISO 27001 is straightforward and easy to digest.',
    rating: 5,
    bgColor: 'bg-[#ff6b6b]'
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="flex flex-col gap-12 pt-16 pb-20">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight font-heading uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          Student Testimonials
        </h2>
        <p className="text-white font-bold text-xl bg-[#7c3aed] border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Hear from professionals who have accelerated their GRC careers.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full px-4">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col relative hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all ${testimonial.bgColor}`}
          >
            <Quote className="absolute top-4 right-4 w-10 h-10 text-black/20" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-black text-black" />
              ))}
            </div>
            
            <p className="text-black font-bold text-lg leading-relaxed flex-grow mb-8">
              "{testimonial.text}"
            </p>
            
            <div className="border-t-4 border-black/10 pt-4">
              <h4 className="font-black text-xl text-black uppercase">{testimonial.name}</h4>
              <p className="font-bold text-black/70 text-sm uppercase tracking-wider">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
