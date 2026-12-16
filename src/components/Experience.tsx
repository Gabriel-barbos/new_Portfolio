import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar, ChevronRight, Clock, MapPin, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useOutsideClick } from '@/hooks/use-outside-click';
import { Badge } from './ui/badge';

import amaris from '../assets/amaris_logo.jpg';
import ldc from '../assets/icons/LDC.png';
import scope from '../assets/scope.jpg';
import outlier from '../assets/outiler.avif';
import teacher from '../assets/teacher.png';

interface Job {
  id: string;
  company: string;
  partnerName?: string;
  logo: string;
  partnerLogo?: string;
  logoContainerClass: string;
  logoImgClass: string;
  startDate: string;
  endDate: string | null;
  technologies: string[];
  featured?: boolean;
}

const EXPERIENCES: Job[] = [
  {
    id: 'job1',
    company: 'Amaris Consulting',
    partnerName: 'Louis Dreyfus Company (LDC)',
    logo: amaris,
    partnerLogo: ldc,
    logoContainerClass: 'bg-[#222567] border-indigo-400/35',
    logoImgClass: 'object-contain p-1.5',
    startDate: '2026-06',
    endDate: null,
    technologies: ['Azure', 'ServiceNow', 'Python', 'SolarWinds', 'IT Infrastructure', 'SQL'],
    featured: true,
  },
  {
    id: 'job2',
    company: 'Scope Technology',
    logo: scope,
    logoContainerClass: 'bg-[#002157] border-blue-900/40',
    logoImgClass: 'object-contain p-2',
    startDate: '2023-05',
    endDate: '2026-06',
    technologies: ['TypeScript', 'React', 'Python', 'Node.js', 'IoT', 'RPA', 'Excel'],
  },
  {
    id: 'job3',
    company: 'Outlier',
    logo: outlier,
    logoContainerClass: 'bg-white border-slate-200 dark:border-white/15',
    logoImgClass: 'object-contain p-2',
    startDate: '2024-10',
    endDate: null,
    technologies: ['JavaScript', 'React', 'Python', 'Java', 'AI'],
  },
  {
    id: 'job4',
    company: '',
    logo: teacher,
    logoContainerClass: 'bg-[#f2eee5] border-amber-200/60 dark:border-white/15',
    logoImgClass: 'object-cover',
    startDate: '2024-04',
    endDate: '2024-12',
    technologies: ['Discord', 'Notion', 'Quiz'],
  },
];

// Parse YYYY-MM safely on day 15 so UTC-3 never shifts a month backward
function parseYearMonth(ym: string): { year: number; month: number; date: Date } {
  const [year, month] = ym.split('-').map(Number);
  return { year, month, date: new Date(year, month - 1, 15) };
}

function calculateDuration(
  startDate: string,
  endDate: string | null,
  locale: string
): string | null {
  const start = parseYearMonth(startDate);
  const now = new Date();
  const end = endDate
    ? parseYearMonth(endDate)
    : { year: now.getFullYear(), month: now.getMonth() + 1 };

  const totalMonths = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  if (totalMonths <= 0) return null;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const isPt = locale === 'pt';

  if (years > 0 && months > 0) {
    return isPt
      ? `${years} ${years === 1 ? 'ano' : 'anos'} e ${months} ${months === 1 ? 'mês' : 'meses'}`
      : `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`;
  }
  if (years > 0) {
    return isPt
      ? `${years} ${years === 1 ? 'ano' : 'anos'}`
      : `${years} ${years === 1 ? 'yr' : 'yrs'}`;
  }
  return isPt
    ? `${months} ${months === 1 ? 'mês' : 'meses'}`
    : `${months} ${months === 1 ? 'mo' : 'mos'}`;
}

interface CompanyLogoEmblemProps {
  job: Job;
  companyDisplay: string;
  sizeClass?: string;
  ringClass?: string;
}

const CompanyLogoEmblem: React.FC<CompanyLogoEmblemProps> = ({
  job,
  companyDisplay,
  sizeClass = 'w-16 h-16 sm:w-20 sm:h-20',
  ringClass = 'ring-white dark:ring-[#0b101e]',
}) => (
  <div className="relative shrink-0">
    <div
      className={`${sizeClass} rounded-2xl border overflow-hidden flex items-center justify-center shadow-md ${job.logoContainerClass}`}
    >
      <img
        src={job.logo}
        alt={companyDisplay}
        className={`w-full h-full ${job.logoImgClass}`}
      />
    </div>

    {/* Stacked Circular Client Seal (e.g. LDC on Amaris) */}
    {job.partnerLogo && (
      <div
        title={job.partnerName}
        className={`absolute -bottom-2 -right-2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white ring-4 ${ringClass} shadow-lg flex items-center justify-center p-1.5 overflow-hidden`}
      >
        <img
          src={job.partnerLogo}
          alt={job.partnerName ?? 'Client Logo'}
          className="w-full h-full object-contain"
        />
      </div>
    )}
  </div>
);

