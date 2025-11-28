import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'news', label: 'News' },
    { id: 'fixtures', label: 'Fixtures' },
    { id: 'table', label: 'Table' },
    { id: 'stats', label: 'Stats' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 border-b ${scrolled
        ? 'bg-black/60 backdrop-blur-xl border-white/10 py-2'
        : 'bg-transparent border-transparent py-4'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('home')}>
            <img
              src="/cannons-wood-logo.png"
              alt="Cannons Wood FC"
              className="w-12 h-12 object-contain"
            />
            <div className="flex flex-col">
              <h1 className="text-white font-black text-xl tracking-tight leading-none drop-shadow-md">CANNONS WOOD FC</h1>
              <span className="text-cw-red text-[10px] tracking-[0.2em] font-bold leading-none mt-1 group-hover:text-white transition-colors uppercase">Thurlow Nunn FDS</span>
            </div>
          </div>

          {/* Desktop Nav - Minimalist Glass Pills */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center gap-2 p-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === item.id
                    ? 'text-white bg-white/10 shadow-inner-light ring-1 ring-white/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <span className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)] pointer-events-none"></span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-white bg-white/10 border border-white/10 backdrop-blur-md"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav - Glass Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/90 backdrop-blur-xl border-b border-white/10 animate-in slide-in-from-top-2 duration-300">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${activeTab === item.id
                  ? 'bg-cw-red/20 text-white border border-cw-red/30 shadow-glow'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;