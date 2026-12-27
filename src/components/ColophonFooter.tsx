import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Landmark } from 'lucide-react';
import { PRACTICE_PROFILE } from '../data/dossier';

export const ColophonFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto bg-navy-deep text-white border-t-2 border-accent">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Institutional Mark */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-md bg-white/10 border border-accent/50 flex items-center justify-center text-white">
                <Landmark className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-semibold text-lg text-white leading-tight">
                  {PRACTICE_PROFILE.fullName}
                </div>
                <div className="text-[11px] text-white/65">
                  {PRACTICE_PROFILE.salutation}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/75 max-w-md leading-relaxed">
              {PRACTICE_PROFILE.instituteName}. {PRACTICE_PROFILE.motto}
            </p>
            <p className="text-[11px] text-amber-200/80">
              {PRACTICE_PROFILE.sampleNote}
            </p>
          </div>

          {/* Office Information */}
          <div className="md:col-span-4 space-y-2 text-xs text-white/75">
            <div className="font-mono uppercase tracking-wider text-amber-200/90 text-[10px] mb-2">
              Office of the Director
            </div>
            <div className="text-white">{PRACTICE_PROFILE.officeLocation}</div>
            <div>{PRACTICE_PROFILE.location}</div>
            <div>{PRACTICE_PROFILE.officeHours}</div>
            <div className="font-mono text-[11px] text-white/85 pt-1">
              {PRACTICE_PROFILE.email}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 flex flex-col gap-2.5 md:items-end text-sm">
            <div className="font-mono uppercase tracking-wider text-amber-200/90 text-[10px] mb-1">
              Directory
            </div>
            <Link
              to="/initiatives"
              className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              Institutional Initiatives <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/profile"
              className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              Director Profile <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/office"
              className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              Office &amp; Correspondence <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="mt-1 text-amber-200/90 hover:text-white transition-colors inline-flex items-center gap-1 text-xs font-medium"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to Top
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Mandatory Incubation Center Credit */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/70">
          <span>
            © 2026 {PRACTICE_PROFILE.instituteName}. Mock leadership showcase.
          </span>
          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-200 hover:text-white underline underline-offset-4 decoration-amber-200/50 hover:decoration-white transition-colors font-medium inline-flex items-center gap-1"
          >
            <span>Designed by Incubation Center, DYPCOEI</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
