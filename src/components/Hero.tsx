import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoUrl = '/pinterest-video/videos/iht/hls/32/d0/d8/32d0d808fb57c4f2835fecea86762e7c.m3u8';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log('Video auto-play failed:', err));
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (e.g. Safari)
      video.src = videoUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch((err) => console.log('Video auto-play failed:', err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [videoUrl]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with video/overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-dark/50 via-coffee-dark/80 to-coffee-dark" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-coffee-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Crafted with Passion</span>
          <h1 className="serif text-6xl md:text-8xl font-light mb-6 leading-tight">
            Elevate Your <br />
            <span className="italic">Daily Grind</span>
          </h1>
          <p className="text-coffee-foam/60 text-lg md:text-xl max-w-xl mx-auto mb-10 font-light">
            Experience the art of coffee brewing with our precision timers and artisanal presets designed for the true connoisseur.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#brew"
              className="bg-coffee-accent hover:bg-coffee-accent/80 text-coffee-foam px-8 py-4 rounded-full flex items-center gap-2 transition-all group"
            >
              Start Brewing
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              Our Methods
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Floating Elements */}
      <div className="absolute bottom-10 left-10 opacity-10 animate-float hidden lg:block">
        <img src="https://creazilla-store.freetls.fastly.net/cliparts/63621/coffee-beans-clipart-md.png" alt="bean" className="w-20" referrerPolicy="no-referrer" />
      </div>
      <div className="absolute top-40 right-20 opacity-10 animate-float hidden lg:block" style={{ animationDelay: '2s' }}>
        <img src="https://creazilla-store.freetls.fastly.net/cliparts/63621/coffee-beans-clipart-md.png" alt="bean" className="w-14" referrerPolicy="no-referrer" />
      </div>
    </section>
  );
}
