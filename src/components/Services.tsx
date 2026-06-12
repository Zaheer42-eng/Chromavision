import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { CONTENT } from "../constants";

export default function Services() {
  return (
    <section id="services" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4 block italic">Our Expertise</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif mb-6 leading-tight">Comprehensive Painting Solutions</h2>
          <div className="h-0.5 w-16 md:w-24 bg-accent mx-auto" />
        </div>

        <div className="space-y-8 md:space-y-12">
          {CONTENT.services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center bg-white p-6 sm:p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-primary/5`}
            >
              <div className="flex-1 w-full relative">
                <div className="aspect-[4/3] sm:aspect-video md:aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl sm:text-3xl font-serif mb-3 md:mb-4 italic">{service.title}</h3>
                <p className="text-primary/70 mb-6 md:mb-8 leading-relaxed text-base sm:text-lg">
                  {service.description}
                </p>
                <p className="font-bold text-[10px] sm:text-xs uppercase tracking-widest mb-4 flex items-center justify-center md:justify-start gap-2 text-primary/40">
                  <span className="w-6 h-px bg-accent/30" />
                  Service Portfolio
                  <span className="w-6 h-px bg-accent/30 md:hidden" />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-left inline-block md:grid">
                  {service.includes.map((item) => (
                    <div key={item} className="flex items-center gap-3 group">
                      <div className="shrink-0 w-4 h-4 bg-accent/5 rounded flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                        <Check size={10} />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-primary/60">{item}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-8 md:mt-10 flex items-center gap-2 text-accent font-bold group mx-auto md:mx-0">
                  Detailed Scope
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
