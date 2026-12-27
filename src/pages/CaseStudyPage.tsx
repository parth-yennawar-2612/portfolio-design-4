import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTIFACTS } from '../data/artifacts';
import { ArtworkPlate } from '../components/ArtworkPlate';
import { ComparisonAperture } from '../components/ComparisonAperture';
import { ColophonFooter } from '../components/ColophonFooter';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const currentIdx = ARTIFACTS.findIndex((a) => a.slug === slug);
  const artifact = currentIdx >= 0 ? ARTIFACTS[currentIdx] : ARTIFACTS[0];
  const nextArtifact =
    ARTIFACTS[(currentIdx >= 0 ? currentIdx + 1 : 1) % ARTIFACTS.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  return (
    <motion.div
      key={artifact.slug}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col"
    >
      {/* Top Initiative Header */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to="/initiatives"
            className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Initiatives</span>
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
            Initiative Report {artifact.index} · {artifact.year}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.08] max-w-4xl text-ink">
          {artifact.title}
        </h1>
        <p className="mt-4 text-lg text-muted max-w-3xl leading-relaxed">
          {artifact.subtitle}
        </p>

        {/* Key Benchmarks Strip */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {artifact.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-line bg-surface p-4 shadow-sm"
            >
              <div className="text-xs text-muted">{metric.label}</div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-1">
                {metric.value}
              </div>
              {metric.unit && (
                <div className="font-mono text-[11px] text-accent mt-0.5">
                  {metric.unit}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Hero Visual */}
        <figure className="mt-10 rounded-xl overflow-hidden border border-line bg-surface shadow-sm">
          <div className="aspect-[16/9] w-full">
            <ArtworkPlate
              imageSrc={artifact.imageSrc}
              imageAlt={artifact.imageAlt}
              index={artifact.index}
              className="w-full h-full"
            />
          </div>
          <figcaption className="px-5 py-3 border-t border-line flex flex-wrap justify-between gap-2 font-mono text-[11px] text-muted bg-elevated/40">
            <span>{artifact.client} — Institutional View</span>
            <span>{artifact.location}</span>
          </figcaption>
        </figure>
      </div>

      {/* Main Content Split: Sticky Summary + Narrative */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Sticky Details */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 rounded-xl border border-line bg-surface p-6 space-y-6 shadow-sm">
            <div className="pb-3 border-b border-line flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-accent">
              <span>Initiative Dossier</span>
              <span className="text-muted">{artifact.year}</span>
            </div>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs text-muted">Sponsoring Unit</dt>
                <dd className="mt-0.5 font-medium text-ink">{artifact.client}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Leadership Role</dt>
                <dd className="mt-0.5 font-medium text-ink">{artifact.role}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Implementation Window</dt>
                <dd className="mt-0.5 font-medium text-ink">{artifact.timeline}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Primary Objective</dt>
                <dd className="mt-1 text-muted leading-relaxed">
                  {artifact.coreObjective}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Infrastructure Scope</dt>
                <dd className="mt-1 text-muted leading-relaxed">
                  {artifact.technicalArchitecture}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-line">
              <div className="text-xs text-muted mb-2.5">Key Elements</div>
              <div className="flex flex-wrap gap-1.5">
                {artifact.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-elevated border border-line font-mono text-[10.5px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Narrative */}
        <article className="lg:col-span-8 space-y-12">
          {artifact.sections.map((section) => (
            <section key={section.id} className="space-y-5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium block">
                {section.plateNumber}
              </span>

              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                {section.heading}
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-muted leading-relaxed">
                {section.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {section.pullQuote && (
                <blockquote className="my-8 p-6 sm:p-8 rounded-xl bg-surface border border-line border-l-4 border-l-accent shadow-sm">
                  <p className="font-display italic text-xl sm:text-2xl text-ink leading-snug">
                    “{section.pullQuote.quote}”
                  </p>
                  <footer className="mt-3 font-mono text-xs text-muted">
                    — {section.pullQuote.attribution}
                  </footer>
                </blockquote>
              )}

              <figure className="rounded-xl border border-line bg-surface overflow-hidden shadow-sm">
                <div className="aspect-[16/9] w-full">
                  <ArtworkPlate
                    imageSrc={artifact.imageSrc}
                    imageAlt={section.visualCaption}
                    variant={section.visualVariant}
                    index={artifact.index}
                    mode="blueprint"
                    className="w-full h-full"
                  />
                </div>
                <figcaption className="px-5 py-3 border-t border-line font-mono text-[11px] text-muted bg-elevated/40">
                  {section.visualCaption}
                </figcaption>
              </figure>
            </section>
          ))}

          {/* Interactive Comparison */}
          <ComparisonAperture
            comparison={artifact.comparison}
            indexCode={artifact.index}
            imageSrc={artifact.imageSrc}
            imageAlt={artifact.imageAlt}
          />
        </article>
      </div>

      {/* Next Initiative Card */}
      <div className="border-t border-line bg-elevated/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <button
            type="button"
            onClick={() => navigate(`/initiatives/${nextArtifact.slug}`)}
            className="group w-full text-left rounded-xl border border-line bg-surface p-6 sm:p-8 hover:border-accent transition-colors shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
                Next Initiative · {nextArtifact.index}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-ink group-hover:text-accent transition-colors">
                {nextArtifact.title}
              </div>
              <div className="text-sm text-muted">
                {nextArtifact.discipline} · {nextArtifact.location}
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="hidden sm:block w-28 h-20 rounded-lg overflow-hidden border border-line">
                <ArtworkPlate
                  imageSrc={nextArtifact.imageSrc}
                  imageAlt={nextArtifact.imageAlt}
                  index={nextArtifact.index}
                  className="w-full h-full"
                />
              </div>
              <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center group-hover:opacity-90 transition-opacity">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </button>
        </div>
      </div>

      <ColophonFooter />
    </motion.div>
  );
};
