import { Facebook, Instagram, Twitter, Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0f0a0a] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Coffee className="text-coffee-accent" size={24} />
            <span className="serif text-xl font-bold tracking-tight">BREWMASTER</span>
          </div>
          <p className="text-coffee-foam/50 max-w-sm mb-8">
            The world's most precise brewing companion for the coffee obsessed. Join our community of home baristas today.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-coffee-accent transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-coffee-accent transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-coffee-accent transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="serif text-lg mb-6 uppercase tracking-widest text-coffee-accent">Shop</h4>
          <ul className="space-y-4 text-sm text-coffee-foam/60">
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Coffee Beans</a></li>
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Brewing Gear</a></li>
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Merchandise</a></li>
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Subscriptions</a></li>
          </ul>
        </div>

        <div>
          <h4 className="serif text-lg mb-6 uppercase tracking-widest text-coffee-accent">Experience</h4>
          <ul className="space-y-4 text-sm text-coffee-foam/60">
            <li><a href="#guides" className="hover:text-coffee-foam transition-colors">Brewing Guides</a></li>
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Roastery Tours</a></li>
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Café Locations</a></li>
            <li><a href="#" className="hover:text-coffee-foam transition-colors">Workshops</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-widest text-coffee-foam/30">
          © 2026 BrewMaster Coffee Co. All rights reserved.
        </p>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-coffee-foam/30">
          <a href="#" className="hover:text-coffee-foam transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-coffee-foam transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
