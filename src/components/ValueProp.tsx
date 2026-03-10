import { motion } from "motion/react";
import { Cpu, Zap, Shield, BarChart3, Globe, MessageSquare } from "lucide-react";

const services = [
  {
    title: "AI Strategy & Consulting",
    description: "We help you identify the highest-impact AI opportunities for your business model.",
    icon: <Cpu className="w-6 h-6 text-accent" />,
    delay: 0.1
  },
  {
    title: "Workflow Automation",
    description: "Eliminate repetitive tasks and free up your team for high-value strategic work.",
    icon: <Zap className="w-6 h-6 text-accent" />,
    delay: 0.2
  },
  {
    title: "Custom LLM Solutions",
    description: "Bespoke AI models trained on your data to provide accurate, relevant insights.",
    icon: <MessageSquare className="w-6 h-6 text-accent" />,
    delay: 0.3
  },
  {
    title: "Data Intelligence",
    description: "Transform raw data into actionable business intelligence with advanced analytics.",
    icon: <BarChart3 className="w-6 h-6 text-accent" />,
    delay: 0.4
  },
  {
    title: "Enterprise Security",
    description: "Robust security frameworks to ensure your AI implementations are safe and compliant.",
    icon: <Shield className="w-6 h-6 text-accent" />,
    delay: 0.5
  },
  {
    title: "Global Scale",
    description: "Deploy AI solutions that scale across regions and languages effortlessly.",
    icon: <Globe className="w-6 h-6 text-accent" />,
    delay: 0.6
  }
];

export default function ValueProp() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-display text-sm font-semibold tracking-widest uppercase mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Future-Proof Your <span className="text-accent">Enterprise</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            We don't just build AI. We build systems that evolve with your business, 
            driving efficiency and unlocking new revenue streams.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-2xl group hover:border-accent/50 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-display font-semibold mb-4">{service.title}</h3>
              <p className="text-white/50 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
