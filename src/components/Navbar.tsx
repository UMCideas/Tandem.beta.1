import { useState, useEffect } from 'react';
import { Search, Menu, X, Home, Film, Tv, Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/', icon: Home },
    { name: 'MOVIES', path: '/films', icon: Film },
    { name: 'SERIES', path: '/series', icon: Tv },
    { name: 'SPORTS', path: '/sports', icon: Activity },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 font-sans ${isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wide transition-colors ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-primary'}`} />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-white hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link to="/dashboard">
            <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded font-bold text-sm transition-all shadow-[0_0_20px_-5px_rgba(229,9,20,0.5)]">
              Login
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-surface-dark border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 text-lg font-bold uppercase tracking-wide transition-all ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-primary'}`} />
                  {item.name}
                </Link>
              );
            })}
            <div className="h-px bg-white/10 my-2" />
            <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
              <button className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded font-bold transition-all">
                Login
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
