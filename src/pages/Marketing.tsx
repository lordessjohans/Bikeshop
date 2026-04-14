import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Megaphone, Copy, CheckCircle, Loader2 } from 'lucide-react';
import { generateFacebookAd } from '../lib/gemini';

export const MarketingPage: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [ads, setAds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName) return;
    setLoading(true);
    const generatedAds = await generateFacebookAd(productName, description);
    setAds(generatedAds);
    setLoading(false);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="font-graffiti text-5xl text-brand-orange neon-text-orange mb-4">Marketing Dept</h1>
        <p className="font-sans text-brand-gray-light text-sm uppercase tracking-widest">Generate street-ready Facebook ads for your gear.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Input Form */}
        <div className="bg-black/60 border-2 border-brand-orange p-6 rounded-lg h-fit">
          <h3 className="font-sans text-brand-orange font-bold uppercase mb-6 flex items-center">
            <Megaphone size={16} className="mr-2" /> Ad Generator
          </h3>
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block font-sans text-[10px] text-brand-gray-light uppercase tracking-widest mb-2">Product Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Urban Assault Skateboard"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full bg-brand-gray-deep border border-brand-gray-dark px-4 py-3 font-sans text-sm focus:border-brand-orange outline-none text-white transition-colors"
              />
            </div>
            <div>
              <label className="block font-sans text-[10px] text-brand-gray-light uppercase tracking-widest mb-2">Product Description (Optional)</label>
              <textarea 
                placeholder="Key features, vibe, or special offers..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full bg-brand-gray-deep border border-brand-gray-dark px-4 py-3 font-sans text-sm focus:border-brand-orange outline-none text-white transition-colors resize-none"
              />
            </div>
            <button 
              type="submit"
              disabled={loading || !productName}
              className="w-full bg-brand-orange text-black font-bold py-4 uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center disabled:opacity-50 disabled:hover:bg-brand-orange"
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : 'Generate Ads'}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          <div className="bg-black/40 border-2 border-brand-gray-dark p-6 rounded-lg min-h-[400px]">
            <h3 className="font-sans text-white font-bold uppercase mb-6">Generated Copy</h3>

            {ads.length === 0 && !loading ? (
              <div className="flex flex-col items-center justify-center h-64 text-brand-gray-dark font-sans italic">
                <Megaphone size={48} className="mb-4 opacity-20" />
                <p>Enter a product to generate Facebook ad copy.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {ads.map((ad, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="bg-brand-gray-deep border border-brand-gray-dark p-6 hover:border-brand-orange transition-all group relative"
                  >
                    <div className="absolute top-0 right-0 bg-brand-gray-dark text-brand-gray-light px-2 py-1 text-[10px] font-bold uppercase group-hover:bg-brand-orange group-hover:text-black transition-colors">
                      Option {i + 1}
                    </div>
                    <p className="font-sans text-sm text-white whitespace-pre-wrap leading-relaxed mt-2">
                      {ad}
                    </p>
                    <div className="mt-6 flex justify-end">
                      <button 
                        onClick={() => copyToClipboard(ad, i)}
                        className={`flex items-center text-xs font-bold uppercase px-4 py-2 transition-colors ${
                          copiedIndex === i 
                            ? 'bg-green-500 text-black' 
                            : 'bg-brand-gray-dark text-white hover:bg-brand-orange hover:text-black'
                        }`}
                      >
                        {copiedIndex === i ? (
                          <><CheckCircle size={14} className="mr-2" /> Copied</>
                        ) : (
                          <><Copy size={14} className="mr-2" /> Copy to Clipboard</>
                        )}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
