import React from 'react';
import { motion } from 'motion/react';
import { FlagCode, LanguageInsigniaItem } from './educationThemes';

// ─── Crisp Circular Inline SVG Country Flags (Consistent across all OS) ───────
const FlagSvg: React.FC<{ flag: FlagCode }> = ({ flag }) => {
  const clipId = `flag-clip-${flag}`;

  if (flag === 'br') {
    return (
      <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-full" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="20" cy="20" r="19" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="40" height="40" fill="#009c3b" />
          <polygon points="20,5 36,20 20,35 4,20" fill="#ffdf00" />
          <circle cx="20" cy="20" r="7.5" fill="#002776" />
          <path
            d="M12.7 19.3 Q20 16.5 27.3 20.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
        <circle
          cx="20"
          cy="20"
          r="19"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (flag === 'us') {
    return (
      <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-full" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="20" cy="20" r="19" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="40" height="40" fill="#ffffff" />
          {[0, 6.2, 12.4, 18.6, 24.8, 31, 37.2].map((y, idx) => (
            <rect key={idx} x="0" y={y} width="40" height="3.1" fill="#b22234" />
          ))}
          <rect x="0" y="0" width="21" height="21.5" fill="#3c3b6e" />
          {[4.5, 9.5, 14.5].map((cx) =>
            [4.5, 9.5, 14.5, 18].map((cy) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.9" fill="#ffffff" />
            ))
          )}
          {[7, 12, 17].map((cx) =>
            [7, 12, 16.5].map((cy) => (
              <circle key={`s-${cx}-${cy}`} cx={cx} cy={cy} r="0.8" fill="#ffffff" />
            ))
          )}
        </g>
        <circle
          cx="20"
          cy="20"
          r="19"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
      </svg>
    );
  }

  // 'es' (Spain)
  return (
    <svg viewBox="0 0 40 40" className="w-12 h-12 rounded-full" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="20" cy="20" r="19" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="40" height="10.5" fill="#aa151b" />
        <rect x="0" y="10.5" width="40" height="19" fill="#f1bf00" />
        <rect x="0" y="29.5" width="40" height="10.5" fill="#aa151b" />
        <g transform="translate(11, 15.5)">
          <rect
            x="0"
            y="1.5"
            width="5.5"
            height="6.8"
            rx="1.6"
            fill="#aa151b"
            stroke="#78350f"
            strokeWidth="0.6"
          />
          <rect x="0.8" y="2.3" width="3.9" height="2.4" fill="#f1bf00" opacity="0.85" />
          <rect x="0.8" y="0" width="3.9" height="1.2" rx="0.4" fill="#b45309" />
        </g>
      </g>
      <circle
        cx="20"
        cy="20"
        r="19"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
    </svg>
  );
};

// ─── Modern Chamfered Certification Shield SVG Shell ───────────────────────────
const CertificationShieldShell: React.FC<{ item: LanguageInsigniaItem }> = ({ item }) => {
  const idPrefix = `shield-${item.id}`;
  const outerPath =
    'M 108 4 L 194 24 L 204 38 V 144 C 204 192 160 228 108 248 C 56 228 12 192 12 144 V 38 L 22 24 Z';
  const innerPath =
    'M 108 11 L 188 29.5 L 197 41.5 V 142 C 197 186.5 156 220 108 239 C 60 220 19 186.5 19 142 V 41.5 L 28 29.5 Z';

  return (
    <svg
      viewBox="0 0 216 254"
      className="pointer-events-none absolute inset-0 w-full h-full overflow-visible drop-shadow-[0_12px_22px_rgba(0,0,0,0.14)] dark:drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-border`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={item.shieldGradStart} />
          <stop offset="50%" stopColor={item.shieldGradMid} />
          <stop offset="100%" stopColor={item.shieldGradEnd} />
        </linearGradient>
        <radialGradient id={`${idPrefix}-top-glow`} cx="50%" cy="14%" r="58%">
          <stop offset="0%" stopColor={item.shieldGradStart} stopOpacity="0.18" />
          <stop offset="100%" stopColor={item.shieldGradStart} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${idPrefix}-clip`}>
          <path d={outerPath} />
        </clipPath>
      </defs>

      {/* Main Shield Body (Light/Dark adaptive surface) */}
      <path
        d={outerPath}
        fill="currentColor"
        className="text-white/95 dark:text-[#0c1220]"
      />

      {/* Clipped Subtle Top Ambient Glow + Hover Glass Sheen */}
      <g clipPath={`url(#${idPrefix}-clip)`}>
        <rect x="0" y="0" width="216" height="254" fill={`url(#${idPrefix}-top-glow)`} />
        <rect
          x="-60"
          y="-20"
          width="58"
          height="300"
          fill={`url(#${idPrefix}-sheen)`}
          transform="rotate(-24 108 127)"
          className="opacity-0 group-hover:opacity-100 -translate-x-16 group-hover:translate-x-[250px] transition-all duration-700 ease-out"
        />
      </g>

      {/* Inner Precision Hairline */}
      <path
        d={innerPath}
        fill="none"
        stroke="currentColor"
        className="text-slate-200/80 dark:text-white/10"
        strokeWidth="0.9"
      />

      {/* Outer Gradient Bevel Border */}
      <path
        d={outerPath}
        fill="none"
        stroke={`url(#${idPrefix}-border)`}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Upper Crown Highlight */}
      <path
        d="M 22 24 L 108 4 L 194 24"
        fill="none"
        stroke={`url(#${idPrefix}-border)`}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle Bottom Tip Accent Diamond */}
      <polygon
        points="108,216 112,221 108,226 104,221"
        fill={item.accentHex}
        fillOpacity="0.75"
      />
    </svg>
  );
};

