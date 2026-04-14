import React, { useState, useEffect } from 'react';
import { MOCK_PRODUCTS } from '../lib/mockData';
import { getInventoryInsights, Product } from '../lib/gemini';
import { ShoppingCart, Zap, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

export const ShopPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const filteredProducts = filter === 'all' 
    ? MOCK_PRODUCTS.filter(p => p.category !== 'prepper')
    : MOCK_PRODUCTS.filter(p => p.category === filter);

  useEffect(() => {
    const fetchAI = async () => {
      setLoadingAI(true);
      const insights = await getInventoryInsights(MOCK_PRODUCTS);
      setAiInsights(insights);
      setLoadingAI(false);
    };
    fetchAI();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <div>
          <h1 className="font-graffiti text-5xl text-brand-orange neon-text-orange mb-4">The Inventory</h1>
          <div className="flex flex-wrap gap-4 font-sans text-xs uppercase">
            {['all', 'bike', 'motorbike', 'motor', 'part', 'skateboard'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 border-2 transition-all ${filter === cat ? 'bg-brand-orange text-black border-brand-orange' : 'border-brand-gray-dark hover:border-brand-orange'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="w-full md:w-80 bg-black/60 border-2 border-brand-orange p-4 rounded-lg font-sans text-[10px] relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-brand-orange text-black px-2 py-0.5 font-bold uppercase">AI Manager</div>
          <h3 className="text-brand-orange uppercase font-bold mb-2 flex items-center">
            <Zap size={12} className="mr-1" /> System Insights
          </h3>
          {loadingAI ? (
            <div className="animate-pulse space-y-2">
              <div className="h-2 bg-brand-gray-dark w-full" />
              <div className="h-2 bg-brand-gray-dark w-3/4" />
            </div>
          ) : aiInsights ? (
            <div className="space-y-3">
              {aiInsights.lowStockAlerts?.length > 0 && (
                <div className="text-brand-orange">
                  <span className="font-bold flex items-center"><AlertTriangle size={10} className="mr-1" /> LOW STOCK:</span>
                  {aiInsights.lowStockAlerts.slice(0, 2).map((s: string, i: number) => <div key={i}>• {s}</div>)}
                </div>
              )}
              <div className="text-brand-gray-light">
                <span className="font-bold flex items-center"><TrendingUp size={10} className="mr-1" /> TRENDING:</span>
                {aiInsights.trendingSuggestions?.slice(0, 2).map((s: any, i: number) => <div key={i}>• {s.name}</div>)}
              </div>
            </div>
          ) : (
            <p className="text-brand-gray-dark italic">Analyzing market trends...</p>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <motion.div
            layout
            key={product.id}
            className="group bg-brand-gray-deep border-2 border-brand-gray-dark hover:border-brand-orange transition-all p-4 relative"
          >
            <div className="aspect-video mb-4 overflow-hidden bg-black">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100 grayscale hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-sans font-bold text-lg uppercase tracking-tight">{product.name}</h3>
              <span className="font-sans text-brand-orange font-bold">${product.price}</span>
            </div>
            
            <p className="text-brand-gray-light text-xs font-sans mb-4 line-clamp-2">{product.description}</p>
            
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-sans uppercase bg-brand-gray-dark px-2 py-0.5 rounded">{product.category}</span>
                {product.stock < 5 && <span className="text-[10px] font-sans uppercase text-brand-orange">Low Stock</span>}
              </div>
              <button className="bg-brand-orange text-black p-2 hover:bg-white transition-colors">
                <ShoppingCart size={18} />
              </button>
            </div>

            {/* AI Price Comparison Tooltip */}
            <div className="mt-4 pt-4 border-t border-brand-gray-dark opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="flex items-center text-[10px] font-sans text-brand-gray-light">
                 <DollarSign size={10} className="mr-1" />
                 <span>AI Market Price: </span>
                 <span className="ml-1 font-bold">
                   {aiInsights?.priceComparisons?.find((p: any) => p.itemName.includes(product.name))?.marketAverage || `$${(product.price * 1.1).toFixed(0)} - $${(product.price * 1.3).toFixed(0)}`}
                 </span>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
