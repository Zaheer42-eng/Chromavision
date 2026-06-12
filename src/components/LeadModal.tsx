import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles } from "lucide-react";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    address: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setSubmitted(true);
        setFormData({
          firstName: "",
          lastName: "",
          mobile: "",
          address: ""
        });
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 3000);
      } else {
        setErrorMsg(data.error || "We could not process your submission. Please check your credentials or try again.");
      }
    } catch (error) {
      console.error("Submission failed:", error);
      setErrorMsg("Network issue. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-y-auto max-h-[90vh] flex flex-col md:flex-row md:overflow-hidden"
          >
            {/* Left Side: Background Image */}
            <div className="hidden md:block md:w-5/12 relative">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=800"
                alt="Luxury Home"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
              <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
                <Sparkles className="text-accent mb-4" size={32} />
                <h3 className="text-3xl font-serif italic mb-2 tracking-tight">Your Dream Home Awaits</h3>
                <p className="text-white/80 text-sm italic font-medium">Experience the difference of master-crafted finishes.</p>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="flex-1 p-8 sm:p-12 relative md:overflow-y-auto bg-white/40 backdrop-blur-xs">
              {/* Luxury Background for form */}
              <div className="absolute inset-0 -z-10 group-hover:opacity-100 transition-opacity duration-1000 opacity-30">
                 <img 
                   src="https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=1200"
                   alt="Luxury Interior Background"
                   className="w-full h-full object-cover"
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-white/90" />
              </div>

              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-primary/20 hover:text-accent transition-colors"
              >
                <X size={24} />
              </button>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6">
                    <Send size={32} />
                  </div>
                  <h3 className="text-3xl font-serif italic mb-2">Request Received</h3>
                  <p className="text-primary/60">Our senior consultant will contact you shortly to schedule your free site visit.</p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-10">
                    <span className="text-accent font-bold uppercase tracking-widest text-[10px] mb-2 block italic">Complimentary Service</span>
                    <h2 className="text-3xl md:text-4xl font-serif italic leading-tight">Book Your Free Site Visit</h2>
                    <p className="text-primary/50 text-sm mt-2 font-medium italic">A professional assessment of your space, at no cost.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-red-50 border border-red-200 text-red-700/90 rounded-2xl p-4 text-xs font-semibold leading-relaxed"
                      >
                        {errorMsg}
                      </motion.div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 px-1">First Name</label>
                        <input
                          required
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          type="text"
                          placeholder="John"
                          className="w-full bg-paper border border-primary/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/5 transition-all text-sm font-medium"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 px-1">Last Name</label>
                        <input
                          required
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          type="text"
                          placeholder="Doe"
                          className="w-full bg-paper border border-primary/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/5 transition-all text-sm font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 px-1">Mobile Number</label>
                      <input
                        required
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-paper border border-primary/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/5 transition-all text-sm font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 px-1">Detailed Address</label>
                      <textarea
                        required
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Enter your property address here..."
                        className="w-full bg-paper border border-primary/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/5 transition-all text-sm font-medium resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Processing..." : "Schedule Visit"}
                      <Send size={18} />
                    </button>
                    <p className="text-[10px] text-center text-primary/30 uppercase tracking-widest font-bold">
                      No hidden charges • Expert consultation • Premium advice
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
