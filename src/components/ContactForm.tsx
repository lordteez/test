import { motion } from "motion/react";
import { Send, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-accent/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 lg:p-16 bg-accent/5 border-r border-white/5">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready to <span className="text-accent">Automate</span>?
            </h2>
            <p className="text-white/60 text-lg mb-12">
              Schedule a consultation with our AI experts and discover how we can 
              transform your business operations.
            </p>

            <div className="space-y-6">
              {[
                "Custom AI Strategy Session",
                "Workflow Audit & Analysis",
                "Implementation Roadmap",
                "ROI Projection"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-12 lg:p-16">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50 ml-1">Work Email</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/50 ml-1">Company</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                    placeholder="Acme Corp"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/50 ml-1">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell us about your automation goals..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-accent hover:bg-accent/90 text-bg font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-display font-bold">Message Received!</h3>
                <p className="text-white/60">
                  Our team will review your inquiry and get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-accent hover:underline font-medium pt-4"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
