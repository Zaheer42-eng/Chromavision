import { Paintbrush, Instagram, Facebook, Mail, MapPin } from "lucide-react";

interface FooterProps {
  onOpenModal: () => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="bg-primary text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Paintbrush className="text-accent w-6 h-6" />
              <span className="font-serif text-2xl font-bold tracking-tight">ChromaVision</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs italic">
              Turning imagination into reality with professional painting and expert color design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-accent italic">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60 font-medium">
              <li><a href="#services" className="hover:text-accent transition-colors duration-300">Our Services</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors duration-300">About Us</a></li>
              <li><a href="#process" className="hover:text-accent transition-colors duration-300">How it Works</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors duration-300">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-accent italic">Our Services</h4>
            <ul className="space-y-4 text-sm text-white/60 font-medium">
              <li>Interior Rejuvenation</li>
              <li>Exterior Protection</li>
              <li>Color Consultation</li>
              <li>Digital Preview</li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="font-serif text-xl mb-6 text-accent italic">Get In Touch</h4>
            <div className="mb-6">
              <button 
                onClick={onOpenModal}
                className="bg-accent text-white px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-all cursor-pointer"
              >
                Book Free Visit
              </button>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-sm text-white/60 tracking-wider">zahirkhan4253@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-sm text-white/60 leading-relaxed italic">Sikar Rajasthan 332001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center">
          <p className="text-xs text-white/40 tracking-[0.2em] font-medium uppercase">
            &copy; {new Date().getFullYear()} ChromaVision Design. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
