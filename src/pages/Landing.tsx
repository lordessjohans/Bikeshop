import React from 'react';
import { Link } from 'react-router-dom';
import { GraffitiLogo } from '../components/GraffitiLogo';
import { motion } from 'motion/react';
import { ArrowRight, Instagram, Twitter, Youtube } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 opacity-20 rotate-[-15deg] hidden lg:block">
        <img src="https://picsum.photos/seed/skate/400/400" alt="Skate" className="w-64 h-64 object-cover border-4 border-brand-orange" referrerPolicy="no-referrer" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20 rotate-[10deg] hidden lg:block">
        <img src="https://picsum.photos/seed/motor/400/400" alt="Motor" className="w-64 h-64 object-cover border-4 border-brand-gray-dark" referrerPolicy="no-referrer" />
      </div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="text-center z-20"
      >
        <GraffitiLogo className="mb-8" />
        
        <h2 className="text-2xl md:text-4xl font-sans uppercase tracking-tighter text-white mb-6">
          Bikes. Boards. <span className="text-brand-orange">Survival.</span>
        </h2>
        
        <p className="max-w-2xl mx-auto text-brand-gray-light font-sans text-sm md:text-base mb-12 leading-relaxed">
          The ultimate destination for the outcasts, the shredders, and the preppers. 
          Whether you're hitting the streets or disappearing into the outback, we've got the gear to keep you moving.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="/shop" className="group relative px-8 py-4 bg-brand-orange text-black font-bold uppercase tracking-widest hover:bg-white transition-all">
            Enter the Shop
            <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" size={20} />
            <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-brand-gray-light -z-10 group-hover:bottom-0 group-hover:right-0 transition-all" />
          </Link>
          
          <Link to="/prepper" className="group relative px-8 py-4 bg-transparent border-2 border-brand-orange text-brand-orange font-bold uppercase tracking-widest hover:bg-brand-orange hover:text-black transition-all">
            Outback Gear
            <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-brand-gray-dark -z-10 group-hover:bottom-0 group-hover:right-0 transition-all" />
          </Link>
        </div>
      </motion.div>

      {/* Social Prompt Section */}
      <div className="mt-32 w-full max-w-4xl bg-black/40 backdrop-blur-sm border-2 border-dashed border-brand-gray-dark p-8 rounded-lg relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-orange text-black px-4 py-1 font-sans text-xs font-bold uppercase">
          Social Feed
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-4">
            <Instagram className="mx-auto text-brand-orange" size={32} />
            <h3 className="font-sans text-sm font-bold">@TheBikeShop_Official</h3>
            <p className="text-xs text-brand-gray-light">Tag us in your shred clips for a chance to be featured.</p>
          </div>
          <div className="space-y-4">
            <Twitter className="mx-auto text-brand-gray-light" size={32} />
            <h3 className="font-sans text-sm font-bold">#ShredOrDie</h3>
            <p className="text-xs text-brand-gray-light">Daily drops and flash sales announced here first.</p>
          </div>
          <div className="space-y-4">
            <Youtube className="mx-auto text-brand-orange" size={32} />
            <h3 className="font-sans text-sm font-bold">The Bike Shop TV</h3>
            <p className="text-xs text-brand-gray-light">Build guides, survival tips, and outback adventures.</p>
          </div>
        </div>
      </div>

      {/* Floating Graffiti Tags */}
      <div className="absolute top-1/4 right-10 font-graffiti text-brand-orange/20 text-6xl select-none pointer-events-none rotate-12">SKATE</div>
      <div className="absolute bottom-1/4 left-10 font-graffiti text-brand-gray-light/20 text-6xl select-none pointer-events-none -rotate-12">RIDE</div>
      <div className="absolute top-1/2 left-1/4 font-graffiti text-brand-orange/20 text-4xl select-none pointer-events-none">SURVIVE</div>
    </div>
  );
};
