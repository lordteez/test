import { motion } from "motion/react";

const logos = [
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tesla_Motors_logo.svg",
];

export default function Logos() {
  return (
    <section className="py-20 border-y border-white/5 overflow-hidden bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <p className="text-sm font-display font-semibold text-white/30 uppercase tracking-[0.2em]">
          Trusted by industry leaders
        </p>
      </div>
      
      <div className="relative flex overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-24 items-center">
          {[...logos, ...logos].map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt="Partner Logo"
              className="h-8 md:h-10 opacity-20 grayscale invert hover:opacity-60 transition-opacity duration-300"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
