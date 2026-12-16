import React, { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Globe, GraduationCap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  getLanguageInsigniaItems,
  INSTITUTION_CREDENTIALS,
  InstitutionKey,
} from './education/educationThemes';
import { CredentialBadge } from './education/CredentialBadge';
import { LanguageRankShowcase } from './education/LanguageRankBadge';

const Education: React.FC = () => {
  const { t, locale } = useLanguage();
  const reduceMotion = Boolean(useReducedMotion());
  const [activeGlowIdx, setActiveGlowIdx] = useState<number>(0);
  const [flippedMap, setFlippedMap] = useState<Record<InstitutionKey, boolean>>({
    fiap: false,
    fatec: false,
    etec: false,
    wizard: false,
  });

  const isPt = locale === 'pt';

  const translatedEducation = (t('education.cards') as unknown) as Array<{
    degree: string;
    institution: string;
    description: string;
  }>;

  const languageLevels = (t('education.languageLevels') as unknown) as {
    english: string;
    portuguese: string;
    spanish: string;
  };

  const activeTheme = INSTITUTION_CREDENTIALS[activeGlowIdx] ?? INSTITUTION_CREDENTIALS[0];
  const languageInsigniaItems = getLanguageInsigniaItems(locale, languageLevels);

  const toggleFlip = (key: InstitutionKey, idx: number) => {
    setActiveGlowIdx(idx);
    setFlippedMap((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const scrollToBadge = (key: InstitutionKey, idx: number) => {
    setActiveGlowIdx(idx);
    const slotEl = document.getElementById(`credential-slot-${key}`);
    slotEl?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <section
      id="education"
      className="py-24 sm:py-28 bg-slate-50/80 dark:bg-[#060913] relative z-20 overflow-x-clip transition-colors duration-500"
    >
      {/* Clipped Background Layer (grid + dynamic ambient institution glow) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-g7-grid bg-g7-grid-fade opacity-20 dark:opacity-25" />
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-[150px] opacity-20 dark:opacity-25 transition-colors duration-700"
          style={{ backgroundColor: activeTheme.hexPrimary }}
        />
        <div className="absolute bottom-16 -right-32 w-96 h-96 bg-emerald-500/15 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ─── Section Header ─────────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-widest mb-4 bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-blue-600 dark:text-sky-400 shadow-sm">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>
              {isPt ? 'Credenciais & Fluência' : 'Credentials & Fluency'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            {t('education.title')}
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl">
            {isPt
              ? 'Da base técnica em automação industrial à engenharia de software moderna e comunicação global.'
              : 'From technical roots in industrial automation to modern software engineering and global communication.'}
          </p>
        </div>

        {/* ─── PART 1: Overhead Metallic Rack & 3D Flippable Credentials ──── */}
        <div className="mb-16 sm:mb-20">
            <div className="relative max-w-6xl mx-auto">
              <div className="overflow-x-auto lg:overflow-visible scrollbar-none snap-x snap-mandatory pt-4 pb-8 px-3 sm:px-6 lg:px-0">
                <div className="relative min-w-max lg:min-w-0 lg:w-full">
                  {/* Continuous Brushed Metallic Mounting Rail */}
                  <div className="relative mx-2 lg:mx-0">
                    <span
                      className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-6 w-3 rounded-l-md bg-gradient-to-b from-slate-300 to-slate-500 dark:from-slate-500 dark:to-slate-800 border border-white/50 dark:border-white/15 shadow-md z-10"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-6 w-3 rounded-r-md bg-gradient-to-b from-slate-300 to-slate-500 dark:from-slate-500 dark:to-slate-800 border border-white/50 dark:border-white/15 shadow-md z-10"
                      aria-hidden="true"
                    />

                    <div className="relative h-4 rounded-full bg-gradient-to-b from-slate-100 via-slate-300 to-slate-400 dark:from-slate-500 dark:via-slate-700 dark:to-slate-900 border border-white/70 dark:border-white/15 shadow-[0_6px_16px_rgba(0,0,0,0.2)]">
                      <span
                        className="absolute inset-x-3 top-0.5 h-[1px] bg-white/75 dark:bg-white/25 rounded-full"
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className="h-3 mx-3 bg-gradient-to-b from-black/15 dark:from-black/50 to-transparent blur-[2px]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* 4 Hanging 3D-Flippable Credentials */}
                  <div className="relative z-10 flex lg:grid lg:grid-cols-4 gap-6 lg:gap-6 px-4 lg:px-4 -mt-3">
                    {INSTITUTION_CREDENTIALS.map((theme, idx) => {
                      const cardInfo = translatedEducation[idx];
                      return (
                        <CredentialBadge
                          key={theme.key}
                          theme={theme}
                          institutionName={cardInfo?.institution ?? theme.institutionShort}
                          index={idx}
                          isFlipped={Boolean(flippedMap[theme.key])}
                          onFlip={() => toggleFlip(theme.key, idx)}
                          onHoverFocus={() => setActiveGlowIdx(idx)}
                          locale={locale}
                          reduceMotion={reduceMotion}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet Quick-Jump Pills (scrolls badge into view) */}
              <div className="flex lg:hidden items-center justify-center flex-wrap gap-2 mt-1 px-2">
                {INSTITUTION_CREDENTIALS.map((theme, idx) => {
                  const active = activeGlowIdx === idx;
                  return (
                    <button
                      key={theme.key}
                      type="button"
                      onClick={() => scrollToBadge(theme.key, idx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all duration-200 ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'bg-white/60 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-slate-200/80 dark:border-white/10'
                      }`}
                      style={{
                        borderColor: active ? theme.hexPrimary : undefined,
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: theme.hexPrimary }}
                      />
                      <span>{theme.institutionShort}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        {/* ─── PART 2: Minimalist Certification-Style Language Insignias ───── */}
        <div className="max-w-5xl mx-auto pb-2">
            {/* Refined Minimalist Divider Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 pb-4 border-b border-slate-200/80 dark:border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-1">
                  <Globe className="h-3.5 w-3.5" />
                  <span>
                    {isPt ? 'Comunicação Global' : 'Global Communication'}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {t('education.languages')}
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-600 dark:text-slate-300 self-start sm:self-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>TOEIC® 780</span>
              </div>
            </div>

            <LanguageRankShowcase
              items={languageInsigniaItems}
              reduceMotion={reduceMotion}
            />
          </div>
      </div>
    </section>
  );
};

export default Education;