const Experience: React.FC = () => {
  const { t, locale } = useLanguage();
  const reduceMotion = Boolean(useReducedMotion());
  const [active, setActive] = useState<Job | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(null);
      }
    };

    if (active) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [active]);

  useOutsideClick(modalRef, () => setActive(null));

  const formatDate = (dateString: string | null) => {
    if (!dateString) return t('experience.present');
    const { date } = parseYearMonth(dateString);
    return date.toLocaleDateString(locale === 'pt' ? 'pt-BR' : 'en-US', {
      year: 'numeric',
      month: 'short',
    });
  };

  const getCompanyDisplay = (job: Job) =>
    job.company || t('experience.companyJob4');

  const getHighlights = (jobId: string): string[] => {
    const raw = (t(`experience.jobs.${jobId}.highlights`) as unknown);
    return Array.isArray(raw) ? raw : [];
  };

  const featuredJob = EXPERIENCES.find((job) => job.featured) ?? EXPERIENCES[0];
  const otherJobs = EXPERIENCES.filter((job) => job.id !== featuredJob.id);

  const featuredCompany = getCompanyDisplay(featuredJob);
  const featuredDuration = calculateDuration(
    featuredJob.startDate,
    featuredJob.endDate,
    locale
  );
  const featuredHighlights = getHighlights(featuredJob.id);

  const handleCardKeyDown = (e: React.KeyboardEvent, job: Job) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActive(job);
    }
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Section Header ───────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-widest mb-4 bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-blue-600 dark:text-sky-400 shadow-sm">
            <Briefcase className="h-3.5 w-3.5" />
            <span>
              {locale === 'pt' ? 'Trajetória Profissional' : 'Career Journey'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {t('experience.title')}
          </h2>
        </div>

        {/* ─── Featured Spotlight Card: Current Role (Amaris & LDC) ───── */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          role="button"
          tabIndex={0}
          onClick={() => setActive(featuredJob)}
          onKeyDown={(e) => handleCardKeyDown(e, featuredJob)}
          className="group relative max-w-4xl mx-auto mb-6 rounded-2xl bg-white/90 dark:bg-[#0b101e]/95 backdrop-blur-xl border border-indigo-200/80 dark:border-indigo-500/30 shadow-xl hover:shadow-2xl hover:border-indigo-400/60 dark:hover:border-indigo-400/50 transition-all duration-300 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {/* Top Brand Accent Bar (Amaris Indigo -> LDC Green) */}
          <div className="h-1 w-full bg-gradient-to-r from-[#2b3087] via-blue-500 to-[#4ea62a]" />

          {/* Subtle Corner Ambient Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-emerald-500/10 dark:bg-emerald-500/15"
            aria-hidden="true"
          />

          <div className="relative z-10 p-6 sm:p-8">
            {/* Top Row: Dual Logo Emblem + Role Meta + Active Pill */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-5">
                <CompanyLogoEmblem
                  job={featuredJob}
                  companyDisplay={featuredCompany}
                  sizeClass="w-16 h-16 sm:w-20 sm:h-20"
                  ringClass="ring-white dark:ring-[#0b101e]"
                />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1 sm:hidden">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {t('experience.currentRole')}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                    {t(`experience.jobs.${featuredJob.id}.position`)}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100">
                      {featuredCompany}
                    </span>
                    <span className="inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                      {t('experience.workingAtLdc')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      <span>
                        {formatDate(featuredJob.startDate)} —{' '}
                        {formatDate(featuredJob.endDate)}
                      </span>
                    </span>

                    {featuredDuration && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md">
                        <Clock className="h-3 w-3 text-emerald-500" />
                        {featuredDuration}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {t(`experience.jobs.${featuredJob.id}.location`)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Desktop Current Role Badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t('experience.currentRole')}
              </div>
            </div>

            {/* Key Impact Highlights */}
            {featuredHighlights.length > 0 && (
              <ul className="mt-5 pt-5 border-t border-slate-200/75 dark:border-white/10 space-y-2">
                {featuredHighlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Bottom Row: Visible Tech Stack + View Details CTA */}
            <div className="mt-6 pt-4 border-t border-slate-200/75 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {featuredJob.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-xs font-medium bg-slate-100 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-white/10"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-950 group-hover:bg-blue-600 dark:group-hover:bg-sky-400 dark:group-hover:text-slate-950 transition-colors self-start sm:self-auto shrink-0">
                <span>{t('experience.viewDetails')}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </motion.div>

        {/* ─── Other Experiences List ───────────────────────────────────── */}
        <ul className="max-w-4xl mx-auto w-full space-y-4">
          {otherJobs.map((job, idx) => {
            const companyDisplay = getCompanyDisplay(job);
            const duration = calculateDuration(job.startDate, job.endDate, locale);

            return (
              <motion.li
                key={job.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActive(job)}
                  onKeyDown={(e) => handleCardKeyDown(e, job)}
                  className="group p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/85 dark:bg-[#0b101e]/85 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-blue-500/45 dark:hover:border-sky-400/45 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 flex-1 min-w-0">
                    <CompanyLogoEmblem
                      job={job}
                      companyDisplay={companyDisplay}
                      sizeClass="w-16 h-16 sm:w-20 sm:h-16"
                      ringClass="ring-white dark:ring-[#0b101e]"
                    />

                    <div className="flex-1 text-center sm:text-left min-w-0 w-full">
                      <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                        {t(`experience.jobs.${job.id}.position`)}
                      </h3>

                      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                        {companyDisplay}
                      </p>

                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            {formatDate(job.startDate)} — {formatDate(job.endDate)}
                          </span>
                        </span>

                        {duration && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md">
                            <Clock className="h-3 w-3" />
                            {duration}
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{t(`experience.jobs.${job.id}.location`)}</span>
                        </span>
                      </div>

                      {/* Visible Tech Stack Pills */}
                      <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-3">
                        {job.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="text-[11px] font-medium bg-slate-100/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-white/10"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center justify-center gap-1 px-4 py-2 text-xs sm:text-sm rounded-full font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0 self-center md:self-auto">
                    <span>{t('experience.viewDetails')}</span>
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* ─── Upgraded Detail Modal ──────────────────────────────────────── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="experience-modal-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[88vh] bg-white dark:bg-[#0c1220] border border-slate-200 dark:border-white/15 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Top Brand Gradient Bar */}
              <div
                className={`h-1.5 w-full shrink-0 ${
                  active.featured
                    ? 'bg-gradient-to-r from-[#2b3087] via-blue-500 to-[#4ea62a]'
                    : 'bg-gradient-to-r from-blue-600 to-sky-400'
                }`}
              />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label={locale === 'pt' ? 'Fechar detalhes' : 'Close details'}
                className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Modal Header */}
              <div className="p-6 sm:p-7 pb-5 border-b border-slate-200/80 dark:border-white/10 shrink-0 pr-14">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <CompanyLogoEmblem
                    job={active}
                    companyDisplay={getCompanyDisplay(active)}
                    sizeClass="w-16 h-16 sm:w-20 sm:h-20"
                    ringClass="ring-white dark:ring-[#0c1220]"
                  />

                  <div className="min-w-0">
                    <h3
                      id="experience-modal-title"
                      className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug"
                    >
                      {t(`experience.jobs.${active.id}.position`)}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200">
                        {getCompanyDisplay(active)}
                      </span>
                      {active.partnerName && (
                        <span className="inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                          {t('experience.workingAtLdc')} · {active.partnerName}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-blue-500" />
                        <span>
                          {formatDate(active.startDate)} — {formatDate(active.endDate)}
                        </span>
                      </span>

                      {calculateDuration(active.startDate, active.endDate, locale) && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                          <Clock className="h-3 w-3 text-emerald-500" />
                          {calculateDuration(active.startDate, active.endDate, locale)}
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{t(`experience.jobs.${active.id}.location`)}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="p-6 sm:p-7 overflow-y-auto space-y-6 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {/* Key Highlights */}
                {getHighlights(active.id).length > 0 && (
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                      {t('experience.highlightsTitle')}
                    </h4>
                    <ul className="space-y-2.5">
                      {getHighlights(active.id).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Full Context Description */}
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    {t('experience.description')}
                  </h4>
                  <p className="leading-relaxed">
                    {t(`experience.jobs.${active.id}.description`)}
                  </p>
                </div>

                {/* Technologies Used */}
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    {t('experience.techTitle')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {active.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
