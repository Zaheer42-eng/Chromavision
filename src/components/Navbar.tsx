import { motion } from "motion/react";
import { Paintbrush, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/80 backdrop-blur-lg border-b border-primary/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Paintbrush className="text-accent w-6 h-6" />
          <span className="font-serif text-xl font-bold tracking-tight">ChromaVision</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {["Services", "About", "Process", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium hover:text-accent transition-colors duration-300"
            >
              {item}
            </a>
          ))}
          <button
            onClick={onOpenModal}
            className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer"
          >
            Get Free Quote
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-3 -mr-2 text-primary hover:text-accent transition-colors" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-paper border-b border-primary/5 p-8 flex flex-col gap-6 shadow-2xl"
        >
          {["Services", "About", "Process", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-2xl font-serif text-primary/80 hover:text-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenModal();
            }}
            className="mt-4 bg-primary text-white p-5 rounded-2xl text-center font-bold text-lg shadow-xl shadow-primary/10 cursor-pointer"
          >
            Get Free Quote
          </button>
        </motion.div>
      )}
    </nav>
  );
}
