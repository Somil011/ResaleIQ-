import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Shield, TrendingUp, Zap, Facebook, Twitter, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import heroCarImg from '../../assets/hero-car.png';

export function HomePage() {
  const features = [
    {
      icon: Brain,
      title: 'AI Price Prediction',
      description: 'Machine learning algorithms predict accurate resale values',
    },
    {
      icon: Shield,
      title: 'Damage Detection',
      description: 'Computer vision detects dents, scratches, and defects',
    },
    {
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Real-time comparison with current market trends',
    },
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Get your car valuation in seconds',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0e14] text-white">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Huge background text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] z-0 pointer-events-none select-none w-full text-center">
          <h1 className="text-[14vw] font-black uppercase tracking-[0.1em] text-white/[0.03] whitespace-nowrap">
            VALUATION
          </h1>
        </div>

        {/* Car Image Container */}
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-6xl mx-auto flex justify-center mt-12"
        >
          <img 
            src={heroCarImg} 
            alt="Sleek Sports Car" 
            className="w-full h-auto object-contain scale-110 md:scale-125 saturate-150 contrast-125" 
            style={{ filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.9))' }} 
          />
        </motion.div>

        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute left-[5%] md:left-[8%] top-[35%] md:top-[40%] max-w-[280px] z-20"
        >
          <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 font-light">
            ResaleIQ Pro is the evolution of the most sophisticated AI-powered car valuation platform ever created.
          </p>
          <Link to="/predict" className="group flex items-center gap-4 text-xs font-semibold tracking-[0.2em] uppercase hover:text-[#fb8500] transition-colors">
            Explore More
            <span className="w-12 h-[1px] bg-gray-400 group-hover:bg-[#fb8500] transition-all duration-300 relative flex items-center">
              <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-[#fb8500] absolute -right-1" />
            </span>
          </Link>
        </motion.div>

        {/* Right Social Links */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden md:flex absolute right-[5%] top-1/2 -translate-y-1/2 flex-col gap-8 z-20"
        >
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>
        </motion.div>

        {/* Bottom Progress/3D View UI mock */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-[8%] left-0 w-full px-[5%] md:px-[8%] flex flex-col md:flex-row items-center justify-between z-20 space-y-6 md:space-y-0"
        >
          <div className="flex items-center gap-4 text-sm font-light text-gray-400 w-full md:w-auto">
            <span className="text-xs">01</span>
            <div className="w-32 h-[1px] bg-white/20 relative">
               <div className="absolute left-0 top-0 h-full w-1/4 bg-white/80"></div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest">3D View</span>
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full border border-gray-600"></div>
              <div className="w-10 h-[1px] bg-gray-600"></div>
              <div className="relative flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#fb8500]/20 border border-[#fb8500] z-10 flex items-center justify-center shadow-[0_0_15px_rgba(251,133,0,0.4)]">
                   <div className="w-1.5 h-1.5 bg-[#fb8500] rounded-full"></div>
                </div>
              </div>
              <div className="w-10 h-[1px] bg-gray-600 -ml-[1px]"></div>
              <div className="w-2 h-2 rounded-full border border-gray-600"></div>
            </div>
          </div>

          <div className="hidden md:flex w-full md:w-auto justify-end">
            <Link to="/predict" className="w-14 h-14 hidden md:flex items-center justify-center group relative cursor-pointer">
              {/* Hexagon shape using CSS borders or SVG. Let's use simple border for now or rotate square */}
              <div className="absolute inset-0 border border-white/20 rotate-45 group-hover:border-[#fb8500]/50 transition-colors"></div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors relative z-10" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Powered by AI Section Adapted for Dark Theme */}
      <section className="py-24 bg-[#08090b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light mb-4 tracking-wide text-white">
              Powered by <span className="font-bold text-[#fb8500]">ResaleIQ</span>
            </h2>
            <p className="text-lg text-gray-400 font-light">
              Cutting-edge technology for accurate predictions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-[#0c0e14] border border-white/5 hover:border-[#fb8500]/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#fb8500]/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-[#fb8500]" />
                </div>
                <h3 className="text-xl font-medium mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-[#0c0e14]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#fb8500]/5 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h2 className="text-4xl md:text-5xl font-light mb-6 text-white tracking-wide">
            Ready to <span className="font-bold">Get Started?</span>
          </h2>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            Join thousands of users who trust ResaleIQ Pro for smart car transactions
          </p>
          <Link
            to="/predict"
            className="inline-flex items-center gap-3 px-10 py-4 border border-[#fb8500] text-[#fb8500] text-sm uppercase tracking-widest hover:bg-[#fb8500] hover:text-white transition-all duration-500 group"
          >
            Start Free Prediction
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
