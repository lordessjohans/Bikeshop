import React from 'react';
import { MOCK_PRODUCTS } from '../lib/mockData';
import { ShoppingCart, Shield, Wind, Flame, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export const PrepperPage: React.FC = () => {
  const prepperProducts = MOCK_PRODUCTS.filter(p => p.category === 'prepper');

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="relative mb-20 py-20 px-8 bg-black border-4 border-brand-orange overflow-hidden">
        <div className="absolute inset-0 opacity-20 grayscale">
          <img src="https://picsum.photos/seed/outback/1200/400" alt="Outback" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="font-graffiti text-6xl md:text-8xl text-brand-orange mb-4 rotate-[-2deg]">Outback Survival</h1>
          <p className="font-sans text-brand-orange uppercase tracking-[0.5em] text-sm md:text-lg">Gear for the end of the world</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
        {[
          { icon: Shield, label: 'Protection', color: 'text-brand-orange' },
          { icon: Wind, label: 'Shelter', color: 'text-brand-gray-light' },
          { icon: Flame, label: 'Energy', color: 'text-brand-orange' },
          { icon: Compass, label: 'Navigation', color: 'text-brand-gray-light' },
        ].map((item, i) => (
          <div key={i} className="bg-black/40 border border-brand-gray-dark p-6 text-center hover:border-brand-orange transition-colors group">
            <item.icon className={`mx-auto mb-4 ${item.color} group-hover:scale-110 transition-transform`} size={32} />
            <span className="font-sans uppercase text-xs tracking-widest">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {prepperProducts.map((product) => (
          <motion.div
            whileHover={{ y: -10 }}
            key={product.id}
            className="bg-black/60 border-2 border-brand-orange/30 hover:border-brand-orange p-6 flex flex-col"
          >
            <div className="aspect-square mb-6 overflow-hidden border border-brand-gray-dark">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <h3 className="font-sans font-bold text-xl text-brand-orange uppercase mb-2">{product.name}</h3>
            <p className="text-brand-gray-light text-sm font-sans mb-6 flex-grow">{product.description}</p>
            
            <div className="flex items-center justify-between">
              <span className="font-sans text-2xl text-white font-bold">${product.price}</span>
              <button className="bg-brand-orange text-black px-6 py-2 font-bold uppercase text-xs hover:bg-white transition-colors flex items-center">
                <ShoppingCart size={16} className="mr-2" /> Add to Kit
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Survival Tip Section */}
      <div className="mt-32 p-12 border-4 border-double border-brand-orange bg-brand-gray-deep relative">
        <div className="absolute -top-6 left-10 bg-brand-orange text-black px-4 py-1 font-sans font-bold uppercase">Survival Tip #42</div>
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="text-brand-orange">
            <Compass size={64} />
          </div>
          <div>
            <h4 className="font-sans text-xl font-bold uppercase mb-2">Always have a backup motor</h4>
            <p className="text-brand-gray-light font-sans text-sm leading-relaxed">
              When you're 200 miles into the outback, your primary engine is your life. 
              Check our collection of lightweight backup motors and spare parts to ensure you never get stranded.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
