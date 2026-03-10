import { motion } from "motion/react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        scrolled ? "bg-bg/80 backdrop-blur-lg border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-bg rounded-sm rotate-45" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">AETHER AI</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Services", "Process", "Testimonials", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/70 hover:text-accent transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="px-5 py-2.5 bg-white text-bg text-sm font-bold rounded-lg hover:bg-accent hover:text-bg transition-all duration-300">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}
