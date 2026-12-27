import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Landmark, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { useAtelier } from '../context/AtelierContext';
import { PRACTICE_PROFILE } from '../data/dossier';

const NAV_ITEMS = [
  { label: 'Overview', path: '/' },
  { label: 'Initiatives', path: '/initiatives' },
  { label: 'Director Profile', path: '/profile' },
  { label: 'Office & Contact', path: '/office' },
];

export const AtelierShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, toggleTheme, toast } = useAtelier();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 240);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isNavActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/initiatives') {
      return (
        location.pathname.startsWith('/initiatives') ||
        location.pathname.startsWith('/works')
      );
    }
    if (path === '/profile') {
      return (
        location.pathname === '/profile' ||
        location.pathname === '/about' ||
        location.pathname === '/dossier'
      );
    }
    if (path === '/office') {
      return (
        location.pathname === '/office' ||
        location.pathname === '/contact' ||
        location.pathname === '/dispatch'
      );
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-canvas text-ink relative flex flex-col">
      {/* Subtle institutional top band */}
      <div className="h-1 w-full bg-navy relative z-50" />

      {/* Top Institutional Utility Bar */}
      <div className="bg-navy-deep text-white/85 text-[11px] border-b border-white/10 hidden sm:block">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 tracking-wide">
            <span className="font-medium text-white">
              {PRACTICE_PROFILE.instituteName}
            </span>
            <span className="text-white/35">|</span>
            <span className="text-white/70">{PRACTICE_PROFILE.location}</span>
          </div>
          <div className="flex items-center gap-4 text-white/75">
            <span>{PRACTICE_PROFILE.officeHours}</span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] uppercase tracking-wider text-amber-200/90">
              Mock Leadership Data
            </span>
          </div>
        </div>
      </div>

      {/* Main Executive Header */}
      <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-md border-b border-line shadow-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Crest & Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3.5 group min-w-0"
          >
            <div className="w-11 h-11 rounded-md bg-navy text-white flex items-center justify-center shrink-0 border border-accent/40 shadow-sm">
              <Landmark className="w-5 h-5" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-display text-base sm:text-lg font-semibold tracking-tight text-ink truncate">
                {PRACTICE_PROFILE.fullName}
              </div>
              <div className="text-[11px] sm:text-xs text-muted truncate">
                {PRACTICE_PROFILE.salutation}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation — Classic Underlined Academic Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="academic-nav-underline"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute left-4 right-4 -bottom-[1px] h-[2px] bg-accent rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'Evening Study' : 'Daylight'} theme`}
              className="w-9 h-9 rounded-md bg-elevated border border-line flex items-center justify-center text-ink hover:border-accent transition-colors"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <Link
              to="/office"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-navy text-white text-xs font-medium tracking-wide hover:opacity-95 transition-opacity"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Write to Office</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-md bg-elevated border border-line flex items-center justify-center text-ink"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden border-t border-line bg-surface overflow-hidden"
            >
              <nav className="px-5 py-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? 'bg-elevated text-ink border-l-2 border-l-accent'
                          : 'text-muted hover:text-ink hover:bg-elevated/60'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-2 mt-2 border-t border-line text-[11px] text-muted">
                  {PRACTICE_PROFILE.sampleNote}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col academic-tint">
        {children}
      </main>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy text-white border border-accent/40 shadow-lg hover:bg-navy-deep hover:-translate-y-0.5 transition-all text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Top</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-6 z-50 bg-navy-deep text-white border border-white/15 px-4 py-3 rounded-lg shadow-2xl text-xs font-medium flex items-center gap-2.5"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
