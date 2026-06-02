import { motion } from 'motion/react';
import { BookOpen, Droplets, Gauge, Info, Settings2 } from 'lucide-react';
import { useState } from 'react';

const guides = [
  {
    id: 'espresso',
    name: 'Espresso',
    grind: 'Fine (Table Salt)',
    ratio: '1:2',
    temp: '90-95°C',
    steps: [
      "Target 18g of coffee for a 36g yield.",
      "Distribute evenly in the portafilter.",
      "Tamp with consistent 30lb pressure.",
      "Extraction should take 25-30 seconds."
    ],
    tips: "If it flows too fast, grind finer. If too slow, grind coarser.",
    mistakes: "Uneven tamping causing 'channeling' where water skips most grounds."
  },
  {
    id: 'french-press',
    name: 'French Press',
    grind: 'Coarse (Sea Salt)',
    ratio: '1:15',
    temp: '94°C',
    steps: [
      "Add coarse coffee to the carafe.",
      "Pour water and bloom for 30 seconds.",
      "Gently stir and let steep for 4 minutes.",
      "Press slow and steady."
    ],
    tips: "Break the 'crust' of grounds at the top after 4 minutes before pressing.",
    mistakes: "Using boiling water which scours the delicate oils."
  },
  {
    id: 'aeropress',
    name: 'AeroPress',
    grind: 'Medium-Fine',
    ratio: '1:13',
    temp: '85°C',
    steps: [
      "Insert filter and rinse with hot water.",
      "Add coffee and pour water quickly.",
      "Stir for 10 seconds, then wait 1 minute.",
      "Push down gently but firmly."
    ],
    tips: "Try the 'Inverted Method' for a more immersion-style brew.",
    mistakes: "Pressing too hard; if you feel high resistance, the grind is too fine."
  },
  {
    id: 'pour-over',
    name: 'Pour Over',
    grind: 'Medium (Sand)',
    ratio: '1:16',
    temp: '93°C',
    steps: [
      "Wet filter and discard water.",
      "Pour 2x coffee weight to bloom.",
      "Slow concentric circles from center out.",
      "Finish pour by 2.5 minutes."
    ],
    tips: "Use a gooseneck kettle for precision control over flow.",
    mistakes: "Pouring onto the edges of the filter, causing water to bypass coffee."
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    grind: 'Extra Coarse',
    ratio: '1:8 (Concentrate)',
    temp: 'Room / Cold',
    steps: [
      "Mix coffee and water in a large jar.",
      "Stir to ensure all grounds are wet.",
      "Steep for 12-24 hours.",
      "Filter through paper or fine mesh."
    ],
    tips: "Dilute the concentrate 1:1 with water or milk before serving.",
    mistakes: "Using fine grind which makes the brew muddy and over-extracted."
  },
  {
    id: 'moka-pot',
    name: 'Moka Pot',
    grind: 'Medium-Fine',
    ratio: '1:10',
    temp: 'Boiling Start',
    steps: [
      "Fill base with pre-heated boiling water.",
      "Fill basket with coffee, do not tamp.",
      "Heat on low-medium until it gurgles.",
      "Remove immediately from heat."
    ],
    tips: "Use pre-heated water in the base to avoid 'cooking' the grounds.",
    mistakes: "Over-heating which leads to a burnt, metallic taste."
  }
];

export default function BrewingGuides() {
  const [activeTab, setActiveTab] = useState(guides[0].id);
  const currentGuide = guides.find(g => g.id === activeTab)!;

  return (
    <section id="guides" className="py-24 bg-coffee-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <span className="text-coffee-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Master the Craft</span>
            <h2 className="serif text-4xl md:text-5xl font-light mb-6">Expert Brewing Guides</h2>
            <div className="w-20 h-1 bg-coffee-accent mx-auto mb-8" />
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Navigation Tabs */}
          <div className="lg:w-1/4 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
            {guides.map((guide) => (
              <button
                key={guide.id}
                onClick={() => setActiveTab(guide.id)}
                className={`
                  whitespace-nowrap px-6 py-4 text-left transition-all serif text-lg
                  ${activeTab === guide.id ? 'bg-coffee-accent text-white' : 'glass hover:bg-white/5 opacity-60'}
                `}
              >
                {guide.name}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:w-3/4">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-8 md:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-b border-white/10 pb-12">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-coffee-accent/20 rounded-lg">
                    <Settings2 className="text-coffee-accent" size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest opacity-40">Grind Size</span>
                    <span className="font-medium">{currentGuide.grind}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-coffee-accent/20 rounded-lg">
                    <Gauge className="text-coffee-accent" size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest opacity-40">Coffee Ratio</span>
                    <span className="font-medium">{currentGuide.ratio}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-coffee-accent/20 rounded-lg">
                    <Droplets className="text-coffee-accent" size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest opacity-40">Water Temp</span>
                    <span className="font-medium">{currentGuide.temp}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="serif text-2xl mb-6 flex items-center gap-3">
                    <BookOpen size={20} className="text-coffee-accent" />
                    Brewing Steps
                  </h3>
                  <ol className="space-y-6">
                    {currentGuide.steps.map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="serif text-coffee-accent font-bold mt-1">0{i + 1}</span>
                        <p className="text-coffee-foam/60 text-sm leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-8">
                  <div className="bg-coffee-accent/10 p-6 border-l-2 border-coffee-accent">
                    <h4 className="serif text-lg mb-3 flex items-center gap-2">
                       Pro Tip
                    </h4>
                    <p className="text-sm text-coffee-foam/70 italic leading-relaxed">
                      "{currentGuide.tips}"
                    </p>
                  </div>

                  <div className="p-6 border border-red-500/20 bg-red-500/5">
                    <h4 className="serif text-lg mb-3 flex items-center gap-2 text-red-500">
                      <Info size={18} />
                      Common Mistake
                    </h4>
                    <p className="text-sm text-coffee-foam/50 leading-relaxed">
                      {currentGuide.mistakes}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
