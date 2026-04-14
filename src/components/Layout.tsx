import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraffitiLogo } from './GraffitiLogo';
import { ShoppingCart, Search, Menu, Package, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-camouflage relative overflow-x-hidden">
      <div className="grunge-overlay" />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-brand-gray-deep/80 backdrop-blur-md border-b-2 border-brand-orange/30 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="hover:scale-105 transition-transform">
            <GraffitiLogo className="text-2xl md:text-3xl" />
          </Link>
          
          <div className="hidden md:flex items-center space-x-8 font-sans text-sm uppercase tracking-widest">
            <Link to="/shop" className={location.pathname === '/shop' ? 'text-brand-orange' : 'hover:text-brand-orange transition-colors'}>Shop</Link>
            <Link to="/prepper" className={location.pathname === '/prepper' ? 'text-brand-orange' : 'hover:text-brand-orange transition-colors'}>Outback Gear</Link>
            <Link to="/tracking" className={location.pathname === '/tracking' ? 'text-brand-orange' : 'hover:text-brand-orange transition-colors'}>Track Order</Link>
            <Link to="/sourcing" className={location.pathname === '/sourcing' ? 'text-brand-orange' : 'hover:text-brand-orange transition-colors'}>Sourcing</Link>
            <Link to="/marketing" className={location.pathname === '/marketing' ? 'text-brand-orange' : 'hover:text-brand-orange transition-colors'}>Marketing</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:text-brand-orange transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 hover:text-brand-orange transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 bg-brand-orange text-black text-[10px] font-bold px-1 rounded-full">0</span>
            </button>
            <button className="md:hidden p-2">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-black/80 border-t-2 border-brand-orange/30 mt-20 py-12 px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <GraffitiLogo className="text-xl mb-4" />
            <p className="text-brand-gray-light font-sans text-xs leading-relaxed">
              EST. 2024. THE ONLY SHOP FOR THOSE WHO LIVE ON THE EDGE. 
              BIKES, MOTORS, SKATES, AND SURVIVAL.
            </p>
          </div>
          <div className="font-sans text-xs space-y-4">
            <h4 className="text-brand-orange uppercase tracking-widest font-bold">Quick Links</h4>
            <ul className="space-y-2 text-brand-gray-light">
              <li><Link to="/shop" className="hover:text-white transition-colors">Inventory</Link></li>
              <li><Link to="/prepper" className="hover:text-white transition-colors">Prepper Gear</Link></li>
              <li><Link to="/tracking" className="hover:text-white transition-colors">Order Status</Link></li>
              <li><Link to="/sourcing" className="hover:text-white transition-colors">Market Sourcing</Link></li>
            </ul>
          </div>
          <div className="font-sans text-xs space-y-4">
            <h4 className="text-brand-orange uppercase tracking-widest font-bold">Join the Crew</h4>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-brand-gray-dark rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors cursor-pointer">IG</div>
              <div className="w-8 h-8 bg-brand-gray-dark rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors cursor-pointer">TK</div>
              <div className="w-8 h-8 bg-brand-gray-dark rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors cursor-pointer">YT</div>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 pt-8 border-t border-white/10 text-[10px] font-sans text-brand-gray-light uppercase tracking-widest">
          © 2024 THE BIKE SHOP. NO REFUNDS. NO REGRETS.
        </div>
      </footer>
    </div>
  );
};
