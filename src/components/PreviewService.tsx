import { motion } from "motion/react";
import { Monitor, Camera, Grid, Palette } from "lucide-react";
import { CONTENT } from "../constants";

interface PreviewServiceProps {
  onOpenModal: () => void;
}

export default function PreviewService({ onOpenModal }: PreviewServiceProps) {
  const icons = [Monitor, Palette, Camera, Grid];

  return (
    <section id="preview" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary/5 rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-16 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="flex-1 text-center lg:text-left">
            <span className="text-accent font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4 block italic">Innovating Design</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 leading-tight">
              {CONTENT.previewService.title}
            </h2>
            <p className="text-base sm:text-lg text-primary/70 mb-8 leading-relaxed">
              {CONTENT.previewService.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left">
              {CONTENT.previewService.benefits.map((benefit, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <div key={benefit} className="flex items-center gap-3 bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-sm border border-primary/5">
                    <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-lg sm:rounded-xl flex items-center justify-center text-accent">
                      <Icon size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">{benefit}</span>
                  </div>
                );
              })}
            </div>
            <button 
              onClick={onOpenModal}
              className="mt-8 md:mt-10 bg-accent text-white px-8 py-4 rounded-full font-bold text-base hover:bg-accent/90 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 w-full sm:w-auto cursor-pointer"
            >
              Try Digital Preview
            </button>
          </div>

          <div className="flex-1 w-full relative group">
            <div className="relative z-10 p-1 bg-white rounded-2xl md:rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <div className="aspect-video rounded-xl md:rounded-2xl overflow-hidden">
                <img
                   src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
                   alt="House Preview"
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                   referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {/* Split Screen Mockup Feel - Hidden on very small screens for cleanliness */}
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border-2 border-dashed border-accent/20 rounded-3xl -z-10" />
            
            <div className="absolute top-1/2 -left-4 sm:-left-8 -translate-y-1/2 bg-white p-3 sm:p-4 rounded-xl shadow-xl z-20 flex flex-col sm:flex-row gap-2">
               <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-accent" />
               <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary" />
               <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#E5E4E2]" />
               <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#708090]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
