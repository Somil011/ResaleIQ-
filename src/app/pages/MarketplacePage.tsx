import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, BadgeCheck, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../api/axios';
import { resolveCarImageUrl } from '../utils/imageUrl';

export function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [cars, setCars] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await api.get("/cars/");
        setCars(res.data);
      } catch (err) {
        console.error("Failed to fetch cars:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCars();
  }, []);

  const filters = ['All', 'SUV', 'Sedan', 'Hatchback', 'Electric'];

  const filteredCars = cars.filter(car => 
    (activeFilter === 'All' || (car.type || 'SUV') === activeFilter) &&
    (car.title || car.name).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#08090b] text-white pt-24 pb-20 relative overflow-hidden">
      
      {/* Background Decorative Rings */}
      <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full border border-white/5 opacity-40 pointer-events-none mix-blend-screen" />
      <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full border border-[#fb8500]/10 opacity-20 pointer-events-none blur-3xl bg-[#fb8500]/10" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="relative mb-16">
          <div className="absolute -top-12 left-0 text-[10vw] font-black uppercase tracking-[0.1em] text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
            INVENTORY
          </div>
          <div className="pt-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-light mb-4"
            >
              Exclusive <span className="font-bold text-[#fb8500]">Collection</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 font-light max-w-2xl tracking-wide"
            >
              Discover meticulously inspected, AI-valued pre-owned vehicles. Uncompromising quality meets intelligent pricing.
            </motion.p>
          </div>
        </div>

        {/* Dashboard Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#0c0e14] border border-white/5 p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center justify-between gap-4 mb-12 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-20 sticky top-24"
        >
          {/* Search */}
          <div className="relative w-full md:w-[400px] flex-shrink-0">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search make or model..."
              className="w-full bg-white/5 border-none rounded-full py-3.5 pl-12 pr-6 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#fb8500] transition-all"
            />
          </div>

          {/* Quick Filters */}
          <div className="w-full overflow-x-auto flex items-center gap-2 px-2 hide-scrollbar">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex-shrink-0 px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
                  activeFilter === filter 
                    ? 'bg-[#fb8500] text-[#08090b] shadow-[0_0_15px_rgba(251,133,0,0.3)]' 
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <button className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full border border-white/10 items-center justify-center hover:border-[#fb8500] hover:text-[#fb8500] transition-colors group">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 group-hover:text-[#fb8500] transition-colors" />
          </button>
        </motion.div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          <AnimatePresence>
            {filteredCars.map((car, index) => (
              <motion.div
                key={car.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link to={`/car/${car.id}`} className="block h-full group">
                  <div className="h-full bg-[#0c0e14] rounded-3xl overflow-hidden border border-white/5 hover:border-[#fb8500]/30 transition-all duration-500 relative shadow-xl hover:shadow-[0_20px_50px_rgba(251,133,0,0.1)] flex flex-col">
                    
                    {/* Image Header with Gradient Overlay */}
                    <div className="relative h-[280px] w-full overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e14] via-transparent to-transparent z-10" />
                      <img
                        src={resolveCarImageUrl(car.image)}
                        alt={car.title}
                        className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop';
                        }}
                      />
                      
                      {/* Top Badges */}
                      <div className="absolute top-5 left-5 z-20 flex gap-2">
                        {(car.bestDeal ?? true) && (
                          <span className="px-3 py-1 bg-[#fb8500] text-[#08090b] text-[10px] uppercase font-black tracking-widest rounded-full mix-blend-screen shadow-[0_0_10px_rgba(251,133,0,0.5)]">
                            Hot Deal
                          </span>
                        )}
                        <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase font-medium tracking-widest rounded-full">
                          AI Verified
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="px-8 pb-8 pt-2 flex flex-col flex-grow z-20 -mt-6">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest mb-2 font-semibold">
                            <MapPin className="w-3 h-3 text-[#fb8500]" />
                            {car.location || 'Mumbai, IN'}
                            {(car.verified ?? true) && (
                              <span className="ml-2 flex items-center text-[#fb8500]">
                                <BadgeCheck className="w-3 h-3 mr-1" /> Verified
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-medium text-white group-hover:text-[#fb8500] transition-colors leading-tight">
                            {car.title}
                          </h3>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#fb8500] group-hover:border-[#fb8500] transition-colors duration-300">
                          <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#08090b]" />
                        </div>
                      </div>

                      {/* Tech Specs */}
                      <div className="grid grid-cols-3 gap-0 border-y border-white/5 py-4 mb-6 text-center">
                        <div className="border-r border-white/5">
                          <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Year</p>
                          <p className="text-sm text-gray-300 font-light">{car.year}</p>
                        </div>
                        <div className="border-r border-white/5">
                          <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Milage</p>
                          <p className="text-sm text-gray-300 font-light">{(car.km_driven / 1000).toFixed(0)}k</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Fuel</p>
                          <p className="text-sm text-gray-300 font-light">{car.fuel}</p>
                        </div>
                      </div>

                      {/* AI Damage Score & Condition */}
                      <div className="mb-6 text-left">
                        {car.damage_score !== undefined && car.damage_score !== null ? (
                          <div className="flex flex-col gap-1.5 p-3 rounded-2xl border border-white/5 bg-white/[0.02]">
                            <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-gray-500">
                              <span>AI Damage Score</span>
                              <span className="text-white">{Math.round(car.damage_score * 100)}%</span>
                            </div>
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-gray-400">Condition:</span>
                              <span className={`font-semibold px-2 py-0.5 rounded-full text-[9px] border ${
                                car.damage_score <= 0.2
                                  ? 'bg-green-500/10 text-green-500 border-green-500/20'
                                  : car.damage_score >= 0.8
                                    ? 'bg-red-500/10 text-red-500 border-red-500/20'
                                    : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                              }`}>
                                {car.damage_score <= 0.2 ? 'Low Damage' : car.damage_score >= 0.8 ? 'High Damage' : 'Medium Damage'}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-3 rounded-2xl border border-white/5 bg-white/[0.01] text-center">
                            <span className="text-[10px] uppercase font-semibold text-gray-600 tracking-wider">
                              Damage assessment unavailable
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Footer Price */}
                      <div className="mt-auto flex items-end justify-between">
                        <div>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">AI Valued Price</p>
                          <p className="text-2xl font-black text-[#fb8500] tracking-tight">
                            ₹{(car.price / 100000).toFixed(2)} <span className="text-sm font-light text-gray-400 tracking-normal">Lakh</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCars.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <Search className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-2xl font-light mb-2">No vehicles found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
      
      {/* Global styles for hiding scrollbar in filters */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
