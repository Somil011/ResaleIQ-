import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../api/axios';
import { resolveCarImageUrl } from '../utils/imageUrl';

export function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/cart/');
      setCartItems(response.data);
    } catch (err: any) {
      console.error("Failed to fetch cart:", err);
      setError("Failed to load cart items.");
    } finally {
      setIsLoading(false);
    }
  };

  const removeItem = async (id: number) => {
    try {
      await api.delete(`/cart/${id}`);
      setCartItems(cartItems.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const handleCheckout = async () => {
    setIsProcessingCheckout(true);
    setError(null);
    try {
      await api.post('/checkout/');
      setCheckoutSuccess(true);
      setCartItems([]);
      setTimeout(() => {
        navigate('/marketplace');
      }, 5000);
    } catch (err: any) {
      console.error("Checkout failed:", err);
      setError(err.response?.data?.detail || "Checkout failed. Please try again.");
    } finally {
      setIsProcessingCheckout(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.car.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08090b]">
        <Loader2 className="w-12 h-12 text-[#fb8500] animate-spin" />
      </div>
    );
  }

  if (checkoutSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#08090b] text-white p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Payment Successful!</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Your order has been placed successfully. You will receive a confirmation email shortly.
            Redirecting you to the marketplace...
          </p>
          <button
            onClick={() => navigate('/marketplace')}
            className="px-8 py-3 rounded-full bg-[#fb8500] text-[#08090b] font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(251,133,0,0.4)] transition-all"
          >
            Go to Marketplace
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 bg-[#08090b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent uppercase tracking-tighter">
            Your Cart
          </h1>
          <p className="text-gray-500 font-light tracking-widest uppercase text-xs">
            {cartItems.length} {cartItems.length === 1 ? 'Vehicle' : 'Vehicles'} Selected
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-24 bg-[#0c0e14] rounded-3xl border border-white/5">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white/5 flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-gray-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto font-light">
              Looks like you haven't added any dream machines to your cart yet.
            </p>
            <button
              onClick={() => navigate('/marketplace')}
              className="px-10 py-4 rounded-full bg-[#fb8500] text-[#08090b] font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(251,133,0,0.3)] transition-all"
            >
              Explore Inventory
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence>
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-[#0c0e14] rounded-3xl border border-white/5 p-6 hover:border-[#fb8500]/30 transition-all shadow-xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#fb8500] opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="relative w-full md:w-56 h-40 rounded-2xl overflow-hidden shadow-2xl">
                        <img
                          src={resolveCarImageUrl(item.car.image)}
                          alt={item.car.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop';
                          }}
                        />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between py-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-2xl font-bold mb-2 group-hover:text-[#fb8500] transition-colors">
                              {item.car.title}
                            </h3>
                            <div className="flex gap-4 text-[10px] text-gray-500 uppercase tracking-widest font-medium">
                              <span>{item.car.year} Model</span>
                              <span className="w-1 h-1 rounded-full bg-gray-700 self-center" />
                              <span>{item.car.fuel}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-3 rounded-xl bg-white/5 text-gray-500 hover:bg-red-500/10 hover:text-red-500 transition-all border border-transparent hover:border-red-500/20"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="flex items-end justify-between mt-6">
                          <div className="flex items-center gap-4 text-gray-400 text-sm">
                            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/5">
                              Qty: {item.quantity}
                            </span>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Price</p>
                            <p className="text-3xl font-black text-[#fb8500] tracking-tighter">
                              ₹{(item.car.price / 100000).toFixed(2)}
                              <span className="text-sm font-light text-gray-500 ml-1 uppercase">Lakh</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-[#0c0e14] to-[#161922] rounded-3xl border border-white/10 p-8 sticky top-28 shadow-2xl overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#fb8500]/5 blur-3xl rounded-full" />
                
                <h2 className="text-xs font-bold mb-8 uppercase tracking-[0.3em] text-gray-500">Checkout Summary</h2>

                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-light">Subtotal</span>
                    <span className="font-bold">₹{(subtotal / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-light">Processing & Tax (5%)</span>
                    <span className="font-bold">₹{(tax / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="h-px bg-white/5 my-2"></div>
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Grand Total</span>
                    <div className="text-right">
                      <span className="text-4xl font-black text-[#fb8500] tracking-tighter">
                        ₹{(total / 100000).toFixed(2)}
                      </span>
                      <span className="text-sm font-light text-gray-500 uppercase ml-1">Lakh</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={handleCheckout}
                    disabled={isProcessingCheckout}
                    className="w-full py-5 rounded-2xl bg-[#fb8500] text-[#08090b] font-black text-sm uppercase tracking-[0.2em] hover:shadow-[0_10px_40px_rgba(251,133,0,0.3)] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isProcessingCheckout ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        Pay & Place Order
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  
                  {error && (
                    <p className="text-red-500 text-[10px] text-center font-medium">{error}</p>
                  )}

                  <button
                    onClick={() => navigate('/marketplace')}
                    className="w-full py-4 rounded-2xl border border-white/5 text-gray-400 hover:text-white hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-widest"
                  >
                    Continue Shopping
                  </button>
                </div>

                <div className="mt-10 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-4 text-gray-500">
                    <div className="p-2 rounded-lg bg-white/5">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white">Secure Checkout</p>
                      <p className="text-[9px] font-light">SSL Encrypted Payment Processing</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
