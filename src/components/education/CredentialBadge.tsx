import React, { useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { RotateCcw, RotateCw } from 'lucide-react';
import {
  formatEducationDate,
  InstitutionCredentialTheme,
  PatternType,
} from './educationThemes';

interface CredentialBadgeProps {
  theme: InstitutionCredentialTheme;
  institutionName: string;
  index: number;
  isFlipped: boolean;
  onFlip: () => void;
  onHoverFocus: () => void;
  locale: string;
  reduceMotion: boolean;
}

// ─── Custom Metallic Swivel Lobster Clasp SVG ──────────────────────────────────
const SwivelClasp: React.FC<{ idPrefix: string; accentColor: string }> = ({
  idPrefix,
  accentColor,
}) => (
  <svg
    viewBox="0 0 44 36"
    className="w-10 h-8 -mt-1 -mb-2.5 relative z-20 drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)]"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`clasp-${idPrefix}-metal-v`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#64748b" />
        <stop offset="30%" stopColor="#e2e8f0" />
        <stop offset="55%" stopColor="#f8fafc" />
        <stop offset="80%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id={`clasp-${idPrefix}-metal-dark`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="50%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
    </defs>

    {/* Lanyard crimp ferrule */}
    <rect
      x="11"
      y="1"
      width="22"
      height="7"
      rx="2"
      fill={`url(#clasp-${idPrefix}-metal-v)`}
      stroke="#1e293b"
      strokeWidth="0.8"
    />
    <line x1="14" y1="4.5" x2="30" y2="4.5" stroke={accentColor} strokeWidth="1.2" opacity="0.85" />

    {/* Swivel collar */}
    <rect
      x="18"
      y="8"
      width="8"
      height="4.5"
      rx="1.5"
      fill={`url(#clasp-${idPrefix}-metal-dark)`}
      stroke="#0f172a"
      strokeWidth="0.6"
    />

    {/* Oval swivel ring */}
    <circle
      cx="22"
      cy="15.5"
      r="3.2"
      fill="none"
      stroke={`url(#clasp-${idPrefix}-metal-v)`}
      strokeWidth="2.2"
    />

    {/* Lobster clasp hook */}
    <path
      d="M22 18.2 C16.5 18.2, 15.5 23.5, 16.5 27.5 C17.3 30.8, 19.6 32.8, 22 32.8 C24.6 32.8, 26.8 30.8, 27.4 27.2 C27.8 25.0, 26.2 24.4, 25.2 25.6 C24.6 26.4, 24.7 29.2, 22 29.4 C19.8 29.5, 19.3 26.5, 19.5 24.2 C19.7 21.8, 21.1 20.8, 23.2 21.2 L26.5 22.1"
      fill="none"
      stroke={`url(#clasp-${idPrefix}-metal-v)`}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="27.2" cy="22.8" r="1.4" fill="#e2e8f0" stroke="#334155" strokeWidth="0.6" />
  </svg>
);

// ─── Deterministic Crisp 21x21 Fictional QR Code SVG ───────────────────────────
const FictionalQrCode: React.FC<{ serial: string }> = ({ serial }) => {
  const modules = useMemo(() => {
    const size = 21;
    const cells: Array<{ x: number; y: number }> = [];

    const isInFinder = (r: number, c: number) =>
      (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);

    // Deterministic data modules seeded from serial string
    let seed = 0;
    for (let i = 0; i < serial.length; i++) {
      seed = (seed * 31 + serial.charCodeAt(i)) >>> 0;
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isInFinder(r, c)) continue;
        // Timing lines on row 6 and col 6
        if (r === 6 || c === 6) {
          if ((r + c) % 2 === 0) cells.push({ x: c, y: r });
          continue;
        }
        const hash = ((seed ^ (r * 73856093) ^ (c * 19349663)) >>> 0) % 11;
        if (hash < 5) {
          cells.push({ x: c, y: r });
        }
      }
    }
    return cells;
  }, [serial]);

  const renderFinder = (ox: number, oy: number) => (
    <g>
      <rect x={ox} y={oy} width="7" height="7" fill="#0f172a" rx="0.6" />
      <rect x={ox + 1} y={oy + 1} width="5" height="5" fill="#ffffff" rx="0.3" />
      <rect x={ox + 2} y={oy + 2} width="3" height="3" fill="#0f172a" rx="0.3" />
    </g>
  );

  return (
    <div
      className="w-14 h-14 rounded-lg bg-white/95 p-1 shadow-sm border border-white/50 shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 21 21" className="w-full h-full shape-rendering-crispEdges">
        <rect width="21" height="21" fill="#ffffff" />
        {renderFinder(0, 0)}
        {renderFinder(14, 0)}
        {renderFinder(0, 14)}
        {modules.map((cell, idx) => (
          <rect
            key={idx}
            x={cell.x}
            y={cell.y}
            width="1"
            height="1"
            fill="#0f172a"
          />
        ))}
      </svg>
    </div>
  );
};

