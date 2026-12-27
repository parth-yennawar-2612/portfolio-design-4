import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { ARTIFACTS, DISCIPLINES } from '../data/artifacts';
import { Discipline, ProjectArtifact } from '../types/portfolio';
import { ArtworkPlate } from '../components/ArtworkPlate';
import { ColophonFooter } from '../components/ColophonFooter';

type ViewMode = 'grid' | 'ledger';
type SortField = 'index' | 'year' | 'discipline' | 'client' | 'stack';
type SortDirection = 'asc' | 'desc';

export const WorksArchivePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeDiscipline, setActiveDiscipline] = useState<'All' | Discipline>('All');
  const [sortField, setSortField] = useState<SortField>('index');
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(ARTIFACTS[0].slug);

  const filtered = useMemo(() => {
    const list =
      activeDiscipline === 'All'
        ? [...ARTIFACTS]
        : ARTIFACTS.filter((a) => a.discipline === activeDiscipline);

    list.sort((a: ProjectArtifact, b: ProjectArtifact) => {
      let valA = '';
      let valB = '';
      if (sortField === 'stack') {
        valA = a.stack.join(', ');
        valB = b.stack.join(', ');
      } else {
        valA = a[sortField];
        valB = b[sortField];
      }
      const cmp = valA.localeCompare(valB);
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return list;
  }, [activeDiscipline, sortField, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col"
    >
      {/* Header & Controls */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 pb-8 border-b border-line">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
              Institutional Portfolio · 2023—2026
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mt-2 text-ink">
              Strategic Initiatives
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
              Representative campus development, academic infrastructure, innovation ecosystem, and sustainability programmes (mock records).
            </p>
          </div>

          {/* View Switcher */}
          <div className="inline-flex items-center p-1 rounded-lg bg-surface border border-line self-start md:self-end shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-navy text-white'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Showcase</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('ledger')}
              aria-pressed={viewMode === 'ledger'}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium transition-colors ${
                viewMode === 'ledger'
                  ? 'bg-navy text-white'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Ledger</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {DISCIPLINES.map((disc) => {
              const active = activeDiscipline === disc;
              return (
                <button
                  key={disc}
                  type="button"
                  onClick={() => setActiveDiscipline(disc)}
                  className={`relative px-3.5 py-2 rounded-md text-xs font-medium transition-colors border ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'text-muted hover:text-ink bg-surface border-line hover:border-accent'
                  }`}
                >
                  {disc}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-muted">
            {String(filtered.length).padStart(2, '0')} initiatives
          </span>
        </div>
      </section>

      {/* Main Archive View */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-10 flex-1">
        <LayoutGroup>
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key="grid-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((artifact) => (
                    <motion.article
                      layout
                      key={artifact.slug}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        to={`/initiatives/${artifact.slug}`}
                        className="group rounded-xl border border-line bg-surface overflow-hidden hover:border-accent hover:shadow-md transition-all duration-300 flex flex-col h-full"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-line relative">
                          <ArtworkPlate
                            imageSrc={artifact.imageSrc}
                            imageAlt={artifact.imageAlt}
                            index={artifact.index}
                            className="w-full h-full"
                            interactive
                          />
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy-deep/85 backdrop-blur-sm text-white font-mono text-[10px]">
                            {artifact.index} · {artifact.year}
                          </div>
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                          <div>
                            <div className="flex items-center justify-between text-[11px] font-mono text-accent uppercase tracking-wider mb-2">
                              <span>{artifact.discipline}</span>
                            </div>

                            <h2 className="font-display text-xl font-semibold leading-snug text-ink group-hover:text-accent transition-colors flex items-start justify-between gap-2">
                              <span>{artifact.title}</span>
                              <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 shrink-0 mt-1 transition-opacity" />
                            </h2>

                            <p className="mt-2.5 text-sm text-muted leading-relaxed">
                              {artifact.summary}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
                            <span className="font-mono text-[11px] text-muted">
                              {artifact.location}
                            </span>
                            <span className="text-xs font-medium text-ink group-hover:text-accent transition-colors">
                              View Report →
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="ledger-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-x-auto rounded-xl border border-line bg-surface shadow-sm"
              >
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-line bg-elevated font-mono text-[10.5px] tracking-wider uppercase text-muted">
                      {(
                        [
                          ['index', 'No.'],
                          ['year', 'Year'],
                          ['discipline', 'Category'],
                          ['client', 'Initiative & Committee'],
                          ['stack', 'Focus Areas'],
                        ] as [SortField, string][]
                      ).map(([field, label]) => {
                        const isSorted = sortField === field;
                        return (
                          <th key={field} className="py-3.5 px-5 font-medium">
                            <button
                              type="button"
                              onClick={() => handleSort(field)}
                              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                            >
                              <span>{label}</span>
                              <span className={isSorted ? 'text-accent' : 'opacity-40'}>
                                {isSorted ? (sortDir === 'asc' ? '▲' : '▼') : '↕'}
                              </span>
                            </button>
                          </th>
                        );
                      })}
                      <th className="py-3.5 px-5 text-right font-medium">Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filtered.map((artifact) => {
                      const isExpanded = expandedSlug === artifact.slug;
                      return (
                        <React.Fragment key={artifact.slug}>
                          <motion.tr
                            layout
                            onClick={() =>
                              setExpandedSlug(isExpanded ? null : artifact.slug)
                            }
                            className={`cursor-pointer transition-colors ${
                              isExpanded ? 'bg-elevated/80' : 'hover:bg-elevated/40'
                            }`}
                          >
                            <td className="py-4 px-5 font-mono text-xs text-accent font-medium">
                              {artifact.index}
                            </td>
                            <td className="py-4 px-5 font-mono text-xs text-muted">
                              {artifact.year}
                            </td>
                            <td className="py-4 px-5 text-xs font-medium text-ink">
                              {artifact.discipline}
                            </td>
                            <td className="py-4 px-5">
                              <div className="font-display font-semibold text-base text-ink">
                                {artifact.title}
                              </div>
                              <div className="text-xs text-muted mt-0.5">
                                {artifact.client} · {artifact.location}
                              </div>
                            </td>
                            <td className="py-4 px-5 font-mono text-[11px] text-muted">
                              {artifact.stack.slice(0, 2).join(' · ')}
                            </td>
                            <td className="py-4 px-5 text-right">
                              <span className="inline-block px-3 py-1 rounded border border-line text-xs text-ink bg-surface">
                                {isExpanded ? 'Close' : 'Expand'}
                              </span>
                            </td>
                          </motion.tr>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <tr className="bg-elevated/35">
                                <td colSpan={6} className="p-0">
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                  >
                                    <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                                      <div className="lg:col-span-3 aspect-[16/10] rounded-lg overflow-hidden border border-line">
                                        <ArtworkPlate
                                          imageSrc={artifact.imageSrc}
                                          imageAlt={artifact.imageAlt}
                                          index={artifact.index}
                                          className="w-full h-full"
                                        />
                                      </div>

                                      <div className="lg:col-span-6 space-y-2.5">
                                        <div className="font-mono text-[11px] text-accent uppercase">
                                          {artifact.timeline}
                                        </div>
                                        <p className="text-sm text-ink leading-relaxed">
                                          {artifact.summary}
                                        </p>
                                        <p className="text-xs text-muted pt-1">
                                          <strong className="text-ink font-semibold">
                                            Impact:
                                          </strong>{' '}
                                          {artifact.ledgerNote}
                                        </p>
                                      </div>

                                      <div className="lg:col-span-3 flex flex-col justify-between gap-3">
                                        <div className="grid grid-cols-2 gap-2.5">
                                          {artifact.metrics.slice(0, 2).map((m) => (
                                            <div
                                              key={m.label}
                                              className="p-3 rounded-lg bg-surface border border-line"
                                            >
                                              <div className="text-[10px] text-muted uppercase">
                                                {m.label}
                                              </div>
                                              <div className="font-display text-xl font-semibold mt-0.5 text-ink">
                                                {m.value}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                        <Link
                                          to={`/initiatives/${artifact.slug}`}
                                          className="w-full text-center px-4 py-2.5 rounded-md bg-navy text-white text-xs font-medium hover:opacity-95 transition-opacity"
                                        >
                                          Open Full Brief →
                                        </Link>
                                      </div>
                                    </div>
                                  </motion.div>
                                </td>
                              </tr>
                            )}
                          </AnimatePresence>
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </section>

      <ColophonFooter />
    </motion.div>
  );
};
