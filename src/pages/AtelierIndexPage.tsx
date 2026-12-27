import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  FlaskConical,
  Quote,
} from 'lucide-react';
import { ARTIFACTS } from '../data/artifacts';
import { PRACTICE_PROFILE } from '../data/dossier';
import { ArtworkPlate } from '../components/ArtworkPlate';
import { ColophonFooter } from '../components/ColophonFooter';

export const AtelierIndexPage: React.FC = () => {
  const featured = ARTIFACTS.slice(0, 3);
  const secondary = ARTIFACTS.slice(3, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col"
    >
      {/* Executive Academic Hero with Mandatory Profile Portrait */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Executive Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-accent">
              <span className="w-6 h-[1.5px] bg-accent" />
              <span>Office of the Director · {PRACTICE_PROFILE.availability}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold tracking-[-0.02em] leading-[1.09] text-ink">
              {PRACTICE_PROFILE.fullName}
            </h1>

            <p className="font-display italic text-lg sm:text-xl text-accent">
              {PRACTICE_PROFILE.salutation}
            </p>

            <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-xl">
              {PRACTICE_PROFILE.philosophyLead}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/initiatives"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-navy text-white text-sm font-medium hover:opacity-95 transition-opacity shadow-sm"
              >
                <span>View Institutional Initiatives</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-surface border border-line text-ink text-sm font-medium hover:border-accent transition-colors"
              >
                <span>Read Director&apos;s Profile</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-accent" />
                {PRACTICE_PROFILE.instituteName}
              </span>
              <span className="inline-flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-accent" />
                Representative Mock Leadership Profile
              </span>
            </div>
          </div>

          {/* Right Framed Executive Profile Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[380px] rounded-xl bg-surface border border-line p-3.5 shadow-lg">
              <div className="relative aspect-[3/3.65] w-full rounded-lg overflow-hidden border border-line bg-elevated">
                <img
                  src={PRACTICE_PROFILE.portraitSrc}
                  alt={PRACTICE_PROFILE.portraitAlt}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-accent" />
              </div>
              <figcaption className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-3">
                <div>
                  <div className="font-display font-semibold text-base text-ink leading-snug">
                    {PRACTICE_PROFILE.fullName}
                  </div>
                  <div className="text-[11px] text-muted">
                    {PRACTICE_PROFILE.instituteShort} · Mock Portrait
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-elevated border border-line font-mono text-[10px] uppercase tracking-wider text-accent shrink-0">
                  Director
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Institutional Key Metrics Ribbon */}
      <section className="bg-navy text-white border-y border-accent/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {PRACTICE_PROFILE.keyStats.map((stat) => (
              <div key={stat.label} className="space-y-1 border-l border-amber-300/40 pl-4">
                <div className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/75 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Director's Message Band */}
      <section className="border-b border-line bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-line shadow-sm">
                <ArtworkPlate
                  imageSrc={PRACTICE_PROFILE.campusImageSrc}
                  imageAlt={PRACTICE_PROFILE.campusImageAlt}
                  index="campus"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                <Quote className="w-4 h-4" />
                <span>Director&apos;s Message</span>
              </div>
              <blockquote className="font-display text-xl sm:text-2xl leading-relaxed text-ink">
                “{PRACTICE_PROFILE.executiveMessage}”
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line">
                <div>
                  <div className="font-semibold text-sm text-ink">
                    {PRACTICE_PROFILE.fullName}
                  </div>
                  <div className="text-xs text-muted">
                    {PRACTICE_PROFILE.instituteName}
                  </div>
                </div>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-ink transition-colors"
                >
                  <span>Full Biography &amp; Tenure</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Initiatives — 3-Column Editorial Grid */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              Institutional Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-1.5 text-ink">
              Key Academic &amp; Campus Initiatives
            </h2>
          </div>
          <Link
            to="/initiatives"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            <span>Explore all {ARTIFACTS.length} initiatives</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featured.map((project) => (
            <Link
              key={project.slug}
              to={`/initiatives/${project.slug}`}
              className="group rounded-xl border border-line bg-surface overflow-hidden hover:border-accent hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-line">
                <ArtworkPlate
                  imageSrc={project.imageSrc}
                  imageAlt={project.imageAlt}
                  index={project.index}
                  className="w-full h-full"
                  interactive
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-accent uppercase tracking-wider mb-2">
                    <span>{project.discipline}</span>
                    <span className="text-muted">{project.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-medium text-ink">
                  <span className="font-mono text-muted">
                    {project.metrics[0]?.value} {project.metrics[0]?.unit}
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:text-accent transition-colors">
                    Read Brief <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Secondary Compact Index Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {secondary.map((project) => (
            <Link
              key={project.slug}
              to={`/initiatives/${project.slug}`}
              className="group rounded-lg border border-line bg-surface p-5 hover:border-accent transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] text-accent">
                  {project.index} · {project.year}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors shrink-0" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-muted line-clamp-2">
                  {project.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Core Leadership Pillars */}
      <section className="border-t border-line bg-elevated/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              Governance Framework
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight mt-1.5 text-ink">
              Guiding Priorities for Higher Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-line bg-surface p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy text-white flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Academic Rigor
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Outcome-based curricula, digital libraries, and faculty development programmes supporting enduring student mastery.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy text-white flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Research &amp; Incubation
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Interdisciplinary laboratories, patent guidance, and campus startup incubation turning concepts into working solutions.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Institutional Integrity
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Transparent Senate governance, universal campus accessibility, and sustainable green infrastructure stewardship.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ColophonFooter />
    </motion.div>
  );
};