// ─── Institution-Specific Background SVG Watermark ───────────────────────────────
const BadgePatternWatermark: React.FC<{
  idPrefix: string;
  patternType: PatternType;
  hexPrimary: string;
  dimmed?: boolean;
}> = ({ idPrefix, patternType, hexPrimary, dimmed = false }) => {
  const opacityClass = dimmed ? 'opacity-[0.12]' : 'opacity-[0.22]';

  if (patternType === 'cyber-grid') {
    return (
      <svg
        className={`pointer-events-none absolute inset-0 w-full h-full ${opacityClass}`}
        viewBox="0 0 260 368"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`pat-${idPrefix}-cyber`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={hexPrimary}
              strokeWidth="0.6"
              strokeOpacity="0.65"
            />
          </pattern>
        </defs>
        <rect width="260" height="368" fill={`url(#pat-${idPrefix}-cyber)`} />
        <path
          d="M0 246 L75 246 L105 216 L260 216"
          fill="none"
          stroke={hexPrimary}
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <circle cx="105" cy="216" r="3" fill={hexPrimary} />
        <path
          d="M170 0 L170 65 L205 100 L260 100"
          fill="none"
          stroke="#fb7185"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <circle cx="205" cy="100" r="2.5" fill="#fb7185" />
      </svg>
    );
  }

  if (patternType === 'blueprint') {
    return (
      <svg
        className={`pointer-events-none absolute inset-0 w-full h-full ${opacityClass}`}
        viewBox="0 0 260 368"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`pat-${idPrefix}-bp`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.5"
              strokeOpacity="0.45"
            />
          </pattern>
        </defs>
        <rect width="260" height="368" fill={`url(#pat-${idPrefix}-bp)`} />
        {/* Orange technical crosshairs */}
        <path
          d="M14 55 H28 M21 48 V62 M232 285 H246 M239 278 V292"
          stroke="#f97316"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {/* Crisp diagonal orange accent ribbon */}
        <path d="M-20 302 L280 248 L280 258 L-20 312 Z" fill="#f97316" fillOpacity="0.45" />
      </svg>
    );
  }

  if (patternType === 'circuit') {
    return (
      <svg
        className={`pointer-events-none absolute inset-0 w-full h-full ${opacityClass}`}
        viewBox="0 0 260 368"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`pat-${idPrefix}-pcb`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.9" fill="#f97316" fillOpacity="0.55" />
          </pattern>
        </defs>
        <rect width="260" height="368" fill={`url(#pat-${idPrefix}-pcb)`} />
        <path
          d="M18 0 V90 L44 116 H110 M242 368 V255 L210 223 H148"
          fill="none"
          stroke="#f97316"
          strokeWidth="1.3"
          strokeOpacity="0.65"
        />
        <circle cx="110" cy="116" r="3" fill="none" stroke="#f97316" strokeWidth="1.2" />
        <circle cx="148" cy="223" r="3" fill="none" stroke="#f97316" strokeWidth="1.2" />
        <circle cx="14" cy="14" r="2.2" fill="#fb923c" fillOpacity="0.6" />
        <circle cx="246" cy="14" r="2.2" fill="#fb923c" fillOpacity="0.6" />
      </svg>
    );
  }

  // 'passport' (Wizard by Pearson — Deep Navy + Crimson Red, no gold)
  return (
    <svg
      className={`pointer-events-none absolute inset-0 w-full h-full ${opacityClass}`}
      viewBox="0 0 260 368"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <circle cx="215" cy="95" r="78" fill="none" stroke="#60a5fa" strokeWidth="0.7" strokeOpacity="0.55" />
      <circle cx="215" cy="95" r="56" fill="none" stroke="#60a5fa" strokeWidth="0.6" strokeOpacity="0.45" />
      <circle cx="215" cy="95" r="34" fill="none" stroke="#E63946" strokeWidth="0.6" strokeOpacity="0.55" />
      <ellipse cx="215" cy="95" rx="22" ry="78" fill="none" stroke="#60a5fa" strokeWidth="0.6" strokeOpacity="0.45" />
      <path d="M137 95 H293" stroke="#60a5fa" strokeWidth="0.6" strokeOpacity="0.45" />
      {/* Crimson diagonal ribbon */}
      <path d="M-20 300 L280 250 L280 258 L-20 308 Z" fill="#E63946" fillOpacity="0.48" />
    </svg>
  );
};

