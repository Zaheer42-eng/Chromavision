import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { CONTENT } from "../constants";

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Immersive Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Architecture"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-paper/60 via-paper/40 to-paper" />
      </div>

      {/* Decorative Blur */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif mb-10 leading-[1.1] md:leading-[1.1]">
            {CONTENT.hero.headline.split(" Imagination").map((part, i) => (
              <span key={i}>
                {part}
                {i === 0 && <span className="text-accent italic block md:inline mt-2 md:mt-0"> Imagination</span>}
              </span>
            ))}
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={onOpenModal}
              className="group bg-primary text-white px-10 py-5 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-primary/90 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 cursor-pointer"
            >
              Get Free Site Visit
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#preview"
              className="bg-white/80 backdrop-blur-md border border-primary/10 px-10 py-5 rounded-full font-bold flex items-center justify-center hover:bg-paper hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              Book House Preview
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] relative z-10 group border-8 border-white/50">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury Bespoke Interior"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 pt-8 rounded-[2rem] shadow-2xl z-20 max-w-[220px] border border-accent/10">
            <div className="absolute top-4 left-6 w-8 h-1 bg-accent rounded-full mb-3" />
            <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2 italic">Expert Finishing</p>
            <p className="text-sm font-medium leading-relaxed italic text-primary/80">Every detail meticulously planned and executed to perfection.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
