import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PRACTICE_PROFILE } from '../data/dossier';
import { useAtelier } from '../context/AtelierContext';
import { ColophonFooter } from '../components/ColophonFooter';

const TOPIC_OPTIONS = [
  'Academic Collaboration',
  'Research & MoU',
  'Guest Lecture / Keynote',
  'Incubation & Innovation',
  'Administrative Inquiry',
];

const TIMELINE_OPTIONS = [
  'Immediate (This Month)',
  'Current Semester',
  'Next Academic Term',
  'Annual Event / Convocation',
];

const VISITOR_OPTIONS = [
  'Partner University / Institute',
  'Industry / R&D Organization',
  'Faculty / Student Delegation',
];

interface FormState {
  name: string;
  organization: string;
  email: string;
  topics: string[];
  timeline: string;
  category: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  topics?: string;
  message?: string;
}

export const DispatchPage: React.FC = () => {
  const { triggerToast } = useAtelier();

  const [form, setForm] = useState<FormState>({
    name: '',
    organization: '',
    email: '',
    topics: ['Academic Collaboration'],
    timeline: TIMELINE_OPTIONS[0],
    category: VISITOR_OPTIONS[0],
    message: '',
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    timestamp: string;
    snapshot: FormState;
  } | null>(null);

  const validate = (state: FormState): FormErrors => {
    const errors: FormErrors = {};
    if (state.name.trim().length < 2) {
      errors.name = 'Please enter your name or designation.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      errors.email = 'Please provide a valid institutional email address.';
    }
    if (state.topics.length === 0) {
      errors.topics = 'Select at least one subject area.';
    }
    if (state.message.trim().length < 20) {
      errors.message = 'Please include a brief note (minimum 20 characters).';
    }
    return errors;
  };

  const errors = validate(form);

  const toggleTopic = (item: string) => {
    setTouched((prev) => ({ ...prev, topics: true }));
    setForm((prev) => {
      const exists = prev.topics.includes(item);
      return {
        ...prev,
        topics: exists
          ? prev.topics.filter((d) => d !== item)
          : [...prev.topics, item],
      };
    });
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      triggerToast(`${label} copied to clipboard`);
    } catch {
      triggerToast(`${label}: ${value}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      topics: true,
      message: true,
    });

    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      triggerToast('Please review the highlighted fields');
      return;
    }

    const code = `OFF-${Math.random().toString(36).substring(2, 6).toUpperCase()}-26`;
    const now = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    setReceipt({
      referenceId: code,
      timestamp: now,
      snapshot: { ...form },
    });
    triggerToast(`Correspondence logged (${code})`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col"
    >
      {/* Header */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 pb-8 border-b border-line">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
          Office of the Director
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mt-2 text-ink">
          Correspondence &amp; Appointments
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-muted max-w-2xl">
          Official communication channel for academic partnerships, visiting lectures, research collaborations, and institutional inquiries (demonstration form).
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 flex-1">
        {/* Left Office Cards */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Compact Director Card */}
          <div className="p-5 rounded-xl border border-line bg-surface flex items-center gap-4 shadow-sm">
            <img
              src={PRACTICE_PROFILE.portraitSrc}
              alt={PRACTICE_PROFILE.portraitAlt}
              className="w-16 h-16 rounded-lg object-cover object-top border border-line shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display font-semibold text-base text-ink truncate">
                {PRACTICE_PROFILE.fullName}
              </div>
              <div className="text-xs text-muted leading-snug">
                {PRACTICE_PROFILE.salutation}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(PRACTICE_PROFILE.email, 'Official email')}
            className="w-full text-left p-5 rounded-xl border border-line bg-surface hover:border-accent transition-colors group shadow-sm"
          >
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-accent" />
                Official Email (Mock)
              </span>
              <Copy className="w-3.5 h-3.5 group-hover:text-accent transition-colors" />
            </div>
            <div className="mt-2 font-mono text-xs sm:text-sm text-ink break-all">
              {PRACTICE_PROFILE.email}
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(PRACTICE_PROFILE.telephone, 'Office line')}
            className="w-full text-left p-5 rounded-xl border border-line bg-surface hover:border-accent transition-colors group shadow-sm"
          >
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-accent" />
                Directorate Office Line
              </span>
              <Copy className="w-3.5 h-3.5 group-hover:text-accent transition-colors" />
            </div>
            <div className="mt-2 font-mono text-xs text-ink">
              {PRACTICE_PROFILE.telephone}
            </div>
          </button>

          <div className="p-5 rounded-xl border border-line bg-surface space-y-2 shadow-sm">
            <div className="text-xs text-muted inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              Campus Address (Mock)
            </div>
            <div className="text-sm font-semibold text-ink">
              {PRACTICE_PROFILE.instituteName}
            </div>
            <div className="text-xs text-muted">
              {PRACTICE_PROFILE.officeLocation} · {PRACTICE_PROFILE.location}
            </div>
            <div className="text-xs text-ink font-mono pt-1">
              {PRACTICE_PROFILE.officeHours}
            </div>
          </div>
        </aside>

        {/* Right Form / Confirmation */}
        <div className="lg:col-span-8">
          {receipt ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-line bg-surface p-6 sm:p-10 space-y-7 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
                <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Inquiry Recorded (Mock Submission)</span>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded bg-elevated border border-line text-ink">
                  {receipt.referenceId}
                </span>
              </div>

              <div>
                <h2 className="font-display text-3xl font-semibold text-ink">
                  Thank you, {receipt.snapshot.name}.
                </h2>
                <p className="mt-2 text-sm text-muted max-w-xl leading-relaxed">
                  Your message has been logged in this demonstration interface. In production, the Office of the Director would reply to{' '}
                  <span className="text-ink font-mono">{receipt.snapshot.email}</span>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5 border-t border-b border-line text-xs">
                <div>
                  <div className="text-muted">Timestamp</div>
                  <div className="mt-1 font-mono text-ink">{receipt.timestamp}</div>
                </div>
                <div>
                  <div className="text-muted">Institution / Organization</div>
                  <div className="mt-1 font-medium text-ink">
                    {receipt.snapshot.organization || 'Not specified'}
                  </div>
                </div>
                <div>
                  <div className="text-muted">Subject Areas</div>
                  <div className="mt-1 font-medium text-ink">
                    {receipt.snapshot.topics.join(', ')}
                  </div>
                </div>
                <div>
                  <div className="text-muted">Timeline &amp; Category</div>
                  <div className="mt-1 font-medium text-ink">
                    {receipt.snapshot.timeline} · {receipt.snapshot.category}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy(receipt.referenceId, 'Reference ID')}
                  className="px-4 py-2.5 rounded-md border border-line text-xs font-medium text-ink hover:bg-elevated transition-colors"
                >
                  Copy Reference ID
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setForm({
                      name: '',
                      organization: '',
                      email: '',
                      topics: ['Academic Collaboration'],
                      timeline: TIMELINE_OPTIONS[0],
                      category: VISITOR_OPTIONS[0],
                      message: '',
                    });
                    setTouched({});
                  }}
                  className="px-5 py-2.5 rounded-md bg-navy text-white text-xs font-medium hover:opacity-95 transition-opacity"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-line bg-surface p-6 sm:p-8 space-y-7 shadow-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="office-name"
                    className="block text-xs font-semibold text-ink mb-2"
                  >
                    Name / Designation *
                  </label>
                  <input
                    id="office-name"
                    type="text"
                    value={form.name}
                    onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Dean, Academic Affairs"
                    className="w-full rounded-md bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
                  />
                  {touched.name && errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="office-org"
                    className="block text-xs font-semibold text-ink mb-2"
                  >
                    University / Organization
                  </label>
                  <input
                    id="office-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, organization: e.target.value }))
                    }
                    placeholder="e.g., Partner Engineering College"
                    className="w-full rounded-md bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="office-email"
                  className="block text-xs font-semibold text-ink mb-2"
                >
                  Official Email Address *
                </label>
                <input
                  id="office-email"
                  type="email"
                  value={form.email}
                  onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="office@institution-example.edu"
                  className="w-full rounded-md bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
                />
                {touched.email && errors.email && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
                )}
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink mb-2.5">
                  Subject Area *
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOPIC_OPTIONS.map((item) => {
                    const active = form.topics.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleTopic(item)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-navy text-white border-navy'
                            : 'bg-canvas border-line text-muted hover:text-ink hover:border-accent'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                {touched.topics && errors.topics && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.topics}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <span className="block text-xs font-semibold text-ink mb-2.5">
                    Preferred Schedule
                  </span>
                  <div className="space-y-2">
                    {TIMELINE_OPTIONS.map((t) => {
                      const active = form.timeline === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, timeline: t }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs flex items-center justify-between transition-colors ${
                            active
                              ? 'bg-elevated border-accent text-ink font-medium'
                              : 'bg-canvas border-line text-muted hover:text-ink'
                          }`}
                        >
                          <span>{t}</span>
                          {active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-ink mb-2.5">
                    Sender Category
                  </span>
                  <div className="space-y-2">
                    {VISITOR_OPTIONS.map((s) => {
                      const active = form.category === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, category: s }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs flex items-center justify-between transition-colors ${
                            active
                              ? 'bg-elevated border-accent text-ink font-medium'
                              : 'bg-canvas border-line text-muted hover:text-ink'
                          }`}
                        >
                          <span>{s}</span>
                          {active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="office-message"
                    className="block text-xs font-semibold text-ink"
                  >
                    Message / Proposal Summary *
                  </label>
                  <span className="font-mono text-[11px] text-muted">
                    {form.message.length} chars
                  </span>
                </div>
                <textarea
                  id="office-message"
                  rows={4}
                  value={form.message}
                  onBlur={() => setTouched((p) => ({ ...p, message: true }))}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Please outline the purpose of correspondence, proposed dates, or collaboration details..."
                  className="w-full rounded-md bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent resize-y transition-colors"
                />
                {touched.message && errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-muted">
                  Demonstration form · No external data transmission
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy text-white text-xs font-medium hover:opacity-95 transition-opacity"
                >
                  <span>Submit Correspondence</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <ColophonFooter />
    </motion.div>
  );
};