// ─── Bespoke Thematic Area Vector Emblem (Front Center Strip) ─────────────────
const ThematicAreaEmblem: React.FC<{
  idPrefix: string;
  patternType: PatternType;
}> = ({ idPrefix, patternType }) => {
  if (patternType === 'cyber-grid') {
    // FIAP: Isometric cyber-cube + neural nodes inside octagonal ring
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={`emblem-${idPrefix}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ED145B" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <polygon
          points="16,4 32,4 44,16 44,32 32,44 16,44 4,32 4,16"
          fill="#ED145B"
          fillOpacity="0.12"
          stroke={`url(#emblem-${idPrefix}-grad)`}
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <polygon
          points="24,11 35,17.5 35,30.5 24,37 13,30.5 13,17.5"
          fill="none"
          stroke={`url(#emblem-${idPrefix}-grad)`}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M13 17.5 L24 24 L35 17.5 M24 24 V37"
          fill="none"
          stroke="#fda4af"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="11" r="2" fill="#fb7185" />
        <circle cx="35" cy="30.5" r="2" fill="#ED145B" />
        <circle cx="13" cy="30.5" r="2" fill="#ED145B" />
      </svg>
    );
  }

  if (patternType === 'blueprint') {
    // FATEC: Architectural code brackets < /> + multiplatform nodes
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={`emblem-${idPrefix}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <rect
          x="5"
          y="5"
          width="38"
          height="38"
          rx="10"
          fill="#2563eb"
          fillOpacity="0.18"
          stroke={`url(#emblem-${idPrefix}-grad)`}
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M18 17 L11 24 L18 31 M30 17 L37 24 L30 31"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26.5 15 L21.5 33"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="11" cy="11" r="1.5" fill="#f97316" />
        <circle cx="37" cy="37" r="1.5" fill="#38bdf8" />
      </svg>
    );
  }

  if (patternType === 'circuit') {
    // ETEC: Industrial gear + PLC pulse signal
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={`emblem-${idPrefix}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle
          cx="24"
          cy="24"
          r="19"
          fill="#f97316"
          fillOpacity="0.12"
          stroke={`url(#emblem-${idPrefix}-grad)`}
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle
          cx="24"
          cy="24"
          r="10.5"
          fill="none"
          stroke="#fb923c"
          strokeWidth="2.4"
          strokeDasharray="4.2 3.2"
        />
        <path
          d="M11 24 H17 L20.5 18 L25.5 30 L29 24 H37"
          fill="none"
          stroke="#fed7aa"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 'passport' (Wizard: Global meridian sphere + compass diamond)
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={`emblem-${idPrefix}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#E63946" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="19"
        fill="#1d4ed8"
        fillOpacity="0.16"
        stroke={`url(#emblem-${idPrefix}-grad)`}
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <circle cx="24" cy="24" r="12.5" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeOpacity="0.8" />
      <ellipse cx="24" cy="24" rx="6" ry="12.5" fill="none" stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M11.5 24 H36.5" stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.7" />
      <polygon points="24,14 27,24 24,34 21,24" fill="#E63946" fillOpacity="0.85" />
      <circle cx="24" cy="24" r="2" fill="#ffffff" />
    </svg>
  );
};

// ─── Main Physical Hanging Credential Badge with 3D Flip ───────────────────────
export const CredentialBadge: React.FC<CredentialBadgeProps> = ({
  theme,
  institutionName,
  index,
  isFlipped,
  onFlip,
  onHoverFocus,
  locale,
  reduceMotion,
}) => {
  const tiltRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [swayCycle, setSwayCycle] = useState(0);
  const [spotPos, setSpotPos] = useState({ x: 50, y: 30 });

  // Middle Layer: Subtle 3D Mouse Tilt (independent from pendulum & flip)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotPos({ x: px * 100, y: py * 100 });

    if (!reduceMotion) {
      rawRotateX.set((0.5 - py) * 11); // ±5.5°
      rawRotateY.set((px - 0.5) * 12); // ±6°
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHoverFocus();
    if (!reduceMotion) {
      setSwayCycle((c) => c + 1);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleClick = () => {
    if (!reduceMotion) {
      setSwayCycle((c) => c + 1);
    }
    onHoverFocus();
    onFlip();
  };

  const isPt = locale === 'pt';
  const shortDegree = isPt ? theme.shortDegreePt : theme.shortDegreeEn;
  const courseType = isPt ? theme.courseTypePt : theme.courseTypeEn;
  const summary = isPt ? theme.summaryPt : theme.summaryEn;
  const keySubjects = isPt ? theme.keySubjectsPt : theme.keySubjectsEn;
  const periodLabel = `${formatEducationDate(
    theme.startYear,
    theme.startMonth,
    locale
  )} — ${formatEducationDate(theme.endYear, theme.endMonth, locale)}`;

  const entryRotate = index % 2 === 0 ? -2.2 : 2.2;
  const pillAccentHex = theme.key === 'fatec' ? theme.hexSecondary : theme.hexPrimary;
  const isHighlighted = isFlipped || isHovered;

  return (
    <div
      id={`credential-slot-${theme.key}`}
      className="relative flex flex-col items-center snap-center shrink-0 w-[262px] sm:w-[272px] lg:w-full select-none"
    >
      {/* ── 1. Overhead Rack Hook Mount (flush against the metallic rail) ── */}
      <div className="relative z-20 flex flex-col items-center -mt-[14px]">
        <div className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-b from-slate-200 to-slate-400 dark:from-slate-600 dark:to-slate-800 border border-white/60 dark:border-white/20 shadow-[0_3px_8px_rgba(0,0,0,0.35)]">
          <span
            className="h-2 w-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: isHighlighted ? pillAccentHex : '#64748b',
              boxShadow: isHighlighted
                ? `0 0 8px 2px ${pillAccentHex}`
                : 'inset 0 1px 1px rgba(0,0,0,0.5)',
            }}
          />
          <span className="font-mono text-[10px] font-bold tracking-wider text-slate-800 dark:text-slate-100">
            {theme.shortPeriod}
          </span>
        </div>
      </div>

      {/* ── 2. Pendulum Pivot Wrapper (lanyard + clasp + card swing together) ── */}
      <motion.div
        style={{ transformOrigin: 'top center' }}
        initial={
          reduceMotion ? false : { opacity: 0, y: -16, rotate: entryRotate }
        }
        whileInView={
          reduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: 0,
                rotate: [entryRotate, -entryRotate * 0.45, entryRotate * 0.2, 0],
              }
        }
        viewport={{ once: true, margin: '-40px' }}
        animate={
          reduceMotion
            ? undefined
            : swayCycle > 0
            ? {
                rotate: [0, 1.4, -0.8, 0.3, 0],
                y: isHighlighted ? -2 : 0,
              }
            : { y: isHighlighted ? -2 : 0 }
        }
        transition={{
          duration: 0.9,
          delay: swayCycle === 0 ? index * 0.08 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex flex-col items-center w-full"
      >
        {/* Woven Fabric Lanyard Strap */}
        <div
          className="relative w-7 sm:w-8 h-10 lanyard-weave flex items-center justify-center overflow-hidden shadow-md border-x"
          style={{
            background: theme.lanyardBg,
            borderColor: `${theme.lanyardAccent}66`,
          }}
          aria-hidden="true"
        >
          <span
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] opacity-65"
            style={{ backgroundColor: theme.lanyardAccent }}
          />
          <span className="relative z-10 font-mono text-[6px] font-bold tracking-[0.18em] text-white/90 uppercase whitespace-nowrap -rotate-90">
            {theme.institutionShort}
          </span>
        </div>

        {/* Metallic Swivel Lobster Clasp */}
        <SwivelClasp idPrefix={theme.key} accentColor={pillAccentHex} />

        {/* ── 3. Middle Layer: 3D Mouse Tilt Wrapper ── */}
        <div
          ref={tiltRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="w-full [perspective:1100px]"
        >
          <motion.div
            style={{
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="w-full"
          >
            {/* ── 4. Inner Layer: Interactive 3D Flip Card (Front & Back) ── */}
            <motion.button
              type="button"
              onClick={handleClick}
              aria-pressed={isFlipped}
              aria-label={`${institutionName} — ${shortDegree}. ${
                isPt ? 'Clique para virar o crachá' : 'Click to flip badge'
              }`}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={
                reduceMotion
                  ? { duration: 0.01 }
                  : { type: 'spring', stiffness: 220, damping: 24 }
              }
              style={{ transformStyle: 'preserve-3d' }}
              className="group relative w-full h-[364px] sm:h-[374px] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-[20px]"
            >
              {/* ═══════════════ FRONT FACE ═══════════════ */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  background: theme.cardBgStyle,
                  boxShadow: isHighlighted
                    ? `0 24px 48px -16px rgba(0,0,0,0.65), 0 0 0 1.5px ${pillAccentHex}, 0 0 26px -4px ${theme.spotlightRgba}`
                    : '0 16px 32px -16px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.12)',
                }}
                className="pointer-events-none absolute inset-0 rounded-[20px] px-4 pt-3 pb-3.5 flex flex-col justify-between overflow-hidden transition-shadow duration-300"
              >
                {/* Top 3px Brand Gradient Rim */}
                <span
                  className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${theme.accentGradient}`}
                />

                {/* Institution Pattern Watermark */}
                <BadgePatternWatermark
                  idPrefix={`${theme.key}-front`}
                  patternType={theme.patternType}
                  hexPrimary={theme.hexPrimary}
                />

                {/* Mouse-Tracking Dynamic Specular Spotlight */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(280px circle at ${spotPos.x}% ${spotPos.y}%, rgba(255,255,255,0.15), transparent 55%)`,
                  }}
                />

                {/* Top + Logo + Course Highlight */}
                <div className="relative z-10">
                  {/* Die-cut Slot Punch + Subtle Hover Flip Cue */}
                  <div className="relative flex items-center justify-center mb-3">
                    <div className="w-11 h-2.5 rounded-full bg-slate-950/95 border border-white/25 shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]" />
                    <span className="absolute right-0 inline-flex items-center gap-1 text-[9px] font-mono text-white/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <RotateCw className="w-2.5 h-2.5" />
                      {isPt ? 'Virar' : 'Flip'}
                    </span>
                  </div>

                  {/* Hero Brand Logo Plaque */}
                  <div
                    className={`relative w-full h-16 rounded-xl flex items-center justify-center overflow-hidden mb-3.5 transition-transform duration-300 group-hover:scale-[1.02] ${theme.logoContainerClass}`}
                  >
                    {theme.logoLeftStripe && (
                      <span
                        className="absolute left-0 inset-y-0 w-1.5"
                        style={{ backgroundColor: theme.logoLeftStripe }}
                      />
                    )}
                    <img
                      src={theme.logo}
                      alt={institutionName}
                      className={`max-h-full max-w-full w-full h-full ${theme.logoImgClass}`}
                      loading="lazy"
                    />
                  </div>

                  {/* Primary Highlight: Course Name + Course Type Pill Directly Below */}
                  <div>
                    <h3 className="text-[17px] sm:text-[18px] font-extrabold text-white leading-tight tracking-tight">
                      {shortDegree}
                    </h3>

                    <div
                      className={`h-0.5 rounded-full bg-gradient-to-r ${theme.accentGradient} my-2 transition-all duration-300 ${
                        isHovered ? 'w-16' : 'w-10'
                      }`}
                    />

                    <span
                      className="inline-flex items-center text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border"
                      style={{
                        color: '#f8fafc',
                        backgroundColor: `${pillAccentHex}30`,
                        borderColor: `${pillAccentHex}75`,
                      }}
                    >
                      {courseType}
                    </span>
                  </div>
                </div>

                {/* Middle Strip: Credential Holder + Bespoke Thematic Area Emblem */}
                <div className="relative z-10 my-auto py-1">
                  <div
                    className="rounded-xl bg-white/[0.045] border px-3 py-2 flex items-center justify-between gap-2 backdrop-blur-[2px]"
                    style={{ borderColor: `${pillAccentHex}38` }}
                  >
                    <div className="min-w-0">
                      <p className="text-[8px] font-mono uppercase tracking-[0.18em] text-white/45">
                        {isPt ? 'Titular' : 'Credential Holder'}
                      </p>
                      <p className="text-[11px] font-mono font-bold tracking-wider text-white/95 truncate mt-0.5">
                        GABRIEL BARBOSA
                      </p>
                      <p
                        className="text-[8.5px] font-mono font-semibold tracking-wider uppercase truncate mt-0.5"
                        style={{ color: theme.hexSecondary }}
                      >
                        {isPt ? theme.areaTrackPt : theme.areaTrackEn}
                      </p>
                    </div>
                    <ThematicAreaEmblem
                      idPrefix={theme.key}
                      patternType={theme.patternType}
                    />
                  </div>
                </div>

                {/* Bottom Footer Strip: Metadata Left + Fictional QR Code Right */}
                <div className="relative z-10 pt-3 border-t border-white/15 flex items-end justify-between gap-2.5">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-[11px] font-bold text-white/95 truncate">
                      {institutionName}
                    </p>
                    <p className="text-[10px] font-mono text-white/75 truncate">
                      {periodLabel}
                    </p>
                    <p className="text-[9.5px] font-mono text-white/55 truncate">
                      {theme.campus}
                    </p>
                  </div>

                  <FictionalQrCode serial={theme.serialId} />
                </div>

                {/* ETEC Industrial Hazard Micro-Stripe Trim */}
                {theme.patternType === 'circuit' && (
                  <span className="absolute bottom-0 inset-x-0 h-1 hazard-micro-stripe opacity-85" />
                )}
              </div>

              {/* ═══════════════ BACK FACE (180° FLIP) ═══════════════ */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: theme.cardBgStyle,
                  boxShadow: `0 24px 48px -16px rgba(0,0,0,0.65), 0 0 0 1.5px ${pillAccentHex}, 0 0 26px -4px ${theme.spotlightRgba}`,
                }}
                className="pointer-events-none absolute inset-0 rounded-[20px] flex flex-col justify-between overflow-hidden"
              >
                {/* Top 3px Brand Gradient Rim */}
                <span
                  className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${theme.accentGradient}`}
                />

                {/* Dimmed Pattern Watermark */}
                <BadgePatternWatermark
                  idPrefix={`${theme.key}-back`}
                  patternType={theme.patternType}
                  hexPrimary={theme.hexPrimary}
                  dimmed
                />

                {/* Top Die-cut Slot + Glossy Magnetic Stripe */}
                <div className="relative z-10">
                  <div className="flex justify-center pt-3 pb-2.5">
                    <div className="w-11 h-2.5 rounded-full bg-slate-950/95 border border-white/25 shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)]" />
                  </div>

                  <div className="h-7 w-full bg-black/85 border-y border-white/10 relative overflow-hidden">
                    <span
                      className="absolute inset-0 opacity-25"
                      style={{
                        background:
                          'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.22) 50%, transparent 75%)',
                      }}
                    />
                  </div>
                </div>

                {/* Back Content: Course Summary + Key Subjects */}
                <div className="relative z-10 px-4 py-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                      <span
                        className="font-bold uppercase tracking-wider truncate"
                        style={{ color: theme.hexSecondary }}
                      >
                        {theme.institutionShort}
                      </span>
                      <span className="text-white/55 shrink-0">{theme.shortPeriod}</span>
                    </div>

                    <h4 className="text-sm font-extrabold text-white leading-snug mt-0.5">
                      {shortDegree}
                    </h4>

                    <p className="text-[11.5px] text-white/80 leading-relaxed mt-2">
                      {summary}
                    </p>
                  </div>

                  {/* Key Subjects */}
                  <div className="mt-2.5">
                    <p className="text-[9.5px] font-mono uppercase tracking-widest text-white/50 mb-1.5">
                      {isPt ? 'Disciplinas-chave' : 'Key Subjects'}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {keySubjects.map((subject) => (
                        <span
                          key={subject}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/10 border border-white/15 text-white/90"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Back Footer */}
                <div className="relative z-10 px-4 pb-3 pt-2 border-t border-white/10 flex items-center justify-between text-[9.5px] font-mono text-white/55">
                  <span>{theme.serialId}</span>
                  <span className="inline-flex items-center gap-1 text-white/75">
                    <RotateCcw className="w-3 h-3" />
                    {isPt ? 'Voltar' : 'Flip back'}
                  </span>
                </div>

                {/* ETEC Industrial Hazard Micro-Stripe Trim */}
                {theme.patternType === 'circuit' && (
                  <span className="absolute bottom-0 inset-x-0 h-1 hazard-micro-stripe opacity-85" />
                )}
              </div>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
