import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  CAPABILITIES_MATRIX,
  MILESTONES,
  PRACTICE_PROFILE,
} from '../data/dossier';
import { ColophonFooter } from '../components/ColophonFooter';

export const DossierPage: React.FC = () => {
  const [selectedAxisCode, setSelectedAxisCode] = useState(
    CAPABILITIES_MATRIX[0].code
  );
  const [activeMilestone, setActiveMilestone] = useState<string>(
    MILESTONES[0].period
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col"
    >
      {/* Top Profile Hero with Mandatory Director Portrait */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 pb-14 border-b border-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              Director&apos;s Profile · Representative Mock Data
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-ink">
              {PRACTICE_PROFILE.fullName}
            </h1>
            <p className="font-display italic text-lg text-accent">
              {PRACTICE_PROFILE.salutation}
            </p>
            <p className="text-base text-muted leading-relaxed max-w-2xl">
              {PRACTICE_PROFILE.executiveMessage}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-surface border border-line text-ink">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                {PRACTICE_PROFILE.instituteName}
              </span>
              <span className="px-3.5 py-1.5 rounded-md bg-elevated border border-line text-ink font-mono text-[11px]">
                {PRACTICE_PROFILE.availability}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[340px] rounded-xl border border-line bg-surface p-3 shadow-md">
              <div className="aspect-[3/3.6] rounded-lg overflow-hidden border border-line bg-elevated">
                <img
                  src={PRACTICE_PROFILE.portraitSrc}
                  alt={PRACTICE_PROFILE.portraitAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="pt-3 px-1 text-center text-xs text-muted">
                Official Mock Portrait · {PRACTICE_PROFILE.fullName}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-b border-line bg-surface">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-14">
          <div className="mb-8">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              01 · Vision &amp; Ethos
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mt-1.5 text-ink">
              Foundational Leadership Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRACTICE_PROFILE.philosophyPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-line bg-canvas p-6 space-y-3"
              >
                <span className="font-mono text-xs text-accent font-medium">
                  {pillar.index}
                </span>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tenure Chronology */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-14 border-b border-line">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              02 · Academic Tenure (Mock Chronology)
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mt-1.5 text-ink">
              Leadership Appointments
            </h2>
          </div>
          <span className="text-xs text-muted">
            Select any entry for key highlights
          </span>
        </div>

        <div className="space-y-3">
          {MILESTONES.map((item) => {
            const active = activeMilestone === item.period;
            return (
              <div
                key={item.period}
                onMouseEnter={() => setActiveMilestone(item.period)}
                onClick={() => setActiveMilestone(item.period)}
                className={`rounded-xl border p-6 transition-colors cursor-pointer ${
                  active
                    ? 'border-accent bg-surface shadow-sm'
                    : 'border-line bg-surface/60 hover:bg-surface'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-3 flex items-center gap-3">
                    <span className="font-mono text-xs text-accent font-medium">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {item.year}
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.institution}
                    </h3>
                    <div className="text-xs text-muted mt-0.5">
                      {item.role} · {item.location}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <p className="text-sm text-muted leading-relaxed">
                      {item.summary}
                    </p>
                    {active && (
                      <div className="pt-2 border-t border-line text-xs text-ink font-mono">
                        {item.contextualNote}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Governance & Accreditation Matrix */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              03 · Institutional Stewardship
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mt-1.5 text-ink">
              Academic &amp; Governance Portfolio
            </h2>
          </div>

          <Link
            to="/office"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-navy text-white text-xs font-medium hover:opacity-95 transition-opacity"
          >
            <span>Contact the Office</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CAPABILITIES_MATRIX.map((axis) => {
            const active = selectedAxisCode === axis.code;
            return (
              <div
                key={axis.code}
                onMouseEnter={() => setSelectedAxisCode(axis.code)}
                onClick={() => setSelectedAxisCode(axis.code)}
                className={`rounded-xl border p-6 transition-colors ${
                  active
                    ? 'border-accent bg-surface shadow-sm'
                    : 'border-line bg-surface/70 hover:bg-surface'
                }`}
              >
                <div className="font-mono text-[10.5px] tracking-wider uppercase text-accent font-medium mb-2">
                  {axis.code}
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-2">
                  {axis.domain}
                </h3>
                <p className="text-sm text-muted leading-relaxed pb-5 mb-5 border-b border-line">
                  {axis.thesis}
                </p>

                <ul className="space-y-4">
                  {axis.instruments.map((inst) => (
                    <li key={inst.name}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">
                          {inst.name}
                        </span>
                        <span className="font-mono text-[10px] text-accent shrink-0">
                          {inst.maturity}
                        </span>
                      </div>
                      <div className="text-xs text-muted mt-0.5">
                        {inst.specification}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <ColophonFooter />
    </motion.div>
  );
};
