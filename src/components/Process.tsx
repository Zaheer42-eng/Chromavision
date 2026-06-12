import { motion } from "motion/react";
import { CONTENT } from "../constants";

export default function Process() {
  return (
    <section id="process" className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent opacity-5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-accent font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4 block italic">Seamless Journey</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif mb-6 leading-tight">Our 5-Step Process</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-sm sm:text-base">From the first visit to the final brush stroke, we handle everything with professional precision.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {CONTENT.process.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group pt-10 md:pt-12"
            >
              <div className="absolute top-0 left-0 text-6xl md:text-8xl font-serif text-white/5 group-hover:text-accent/10 transition-colors pointer-events-none -z-10 select-none italic font-bold">
                {item.step}
              </div>
              <div className="bg-white/5 border border-white/10 p-5 md:p-6 rounded-2xl h-full backdrop-blur-sm group-hover:border-accent/40 transition-colors">
                <h4 className="text-lg md:text-xl font-serif mb-2 md:mb-3 text-accent italic">{item.title}</h4>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                  {item.description}
                </p>
              </div>
              {i < CONTENT.process.length - 1 && (
                <div className="hidden lg:block absolute top-[60%] -right-4 w-8 h-px bg-white/10" />
              )}
              {i < CONTENT.process.length - 1 && (
                <div className="md:hidden flex justify-center py-2">
                  <div className="w-px h-6 bg-accent/20" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
