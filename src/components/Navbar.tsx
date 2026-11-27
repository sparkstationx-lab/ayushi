import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBestie } from '../context/BestieContext';
import { soundFx } from '../utils/soundFx';

const NAV_LINKS = [
  { to: '/', label: 'Welcome' },
  { to: '/verify', label: 'Verify' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { navigateWithTransition } = useBestie();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (to: string) => {
    setMobileOpen(false);
    navigateWithTransition(to);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFBF2]/95 backdrop-blur-sm border-b-2 border-[#1E1B2E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="font-display font-extrabold text-sm sm:text-base tracking-tight text-[#1E1B2E] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#FF5C97] transition-colors focus-visible:outline-2 focus-visible:outline-[#1E1B2E] rounded"
        >
          THE UNOFFICIAL BESTIE WEBSITE™
        </button>

        {/* Zone 2: 2 clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#1E1B2E]/80"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <button
                key={link.to}
                type="button"
                onClick={() => handleNav(link.to)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#1E1B2E] focus-visible:outline-2 focus-visible:outline-[#1E1B2E] rounded ${
                  active ? 'text-[#1E1B2E]' : ''
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-[#FF5C97] rounded-full"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/secret')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-bold rounded-xl scrap-btn cursor-pointer whitespace-nowrap shrink-0 ${
              pathname === '/secret'
                ? 'bg-[#FF5C97] text-white'
                : 'bg-[#FFF099] text-[#1E1B2E] hover:bg-[#FFD6E8]'
            }`}
          >
            A Personalized Note
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              soundFx.playPop(500);
              setMobileOpen((prev) => !prev);
            }}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white scrap-btn cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="md:hidden border-t-2 border-[#1E1B2E] bg-[#FFFBF2] px-4 py-3 space-y-1.5"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <button
                  key={link.to}
                  type="button"
                  onClick={() => handleNav(link.to)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl font-semibold text-sm cursor-pointer transition-colors ${
                    active ? 'bg-[#FFD6E8] text-[#1E1B2E] border-2 border-[#1E1B2E]' : 'text-[#1E1B2E]/85 hover:bg-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('/secret')}
              className="w-full text-center px-4 py-2.5 mt-2 rounded-xl font-bold text-sm bg-[#FFF099] text-[#1E1B2E] scrap-btn cursor-pointer"
            >
              A Personalized Note
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
