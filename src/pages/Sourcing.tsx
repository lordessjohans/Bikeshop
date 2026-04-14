import React, { useState } from 'react';
import { sourceProducts } from '../lib/gemini';
import Papa from 'papaparse';
import { Search, Upload, FileText, Loader2, ExternalLink, Package, DollarSign, User } from 'lucide-react';
import { motion } from 'motion/react';

export const SourcingPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [bulkMarkup, setBulkMarkup] = useState<string>('');
  const [pushedCount, setPushedCount] = useState(0);

  const handleAISource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword) return;
    setLoading(true);
    const data = await sourceProducts(keyword);
    // Add default markup field to each item
    const formattedData = data.map((item: any) => ({
      ...item,
      markup: 0,
      originalPrice: item.price || item.Price || "$0"
    }));
    setResults(prev => [...prev, ...formattedData]);
    setLoading(false);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const formattedData = results.data.map((item: any) => ({
          ...item,
          markup: 0,
          originalPrice: item.price || item.Price || "$0"
        }));
        setResults(prev => [...prev, ...formattedData]);
        setUploading(false);
      },
      error: (error) => {
        console.error("CSV Error:", error);
        setUploading(false);
      }
    });
  };

  const applyBulkMarkup = () => {
    const markupVal = parseFloat(bulkMarkup);
    if (isNaN(markupVal)) return;
    setResults(prev => prev.map(item => ({ ...item, markup: markupVal })));
  };

  const calculateFinalPrice = (original: string, markupPercent: number) => {
    const numeric = parseFloat(original.replace(/[^0-9.]/g, ''));
    if (isNaN(numeric)) return original;
    const final = numeric * (1 + markupPercent / 100);
    return `$${final.toFixed(2)}`;
  };

  const pushToStore = (index: number) => {
    // In a real app, this would call an API
    setResults(prev => prev.filter((_, i) => i !== index));
    setPushedCount(prev => prev + 1);
  };

  const pushAllToStore = () => {
    setPushedCount(prev => prev + results.length);
    setResults([]);
  };

  const keywords = ["bike matrix", "motors", "parts", "motorbike", "gas powered bike", "e bike", "skateboards"];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="font-graffiti text-5xl text-brand-orange neon-text-orange mb-4">Market Sourcing</h1>
        <p className="font-sans text-brand-gray-light text-sm uppercase tracking-widest">Source new inventory from Alibaba & AliExpress using AI or CSV.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Controls */}
        <div className="space-y-8">
          <div className="bg-black/60 border-2 border-brand-orange p-6 rounded-lg">
            <h3 className="font-sans text-brand-orange font-bold uppercase mb-4 flex items-center">
              <Search size={16} className="mr-2" /> AI Scraper
            </h3>
            <form onSubmit={handleAISource} className="space-y-4">
              <div className="flex flex-wrap gap-2 mb-4">
                {keywords.map(k => (
                  <button 
                    key={k}
                    type="button"
                    onClick={() => setKeyword(k)}
                    className={`text-[10px] font-sans px-2 py-1 border border-brand-gray-dark hover:border-brand-orange transition-colors ${keyword === k ? 'bg-brand-orange text-black' : ''}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <input 
                type="text" 
                placeholder="Custom keyword..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full bg-brand-gray-deep border border-brand-gray-dark px-4 py-2 font-sans text-sm focus:border-brand-orange outline-none"
              />
              <button 
                disabled={loading}
                className="w-full bg-brand-orange text-black font-bold py-2 uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center"
              >
                {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : 'Search Market'}
              </button>
            </form>
          </div>

          <div className="bg-black/60 border-2 border-brand-gray-dark p-6 rounded-lg">
            <h3 className="font-sans text-brand-gray-light font-bold uppercase mb-4 flex items-center">
              <Upload size={16} className="mr-2" /> CSV Import
            </h3>
            <label className="block w-full border-2 border-dashed border-brand-gray-dark hover:border-brand-orange transition-colors p-8 text-center cursor-pointer group">
              <input type="file" accept=".csv" onChange={handleCSVUpload} className="hidden" />
              <FileText className="mx-auto mb-2 text-brand-gray-dark group-hover:text-brand-orange" size={32} />
              <span className="font-sans text-xs text-brand-gray-dark group-hover:text-white">Click to upload product list</span>
              {uploading && <Loader2 className="animate-spin mx-auto mt-2 text-brand-orange" size={16} />}
            </label>
          </div>
        </div>

        {/* Results / Pending Box */}
        <div className="lg:col-span-2">
          <div className="bg-black/40 border-2 border-brand-gray-dark p-6 rounded-lg min-h-[400px] relative">
            {pushedCount > 0 && (
              <div className="absolute top-2 right-2 bg-brand-orange text-black px-3 py-1 text-[10px] font-bold uppercase animate-bounce">
                {pushedCount} Items Pushed to Store!
              </div>
            )}

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <h3 className="font-sans text-white font-bold uppercase">Pending Approval ({results.length})</h3>
              
              {results.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-brand-gray-deep border border-brand-gray-dark px-2 py-1">
                    <span className="text-[10px] text-brand-gray-light mr-2 uppercase">Bulk Markup %</span>
                    <input 
                      type="number" 
                      value={bulkMarkup}
                      onChange={(e) => setBulkMarkup(e.target.value)}
                      className="w-12 bg-transparent text-white text-xs outline-none"
                    />
                  </div>
                  <button 
                    onClick={applyBulkMarkup}
                    className="bg-brand-gray-dark text-white text-[10px] px-3 py-1.5 uppercase hover:bg-brand-orange hover:text-black transition-colors"
                  >
                    Apply
                  </button>
                  <button 
                    onClick={pushAllToStore}
                    className="bg-brand-orange text-black text-[10px] px-3 py-1.5 font-bold uppercase hover:bg-white transition-colors"
                  >
                    Push All
                  </button>
                </div>
              )}
              
              <button onClick={() => setResults([])} className="text-[10px] font-sans text-brand-gray-dark hover:text-brand-orange uppercase">Clear All</button>
            </div>

            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-brand-gray-dark font-sans italic">
                <Package size={48} className="mb-4 opacity-20" />
                <p>No pending items. Source new gear to begin.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {results.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={i} 
                    className="bg-brand-gray-deep border border-brand-gray-dark p-4 hover:border-brand-orange transition-all group"
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-sans font-bold text-brand-orange uppercase">{item.name || item.ProductName}</h4>
                          <div className="text-right">
                            <span className="text-[10px] text-brand-gray-dark line-through block">{item.originalPrice}</span>
                            <span className="font-sans text-white font-bold">{calculateFinalPrice(item.originalPrice, item.markup)}</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] font-sans mb-4">
                          <div className="flex items-center text-brand-gray-light">
                            <User size={12} className="mr-1" />
                            <span>Supplier: {item.supplier || item.Supplier || 'Unknown'}</span>
                          </div>
                          <div className="flex items-center text-brand-orange">
                            <DollarSign size={12} className="mr-1" />
                            <span>Market Fit: {item.fitReason || 'Sourced from CSV'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-row md:flex-col items-end gap-2 w-full md:w-auto">
                        <div className="flex items-center bg-black/40 border border-brand-gray-dark px-2 py-1 w-full md:w-24">
                          <span className="text-[8px] text-brand-gray-light mr-1 uppercase">Markup %</span>
                          <input 
                            type="number" 
                            value={item.markup}
                            onChange={(e) => {
                              const newResults = [...results];
                              newResults[i].markup = parseFloat(e.target.value) || 0;
                              setResults(newResults);
                            }}
                            className="w-full bg-transparent text-white text-xs outline-none text-right"
                          />
                        </div>
                        <button 
                          onClick={() => pushToStore(i)}
                          className="w-full md:w-auto bg-brand-orange text-black text-[10px] px-4 py-2 font-bold uppercase hover:bg-white transition-colors"
                        >
                          Approve & Push
                        </button>
                      </div>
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
