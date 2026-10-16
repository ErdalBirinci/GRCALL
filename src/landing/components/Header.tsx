import { ShieldCheck, Menu, X, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfilePreview } from './UserProfilePreview';

interface HeaderProps {
  onJoinClick: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export function Header({ onJoinClick, isLoggedIn, onLogout }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // `Trainings` anchors to the catalog section the GRCALL shell adds to the home page.
  const navLinks = [
    { name: 'Why GRCHub?', href: '#why-grchub' },
    { name: 'Features', href: '#features' },
    { name: 'Training', href: '#learn' },
    { name: 'Trainings', href: '#trainings' },
    { name: 'Terms', href: '#glossary' },
  ];

  return (
    <header className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[95%] max-w-6xl ${
      scrolled ? 'bg-[#Fdfbf7] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl py-3 px-6' : 'bg-transparent py-4 px-6 rounded-xl'
    }`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-[#ffdc58] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <span className="font-heading text-2xl font-black tracking-tight text-black">GRC<span className="text-[#ff6b6b]">HUB</span></span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center bg-white border-2 border-black px-6 py-2 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-black hover:text-[#7c3aed] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <UserProfilePreview />
              <button 
                onClick={onLogout}
                aria-label="Sign out"
                className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-black bg-white hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all"
                title="Logout"
              >
                <LogOut className="w-4 h-4 text-black" />
              </button>
            </>
          ) : (
            <button
              onClick={onJoinClick}
              className="px-6 py-3 rounded-xl bg-[#7c3aed] text-white text-sm font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Join the Platform
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="grcall-mobile-nav"
          className="md:hidden p-2 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="grcall-mobile-nav"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-4 md:hidden bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-base font-bold text-black hover:bg-[#ffdc58] border-2 border-transparent hover:border-black rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-4">
                {isLoggedIn ? (
                  <div className="flex flex-col gap-4">
                    <UserProfilePreview />
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if (onLogout) onLogout();
                      }}
                      className="block w-full text-center px-5 py-3 rounded-xl bg-white text-black font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-2"
                    >
                      <LogOut className="w-5 h-5" /> Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onJoinClick();
                    }}
                    className="block w-full text-center px-5 py-3 rounded-xl bg-[#7c3aed] text-white font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                  >
                    Join the Platform
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