// ─── Minimalist Shaped Certification Shield Card ──────────────────────────────
const LanguageCertificationShield: React.FC<{
  item: LanguageInsigniaItem;
  index: number;
  reduceMotion: boolean;
}> = ({ item, index, reduceMotion }) => (
  <motion.div
    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-30px' }}
    transition={{ duration: 0.4, delay: index * 0.08 }}
    className="group relative w-[206px] sm:w-[216px] h-[244px] sm:h-[254px] flex flex-col items-center justify-start pt-7 pb-8 px-6 text-center select-none hover:-translate-y-1.5 transition-transform duration-300"
  >
    {/* Subtle Hover Ambient Aura Behind Shield */}
    <div
      className="pointer-events-none absolute inset-x-5 top-6 bottom-8 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
      style={{ backgroundColor: item.hoverGlowRgba }}
      aria-hidden="true"
    />

    {/* Shaped SVG Shield Background & Bevel Border */}
    <CertificationShieldShell item={item} />

    {/* Foreground Content Centered Inside the Shield */}
    <div className="relative z-10 flex flex-col items-center">
      {/* Circular Country Flag inside Subtle Ring */}
      <div
        className="rounded-full p-0.5 transition-transform duration-300 group-hover:scale-105"
        style={{
          boxShadow: `0 0 0 2px ${item.accentHex}45`,
        }}
      >
        <FlagSvg flag={item.flag} />
      </div>

      {/* Language Name */}
      <h4 className="text-[17px] font-bold text-slate-900 dark:text-white mt-3 leading-tight tracking-tight">
        {item.name}
      </h4>

      {/* Certification-Style Level Pill */}
      <span
        className={`inline-flex items-center text-[11.5px] font-semibold px-3 py-0.5 rounded-full border mt-1.5 ${item.badgeClass}`}
      >
        {item.level}
      </span>

      {/* Discreet CEFR / TOEIC Micro-Label */}
      <span className="text-[10.5px] font-mono text-slate-400 dark:text-slate-500 mt-1.5 tracking-wide">
        {item.discreteCode}
      </span>

      {/* Minimalist 5-Segment Mastery Indicator */}
      <div
        className="flex items-center gap-1 mt-2.5"
        aria-label={`${item.segments} / 5`}
      >
        {[0, 1, 2, 3, 4].map((segIdx) => {
          const filled = segIdx < item.segments;
          return (
            <span
              key={segIdx}
              className={`w-3.5 h-1 rounded-full transition-opacity duration-300 ${
                filled ? 'opacity-95' : 'bg-slate-200 dark:bg-slate-800'
              }`}
              style={filled ? { backgroundColor: item.accentHex } : undefined}
            />
          );
        })}
      </div>
    </div>
  </motion.div>
);

// ─── Minimalist Languages Showcase Grid ───────────────────────────────────────
interface LanguageRankShowcaseProps {
  items: LanguageInsigniaItem[];
  reduceMotion: boolean;
}

export const LanguageRankShowcase: React.FC<LanguageRankShowcaseProps> = ({
  items,
  reduceMotion,
}) => (
  <div className="max-w-3xl mx-auto flex flex-wrap sm:grid sm:grid-cols-3 justify-center justify-items-center gap-6 sm:gap-5">
    {items.map((item, idx) => (
      <LanguageCertificationShield
        key={item.id}
        item={item}
        index={idx}
        reduceMotion={reduceMotion}
      />
    ))}
  </div>
);
