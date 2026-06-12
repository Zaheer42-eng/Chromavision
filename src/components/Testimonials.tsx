import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { CONTENT } from "../constants";

export default function Testimonials() {
  return (
    <section className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block italic">Kind Words</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Our Clients Speak</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CONTENT.testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[2rem] shadow-sm relative group border border-primary/5 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="absolute -top-4 left-10 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white shadow-lg shadow-accent/20">
                <Quote size={20} fill="currentColor" />
              </div>
              <p className="text-lg text-primary/80 italic mb-8 leading-relaxed">
                "{test.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-serif text-accent font-bold">
                  {test.author[0]}
                </div>
                <p className="font-bold text-sm tracking-widest uppercase">{test.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
