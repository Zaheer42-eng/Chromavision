import { useState } from "react";
import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PreviewService from "./components/PreviewService";
import LeadModal from "./components/LeadModal";
import { CONTENT } from "./constants";
import { Building2, Home, Hotel, Store, School, Utensils, Construction, Paintbrush } from "lucide-react";

const propertyIcons: Record<string, any> = {
  "Residential Homes": Home,
  "Villas": Home,
  "Apartments": Building2,
  "Shops": Store,
  "Offices": Building2,
  "Commercial Buildings": Building2,
  "Hotels": Hotel,
  "Schools": School,
  "Restaurants": Utensils,
  "New Construction Projects": Construction,
  "Renovation Projects": Paintbrush
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  return (
    <div className="min-h-screen selection:bg-accent/30">
      <Navbar onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <About />
      <Services />
      
      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block italic">Our Advantage</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Why Choose ChromaVision</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CONTENT.whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-primary/5 hover:border-accent/40 transition-colors bg-white group"
              >
                <div className="w-12 h-12 bg-accent/5 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                  <Paintbrush size={24} />
                </div>
                <h4 className="text-xl font-serif mb-3 italic">{item.title}</h4>
                <p className="text-primary/60 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <PreviewService onOpenModal={openModal} />

      {/* Property Types Section */}
      <section className="py-24 bg-paper">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-accent font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4 block italic">Our Scope</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 leading-tight">Properties We Transform</h2>
            <p className="text-primary/60 text-sm sm:text-base">From cozy homes to large-scale commercial projects.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
            {CONTENT.propertyTypes.map((type, i) => {
              const Icon = propertyIcons[type] || Building2;
              return (
                <motion.div
                  key={type}
                  whileHover={{ y: -5 }}
                  className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-primary/5 shadow-sm text-center flex flex-col items-center justify-center gap-2 sm:gap-3"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                    <Icon size={16} className="sm:w-5 sm:h-5" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-primary/70">{type}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      {/* Final CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary text-white rounded-[2.5rem] md:rounded-[4rem] p-10 sm:p-12 md:p-24 text-center relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif mb-6 md:mb-8 leading-tight italic">Ready to Transform Your Property?</h2>
              <p className="text-white/70 text-base sm:text-lg mb-10 md:mb-12 max-w-2xl mx-auto italic">
                “Let’s Turn Your Imagination Into Reality.”
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                <button 
                  onClick={openModal}
                  className="bg-accent text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/40 transition-all duration-300"
                >
                  Book Free Site Visit
                </button>
              </div>
              <ul className="mt-10 md:mt-12 flex flex-wrap justify-center gap-4 sm:gap-8 text-[10px] sm:text-xs font-medium tracking-widest uppercase text-white/50">
                <li>• Free Consultation</li>
                <li>• Budget Estimation</li>
                <li>• Digital Preview</li>
                <li>• Premium Suggestions</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer onOpenModal={openModal} />
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
