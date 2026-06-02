import { Coffee, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Coffee className="text-coffee-accent" size={24} />
        <span className="serif text-xl font-bold tracking-tight">BREWMASTER</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-coffee-foam/70">
        <a href="#" className="hover:text-coffee-foam transition-colors">Home</a>
        <a href="#brew" className="hover:text-coffee-foam transition-colors">Brew</a>
        <a href="#guides" className="hover:text-coffee-foam transition-colors">Guides</a>
        <a href="#about" className="hover:text-coffee-foam transition-colors">About</a>
      </div>

      <div className="flex items-center gap-6">
        <Menu size={24} className="md:hidden text-coffee-foam/70 cursor-pointer" />
      </div>
    </nav>
  );
}
