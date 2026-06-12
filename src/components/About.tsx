import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { CONTENT } from "../constants";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 order-2 lg:order-1">
            <div className="space-y-3 sm:space-y-4 pt-8 lg:pt-12">
              <div className="rounded-2xl h-48 sm:h-64 w-full overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&q=80&w=600"
                  alt="Luxury Master Suite"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-2xl h-64 sm:h-80 w-full overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=600"
                  alt="Architectural Detail"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div className="rounded-2xl h-64 sm:h-80 w-full overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600"
                  alt="Modern Living"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-2xl h-48 sm:h-64 w-full overflow-hidden shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=600"
                  alt="Exterior Finish"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 text-center lg:text-left">
            <span className="text-accent font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4 block italic">Our Story</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 leading-tight">
              {CONTENT.about.title}
            </h2>
            <p className="text-base sm:text-lg text-primary/70 mb-8 leading-relaxed">
              {CONTENT.about.description}
            </p>
            <p className="font-bold text-sm uppercase tracking-wider mb-6 text-primary/40">Considerations for Perfection</p>
            <div className="space-y-4 inline-block lg:block text-left">
              {CONTENT.about.points.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-primary/80 font-medium">{point}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
