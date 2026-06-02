import { motion } from 'motion/react';
import { Award, Heart, ShieldCheck, Zap } from 'lucide-react';

const values = [
  {
    icon: <Zap size={24} className="text-coffee-accent" />,
    title: "Precision Brewing",
    description: "Every second matters. Our timers are calibrated to the millisecond for that perfect extraction."
  },
  {
    icon: <Heart size={24} className="text-coffee-accent" />,
    title: "Sourcing Excellence",
    description: "We work directly with farmers across Karnataka and Kerala to bring you the finest single-origin beans."
  },
  {
    icon: <ShieldCheck size={24} className="text-coffee-accent" />,
    title: "Artisanal Methods",
    description: "From traditional South Indian Filter Coffee to modern AeroPress, we celebrate every brewing method."
  },
  {
    icon: <Award size={24} className="text-coffee-accent" />,
    title: "Barista Training",
    description: "Our simulators help you master the art of coffee without wasting a single bean."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#120d0b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-coffee-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Our Story</span>
            <h2 className="serif text-4xl md:text-5xl font-light mb-8 leading-tight">
              Crafting more than just <br />
              <span className="italic">a cup of coffee.</span>
            </h2>
            <p className="text-coffee-foam/60 text-lg mb-8 leading-relaxed">
              BrewMaster began in a small roastery in Coorg with a simple mission: to make world-class coffee accessible to every home. We believe that brewing is a ritual, a moment of presence in a fast-paced world.
            </p>
            <p className="text-coffee-foam/60 text-lg mb-12 leading-relaxed">
              Our digital tools are designed to honor the chemistry of the bean. Whether you're a seasoned barista or a curious beginner, we provide the precision and knowledge needed to elevate your daily grind.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="block text-3xl serif text-coffee-accent mb-1">500+</span>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Single Origin Beans</span>
              </div>
              <div>
                <span className="block text-3xl serif text-coffee-accent mb-1">10k+</span>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Happy Home Baristas</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 hover:border-coffee-accent/30 transition-colors group"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="serif text-xl mb-3 tracking-wide">{value.title}</h3>
                <p className="text-sm text-coffee-foam/50 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
