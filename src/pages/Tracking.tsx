import React, { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const TrackingPage: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [tracking, setTracking] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock tracking data
    setTracking({
      id: orderId || 'TBS-9921-X',
      status: 'In Transit',
      location: 'Outback Hub 04',
      eta: '2 Days',
      steps: [
        { label: 'Order Confirmed', date: 'Oct 12, 10:30 AM', completed: true },
        { label: 'Picked & Packed', date: 'Oct 12, 02:15 PM', completed: true },
        { label: 'Shipped from Warehouse', date: 'Oct 13, 09:00 AM', completed: true },
        { label: 'Arrived at Sorting Facility', date: 'Oct 13, 11:45 PM', completed: true },
        { label: 'Out for Delivery', date: 'Pending', completed: false },
      ]
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="font-graffiti text-5xl text-brand-orange neon-text-orange mb-4">Track Your Gear</h1>
        <p className="font-sans text-brand-gray-light text-sm uppercase tracking-widest">Enter your order ID to see where your kit is.</p>
      </div>

      <form onSubmit={handleTrack} className="flex gap-4 mb-12">
        <input 
          type="text" 
          placeholder="ORDER ID (e.g. TBS-XXXX)" 
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="flex-grow bg-black/40 border-2 border-brand-gray-dark px-6 py-4 font-sans text-white focus:border-brand-orange outline-none transition-colors"
        />
        <button className="bg-brand-orange text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-all">
          Track
        </button>
      </form>

      {tracking && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-black/60 border-2 border-brand-orange p-8 rounded-lg font-sans relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 bg-brand-orange text-black px-4 py-1 font-bold text-xs">TBS SYSTEM v2.4</div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <span className="text-brand-gray-dark text-[10px] uppercase block mb-1">Status</span>
              <span className="text-brand-orange font-bold text-lg uppercase">{tracking.status}</span>
            </div>
            <div>
              <span className="text-brand-gray-dark text-[10px] uppercase block mb-1">Current Location</span>
              <span className="text-white font-bold text-lg uppercase">{tracking.location}</span>
            </div>
            <div>
              <span className="text-brand-gray-dark text-[10px] uppercase block mb-1">Estimated Arrival</span>
              <span className="text-brand-gray-light font-bold text-lg uppercase">{tracking.eta}</span>
            </div>
          </div>

          <div className="space-y-8 relative">
            <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-brand-gray-dark" />
            
            {tracking.steps.map((step: any, i: number) => (
              <div key={i} className="flex items-start relative z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-6 ${step.completed ? 'bg-brand-orange text-black' : 'bg-brand-gray-dark text-brand-gray-light'}`}>
                  {step.completed ? <CheckCircle size={16} /> : <Clock size={16} />}
                </div>
                <div>
                  <h4 className={`text-sm font-bold uppercase ${step.completed ? 'text-white' : 'text-brand-gray-dark'}`}>{step.label}</h4>
                  <p className="text-[10px] text-brand-gray-dark">{step.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-brand-gray-dark flex justify-between items-center">
            <div className="flex items-center text-xs text-brand-gray-light">
              <MapPin size={14} className="mr-2" />
              <span>Destination: Sector 7 Outback</span>
            </div>
            <button className="text-[10px] text-brand-orange hover:underline uppercase font-bold">Contact Courier</button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
