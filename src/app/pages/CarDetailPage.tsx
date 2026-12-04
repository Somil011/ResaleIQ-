import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Heart,
  Share2,
  Calendar,
  Gauge,
  Fuel,
  MapPin,
  Shield,
  BadgeCheck,
  ShoppingCart,
  MessageCircle,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../api/axios';
import { resolveCarImageUrl } from '../utils/imageUrl';

export function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  
  // Cart State
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);

  // Test Drive State
  const [isRequestingTestDrive, setIsRequestingTestDrive] = useState(false);
  const [testDriveSuccess, setTestDriveSuccess] = useState(false);
  const [testDriveError, setTestDriveError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await api.get(`/cars/${id}`);
        setCar(response.data);
      } catch (err) {
        console.error("Failed to fetch car details:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    setCartError(null);
    try {
      await api.post('/cart/', { car_id: parseInt(id!) });
      navigate('/cart');
    } catch (err: any) {
      console.error("Failed to add to cart:", err);
      const msg = err.response?.data?.detail || "Failed to add to cart.";
      setCartError(msg);
      // If already in cart, just go to cart
      if (err.response?.status === 400 && msg === "Car already in cart") {
        navigate('/cart');
      }
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleTestDriveRequest = async () => {
    setIsRequestingTestDrive(true);
    setTestDriveError(null);
    try {
      await api.post(`/cars/${id}/test-drive`);
      setTestDriveSuccess(true);
      setTimeout(() => setTestDriveSuccess(false), 5000);
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Failed to submit test drive request.";
      setTestDriveError(msg);
    } finally {
      setIsRequestingTestDrive(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08090b]">
        <Loader2 className="w-12 h-12 text-[#fb8500] animate-spin" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-[#08090b] p-4">
        <h2 className="text-2xl font-bold mb-4">Vehicle Not Found</h2>
        <button 
          onClick={() => navigate('/marketplace')}
          className="px-6 py-2 bg-[#fb8500] text-[#08090b] font-bold rounded-full hover:bg-[#fb8500]/80 transition-all"
        >
          Return to Marketplace
        </button>
      </div>
    );
  }

  const galleryImages = car.images && car.images.length > 0 ? car.images : [car.image];

  return (
    <div className="min-h-screen py-24 bg-[#08090b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: Image and Details */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0c0e14] rounded-3xl border border-white/5 overflow-hidden shadow-2xl"
            >
              {/* Main Image View */}
              <div className="relative aspect-video">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    src={resolveCarImageUrl(galleryImages[activeImage])}
                    alt={car.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop';
                    }}
                  />
                </AnimatePresence>
                
                <div className="absolute top-6 right-6 flex gap-3">
                  <button className="p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 transition-all">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-[#fb8500] text-[#08090b] font-bold text-xs tracking-widest uppercase flex items-center gap-2 shadow-[0_0_15px_rgba(251,133,0,0.3)]">
                  <BadgeCheck className="w-4 h-4" />
                  AI Verified
                </div>
              </div>

              {/* Thumbnails */}
              {galleryImages.length > 1 && (
                <div className="p-4 flex gap-3 overflow-x-auto hide-scrollbar bg-white/5">
                  {galleryImages.map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative flex-shrink-0 w-24 aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                        activeImage === idx ? 'border-[#fb8500]' : 'border-transparent'
                      }`}
                    >
                      <img src={resolveCarImageUrl(img)} className="w-full h-full object-cover" />
                      {activeImage !== idx && <div className="absolute inset-0 bg-black/40" />}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0c0e14] rounded-3xl border border-white/5 p-8 shadow-xl"
            >
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  {car.title}
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#fb8500]" />
                    Mumbai, India
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#fb8500]" />
                    {car.year} Model
                  </span>
                  <span className="flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-[#fb8500]" />
                    {(car.km_driven / 1000).toFixed(0)}K Kilometers
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Fuel</p>
                  <p className="font-medium flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-[#fb8500]" />
                    {car.fuel}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Transmission</p>
                  <p className="font-medium">{car.transmission}</p>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold border-l-4 border-[#fb8500] pl-4">Description</h3>
                <p className="text-gray-400 leading-relaxed font-light">
                  {car.description}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Pricing and Actions */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-br from-[#0c0e14] to-[#161922] rounded-3xl border border-white/5 p-8 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#fb8500]/5 blur-3xl rounded-full" />
                
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">AI Valued Price</p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-black text-[#fb8500] tracking-tight">
                    ₹{(car.price / 100000).toFixed(2)}
                  </span>
                  <span className="text-xl font-light text-gray-500 uppercase">Lakh</span>
                </div>

                {car.damage_score !== undefined && car.damage_score !== null ? (
                  <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2.5">
                    <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-gray-500">
                      <span>AI Damage Score</span>
                      <span className="text-white text-sm">{Math.round(car.damage_score * 100)}%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400">Condition Level:</span>
                      <span className={`font-semibold px-2.5 py-0.5 rounded-full text-[10px] border ${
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
                  <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <span className="text-[10px] uppercase font-semibold text-gray-500 tracking-wider">
                      Damage assessment unavailable
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={isAddingToCart}
                    className="w-full py-4 rounded-2xl bg-[#fb8500] text-[#08090b] font-bold text-sm uppercase tracking-widest hover:shadow-[0_10px_30px_rgba(251,133,0,0.3)] transition-all flex items-center justify-center gap-3 group disabled:opacity-70"
                  >
                    {isAddingToCart ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <ShoppingCart className="w-5 h-5 transition-transform group-hover:scale-110" />
                    )}
                    Reserve Now
                  </button>
                  {cartError && (
                    <p className="text-red-500 text-[10px] text-center">{cartError}</p>
                  )}
                  
                  {/* Test Drive Section */}
                  <div className="pt-2">
                    {!testDriveSuccess ? (
                      <button 
                        onClick={handleTestDriveRequest}
                        disabled={isRequestingTestDrive}
                        className="w-full py-4 rounded-2xl border border-white/10 text-white font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                      >
                        {isRequestingTestDrive ? (
                          <Loader2 className="w-5 h-5 animate-spin text-[#fb8500]" />
                        ) : (
                          <Calendar className="w-5 h-5 text-[#fb8500]" />
                        )}
                        Apply for Test Drive
                      </button>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full py-4 rounded-2xl bg-green-500/10 border border-green-500/30 text-green-500 flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">Request Submitted</span>
                      </motion.div>
                    )}
                    
                    {testDriveError && (
                      <p className="text-red-500 text-[10px] mt-2 text-center">{testDriveError}</p>
                    )}
                  </div>

                  <button className="w-full py-4 rounded-2xl border border-white/10 text-white font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-3">
                    <MessageCircle className="w-5 h-5 text-[#fb8500]" />
                    Chat with Expert
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#0c0e14] rounded-3xl border border-white/5 p-8 shadow-xl"
              >
                <h3 className="font-bold mb-6 flex items-center gap-3">
                  <Shield className="w-5 h-5 text-[#fb8500]" />
                  Trust Guarantee
                </h3>
                <div className="space-y-4 text-sm text-gray-400">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <span className="flex items-center gap-3">
                      Verified Documentation
                    </span>
                    <BadgeCheck className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <span className="flex items-center gap-3">
                      Clean History
                    </span>
                    <BadgeCheck className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <span className="flex items-center gap-3">
                      AI Price Analysis
                    </span>
                    <BadgeCheck className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
