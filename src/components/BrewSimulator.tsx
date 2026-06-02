import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Timer, User, CheckCircle2, AlertCircle, Volume2 } from 'lucide-react';

interface BrewMethod {
  id: string;
  name: string;
  time: number; // in seconds
  icon: string;
  color: string;
}

const METHODS: BrewMethod[] = [
  { id: 'espresso', name: 'Espresso', time: 30, icon: '☕', color: '#8b5e3c' },
  { id: 'french_press', name: 'French Press', time: 240, icon: '🏺', color: '#5d4037' },
  { id: 'aeropress', name: 'AeroPress', time: 120, icon: '🖋️', color: '#4e342e' },
];

const CUSTOMERS = ['Bob', 'Alice', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];

export default function BrewSimulator() {
  const [currentCustomer, setCurrentCustomer] = useState({ name: 'Bob', wants: 'Espresso' });
  const [earnings, setEarnings] = useState(0);
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<BrewMethod | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [isDone, setIsDone] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const brewingAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (brewingAudioRef.current) {
      brewingAudioRef.current.volume = 0.5;
    }
  }, []);

  const playSuccessSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  const startBrewingSound = () => {
    if (brewingAudioRef.current) {
      brewingAudioRef.current.currentTime = 0;
      brewingAudioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  const stopBrewingSound = () => {
    if (brewingAudioRef.current) {
      brewingAudioRef.current.pause();
    }
  };

  const startBrew = (method: BrewMethod) => {
    if (activeTimer) return;
    
    startBrewingSound();
    
    setSelectedMethod(method);
    setActiveTimer(method.time);
    setProgress(0);
    setStatusText('');
    setIsDone(false);

    const interval = 100; // update every 100ms
    const totalSteps = (method.time * 1000) / interval;
    let step = 0;

    timerRef.current = setInterval(() => {
      step++;
      const currentProgress = (step / totalSteps) * 100;
      setProgress(currentProgress);
      setActiveTimer(prev => (prev! > 0 ? prev! - interval / 1000 : 0));

      if (step >= totalSteps) {
        clearInterval(timerRef.current!);
        timerRef.current = null;
        finishBrew(method);
      }
    }, interval);
  };

  const finishBrew = (method: BrewMethod) => {
    stopBrewingSound();
    if (method.name === currentCustomer.wants) {
      setEarnings(prev => prev + 450);
      setStatusText('Perfect brew! +₹450');
      setIsDone(true);
      playSuccessSound();
      setTimeout(nextCustomer, 2000);
    } else {
      setStatusText('Wrong brew! Try again.');
      setActiveTimer(null);
      setSelectedMethod(null);
      setProgress(0);
    }
  };

  const nextCustomer = () => {
    const randomName = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    const randomMethod = METHODS[Math.floor(Math.random() * METHODS.length)];
    setCurrentCustomer({ name: randomName, wants: randomMethod.name });
    setActiveTimer(null);
    setSelectedMethod(null);
    setProgress(0);
    setStatusText('');
    setIsDone(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="brew" className="relative py-24 min-h-screen bg-coffee-dark flex items-center justify-center overflow-hidden">
      <audio ref={audioRef} src="https://cdn.pixabay.com/audio/2022/03/10/audio_c3507119c1.mp3" preload="auto" />
      <audio ref={brewingAudioRef} src="https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Boiling_water.ogg/Boiling_water.ogg.mp3" loop preload="auto" />
      
      <div className="relative z-10 w-full max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        
        {/* Left: Next Customer */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="glass p-8 rounded-none border-l-4 border-l-coffee-accent relative overflow-hidden"
        >
          <h3 className="serif text-xs tracking-[0.4em] uppercase opacity-60 mb-8">Next Customer</h3>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-coffee-accent/20 flex items-center justify-center text-3xl">
              🤵
            </div>
            <div>
              <h4 className="text-xl font-bold serif uppercase tracking-widest">{currentCustomer.name}</h4>
              <p className="text-coffee-foam/60 text-sm">Wants: <span className="text-white font-semibold">{currentCustomer.wants}</span></p>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-green-500 font-mono text-xl">Earnings: ₹{earnings.toLocaleString('en-IN')}</p>
          </div>
        </motion.div>

        {/* Center: The Cup */}
        <div className="flex flex-col items-center">
          <div className="relative w-64 h-80 glass rounded-b-[60px] flex items-end justify-center overflow-hidden">
            {/* Steam Effect */}
            <AnimatePresence>
              {activeTimer !== null && (
                <div className="absolute top-10 left-0 right-0 flex justify-center gap-4 pointer-events-none">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ y: 20, opacity: 0, scale: 0.5 }}
                      animate={{ 
                        y: -100, 
                        opacity: [0, 0.5, 0],
                        scale: [0.5, 1.5, 2],
                        x: [0, i % 2 === 0 ? 10 : -10, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        delay: i * 0.8,
                        ease: "easeOut" 
                      }}
                      className="w-4 h-12 bg-white/20 blur-xl rounded-full"
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* The Liquid */}
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: `${progress}%` }}
              className="absolute bottom-0 left-0 right-0"
              style={{ backgroundColor: selectedMethod?.color || '#3d2b1f' }}
            >
              {/* Ripple / Surface Level */}
              <motion.div 
                animate={{ 
                  scaleX: [1, 1.05, 1],
                  y: [0, -2, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-0 left-0 right-0 h-4 bg-coffee-foam/40 blur-sm flex items-center justify-center"
              >
                <div className="w-full h-[1px] bg-white/20" />
              </motion.div>
            </motion.div>

            {/* Cup Outline/Details */}
            <div className="absolute inset-4 border-2 border-white/10 rounded-b-[45px] pointer-events-none" />
            
            {/* Timer Overlay with Circular Progress */}
            <AnimatePresence>
              {activeTimer !== null && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="z-20 text-center mb-16 relative"
                >
                  <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="70"
                      className="stroke-white/5 fill-none"
                      strokeWidth="2"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="70"
                      className="stroke-coffee-accent fill-none"
                      strokeWidth="2"
                      strokeDasharray="440"
                      animate={{ strokeDashoffset: 440 - (440 * progress) / 100 }}
                      transition={{ duration: 0.1, ease: "linear" }}
                    />
                  </svg>
                  
                  <div className="relative">
                    <Timer className="mx-auto mb-2 opacity-50" size={24} />
                    <span className="text-4xl font-mono block tabular-nums">{formatTime(activeTimer)}</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Filling Cup...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Ready State */}
            {isDone && (
              <motion.div 
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                className="z-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
              >
                <CheckCircle2 size={80} className="text-green-500 mx-auto mb-2 filter drop-shadow-lg" />
                <span className="serif text-white text-xl tracking-widest uppercase">Ready!</span>
              </motion.div>
            )}
          </div>

          <p className="mt-8 italic text-coffee-foam/50 h-6">
            {statusText}
          </p>
        </div>

        {/* Right: Presets */}
        <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-2">
          {METHODS.map((method) => (
            <motion.button
              key={method.id}
              whileHover={{ x: -10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => startBrew(method)}
              disabled={activeTimer !== null}
              className={`
                group relative px-6 py-4 flex items-center justify-between transition-all
                ${selectedMethod?.id === method.id ? 'bg-coffee-accent text-white' : 'glass hover:bg-white/10'}
                ${activeTimer !== null && selectedMethod?.id !== method.id ? 'opacity-30 cursor-not-allowed' : ''}
              `}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{method.icon}</span>
                <div className="text-left">
                  <span className="block font-medium text-sm">{method.name}</span>
                  <span className="block text-[10px] uppercase tracking-widest opacity-50">{method.time}s Brew Time</span>
                </div>
              </div>
              {selectedMethod?.id === method.id && activeTimer !== null && (
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              )}
            </motion.button>
          ))}

          <div className="mt-4 glass p-4 opacity-60">
            <div className="flex items-start gap-3">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <p className="text-[10px] leading-relaxed">
                Choose the correct brewing method requested by the customer to earn rewards. Precision is the key to a perfect cup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
