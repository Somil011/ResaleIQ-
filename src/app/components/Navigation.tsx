import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Car, Home, ShoppingCart, MessageSquare, LayoutDashboard, Store, LogOut, Menu, X, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/predict', label: 'Predict Price', icon: Car },
    { path: '/marketplace', label: 'Marketplace', icon: Store },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  const actionLinks = [
    { path: '/cart', label: 'Cart', icon: ShoppingCart },
    { path: '/chat', label: 'Chat', icon: MessageSquare },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#08090b]/95 backdrop-blur-md border-b border-[#fb8500]/10 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group relative z-10 text-white">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg overflow-hidden bg-white/5 border border-white/10 group-hover:border-[#fb8500]/50 transition-colors">
              <Car className="w-4 h-4 text-[#fb8500]" />
            </div>
            <span className="text-sm font-light tracking-[0.2em] uppercase">
              Resale<span className="font-bold text-[#fb8500]">IQ</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 translate-x-[4%]">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative group py-2"
              >
                <span className={`text-[11px] uppercase tracking-[0.15em] transition-colors duration-300 font-medium ${
                  isActive(link.path) ? 'text-[#fb8500]' : 'text-gray-400 group-hover:text-white'
                }`}>
                  {link.label}
                </span>
                <span className={`absolute bottom-0 left-0 h-[1px] bg-[#fb8500] transition-all duration-300 ${
                  isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Actions & Sell */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-4">
              {actionLinks.map((link) => (
                <Link key={link.path} to={link.path} className="text-gray-400 hover:text-[#fb8500] transition-colors">
                  <link.icon className="w-4 h-4" />
                </Link>
              ))}
            </div>

            <div className="w-[1px] h-4 bg-gray-700"></div>

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <User className="w-4 h-4" />
                  <span className="hidden lg:inline">{user?.name}</span>
                </div>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-gray-400 hover:text-white text-[11px] uppercase tracking-widest font-medium transition-colors"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-10 p-2 text-gray-400 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-0 left-0 w-full h-screen bg-[#08090b] transition-transform duration-500 ease-in-out ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col h-full pt-24 px-8 pb-12">
          <div className="flex flex-col gap-6">
            {[...navLinks, ...actionLinks].map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between group py-2 border-b border-white/5"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  <link.icon className={`w-5 h-5 ${isActive(link.path) ? 'text-[#fb8500]' : 'text-gray-500 group-hover:text-[#fb8500]'} transition-colors`} />
                  <span className={`text-sm uppercase tracking-widest ${isActive(link.path) ? 'text-white' : 'text-gray-400 group-hover:text-white'} transition-colors`}>
                    {link.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-4">
            {isAuthenticated ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                  navigate('/login');
                }}
                className="flex items-center justify-center gap-2 w-full py-4 border border-red-500/50 text-red-500 text-sm uppercase tracking-widest font-bold hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-4 border border-white/20 text-white text-sm uppercase tracking-widest font-bold hover:bg-white/10 transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
