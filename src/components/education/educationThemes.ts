import fiapLogo from '../../assets/icons/fiap.png';
import fatecLogo from '../../assets/fatec.png';
import etecLogo from '../../assets/etec.jpg';
import wizardLogo from '../../assets/wizard.jpg';

export type InstitutionKey = 'fiap' | 'fatec' | 'etec' | 'wizard';
export type PatternType = 'cyber-grid' | 'blueprint' | 'circuit' | 'passport';
export type LanguageId = 'pt' | 'en' | 'es';
export type FlagCode = 'br' | 'us' | 'es';

export interface InstitutionCredentialTheme {
  key: InstitutionKey;
  code: string;
  logo: string;
  institutionShort: string;
  startYear: number;
  startMonth: number;
  endYear: number;
  endMonth: number;
  shortPeriod: string;
  shortDegreePt: string;
  shortDegreeEn: string;
  courseTypePt: string;
  courseTypeEn: string;
  areaTrackPt: string;
  areaTrackEn: string;
  campus: string;
  serialId: string;
  hexPrimary: string;
  hexSecondary: string;
  spotlightRgba: string;
  cardBgStyle: string;
  accentGradient: string;
  lanyardBg: string;
  lanyardAccent: string;
  logoContainerClass: string;
  logoImgClass: string;
  logoLeftStripe?: string;
  patternType: PatternType;
  summaryPt: string;
  summaryEn: string;
  keySubjectsPt: string[];
  keySubjectsEn: string[];
}

export const INSTITUTION_CREDENTIALS: InstitutionCredentialTheme[] = [
  {
    key: 'fiap',
    code: '01',
    logo: fiapLogo,
    institutionShort: 'FIAP',
    startYear: 2026,
    startMonth: 2,
    endYear: 2028,
    endMonth: 12,
    shortPeriod: '2026–28',
    shortDegreePt: 'Engenharia de Software',
    shortDegreeEn: 'Software Engineering',
    courseTypePt: 'Bacharelado · Superior',
    courseTypeEn: 'Bachelor’s Degree',
    areaTrackPt: 'ENG. SOFTWARE · CLOUD & IA',
    areaTrackEn: 'SOFTWARE ENG. · CLOUD & AI',
    campus: 'São Paulo · SP',
    serialId: 'FIAP-SE-2028-BR',
    hexPrimary: '#ED145B',
    hexSecondary: '#fb7185',
    spotlightRgba: 'rgba(237, 20, 91, 0.25)',
    cardBgStyle: 'linear-gradient(155deg, #0b0a10 0%, #150b13 55%, #190b14 100%)',
    accentGradient: 'from-[#ED145B] via-[#f43f5e] to-[#fb7185]',
    lanyardBg: 'linear-gradient(180deg, #9f0b3c 0%, #ED145B 55%, #be123c 100%)',
    lanyardAccent: '#fda4af',
    logoContainerClass:
      'bg-[#ED145B] border border-rose-300/25 shadow-[0_6px_18px_rgba(237,20,91,0.38)]',
    logoImgClass: 'object-contain scale-105',
    patternType: 'cyber-grid',
    summaryPt:
      'Arquitetura escalável, engenharia de software moderna, computação em nuvem, IA e desenvolvimento full-stack.',
    summaryEn:
      'Scalable architecture, modern software engineering, cloud computing, AI, and full-stack development.',
    keySubjectsPt: [
      'Cloud',
      'Mobile',
      'Inteligência Artificial',
      'Eng. de Software',
      'Cybersecurity',
      'DevOps',
    ],
    keySubjectsEn: [
      'Cloud',
      'Mobile',
      'Artificial Intelligence',
      'Software Eng.',
      'Cybersecurity',
      'DevOps',
    ],
  },
  {
    key: 'fatec',
    code: '02',
    logo: fatecLogo,
    institutionShort: 'FATEC ZL',
    startYear: 2023,
    startMonth: 2,
    endYear: 2025,
    endMonth: 12,
    shortPeriod: '2023–25',
    shortDegreePt: 'Dev. Software Multiplataforma',
    shortDegreeEn: 'Multiplatform Software Dev',
    courseTypePt: 'Tecnólogo · Superior',
    courseTypeEn: 'Technologist Degree',
    areaTrackPt: 'MULTIPLATAFORMA · WEB & MOBILE',
    areaTrackEn: 'MULTIPLATFORM · WEB & MOBILE',
    campus: 'Zona Leste · SP',
    serialId: 'CPS-FATEC-ZL-2025',
    hexPrimary: '#2563eb',
    hexSecondary: '#f97316',
    spotlightRgba: 'rgba(37, 99, 235, 0.25)',
    cardBgStyle: 'linear-gradient(155deg, #0b192c 0%, #102a4c 58%, #163763 100%)',
    accentGradient: 'from-blue-500 via-sky-400 to-orange-500',
    lanyardBg: 'linear-gradient(180deg, #172554 0%, #1d4ed8 58%, #1e3a8a 100%)',
    lanyardAccent: '#f97316',
    logoContainerClass: 'bg-white border border-orange-400/40 shadow-md',
    logoImgClass: 'object-contain p-1.5',
    logoLeftStripe: '#f97316',
    patternType: 'blueprint',
    summaryPt:
      'Soluções web, mobile e desktop com foco em engenharia de software, bancos de dados e computação em nuvem.',
    summaryEn:
      'Web, mobile, and desktop engineering focused on databases, cloud computing, and agile delivery.',
    keySubjectsPt: [
      'Multiplataforma',
      'Estruturas de Dados',
      'Cloud',
      'Bancos de Dados',
      'UX & Ágil',
      'Requisitos',
    ],
    keySubjectsEn: [
      'Multiplatform',
      'Data Structures',
      'Cloud',
      'Databases',
      'UX & Agile',
      'Requirements',
    ],
  },
  {
    key: 'etec',
    code: '03',
    logo: etecLogo,
    institutionShort: 'ETEC MLK',
    startYear: 2020,
    startMonth: 2,
    endYear: 2022,
    endMonth: 12,
    shortPeriod: '2020–22',
    shortDegreePt: 'Automação Industrial',
    shortDegreeEn: 'Industrial Automation',
    courseTypePt: 'Técnico Integrado',
    courseTypeEn: 'Technical Diploma',
    areaTrackPt: 'AUTOMAÇÃO · CLPS & SENSORES',
    areaTrackEn: 'AUTOMATION · PLCS & SENSORS',
    campus: 'Martin Luther King · SP',
    serialId: 'CPS-ETEC-MLK-2022',
    hexPrimary: '#f97316',
    hexSecondary: '#fb923c',
    spotlightRgba: 'rgba(249, 115, 22, 0.25)',
    cardBgStyle: 'linear-gradient(155deg, #1a1512 0%, #241b14 58%, #2a1e15 100%)',
    accentGradient: 'from-orange-500 via-amber-500 to-orange-400',
    lanyardBg: 'linear-gradient(180deg, #27201c 0%, #c2410c 58%, #7c2d12 100%)',
    lanyardAccent: '#fdba74',
    logoContainerClass: 'bg-[#f7f7f7] border border-orange-500/40 shadow-md',
    logoImgClass: 'object-contain p-1',
    logoLeftStripe: '#f97316',
    patternType: 'circuit',
    summaryPt:
      'Programação de CLPs, instalação e manutenção de sistemas automatizados, sensores e eletrônica industrial.',
    summaryEn:
      'PLC programming, installation and maintenance of automated systems, sensors, and industrial electronics.',
    keySubjectsPt: [
      'CLPs',
      'Automação',
      'Sensores',
      'Eletrônica',
      'Instrumentação',
      'Segurança',
    ],
    keySubjectsEn: [
      'PLCs',
      'Automation',
      'Sensors',
      'Electronics',
      'Instrumentation',
      'Safety',
    ],
  },
  {
    key: 'wizard',
    code: '04',
    logo: wizardLogo,
    institutionShort: 'Wizard',
    startYear: 2013,
    startMonth: 2,
    endYear: 2021,
    endMonth: 12,
    shortPeriod: '2013–21',
    shortDegreePt: 'Idioma Inglês',
    shortDegreeEn: 'English Language',
    courseTypePt: 'Formação em Idiomas',
    courseTypeEn: 'Language Academy',
    areaTrackPt: 'FLUÊNCIA GLOBAL · INGLÊS',
    areaTrackEn: 'GLOBAL FLUENCY · ENGLISH',
    campus: 'Pearson Global · SP',
    serialId: 'WIZ-PEARSON-EN-21',
    hexPrimary: '#E63946',
    hexSecondary: '#60a5fa',
    spotlightRgba: 'rgba(230, 57, 70, 0.24)',
    cardBgStyle: 'linear-gradient(155deg, #071b33 0%, #0b294d 56%, #0f3666 100%)',
    accentGradient: 'from-[#E63946] via-rose-500 to-blue-500',
    lanyardBg: 'linear-gradient(180deg, #071d36 0%, #0B2D52 60%, #092544 100%)',
    lanyardAccent: '#E63946',
    logoContainerClass: 'bg-[#0B2D52] border border-white/15 shadow-md',
    logoImgClass: 'object-contain',
    patternType: 'passport',
    summaryPt:
      'Treinamento completo em conversação, escuta, leitura avançada e escrita voltado à fluência real.',
    summaryEn:
      'Comprehensive training in conversation, listening, advanced reading, and practical fluency.',
    keySubjectsPt: [
      'Conversação',
      'Listening',
      'Escrita Técnica',
      'Leitura Avançada',
      'Pronúncia',
    ],
    keySubjectsEn: [
      'Conversation',
      'Listening',
      'Technical Writing',
      'Advanced Reading',
      'Phonetics',
    ],
  },
];

export function formatEducationDate(year: number, month: number, locale: string): string {
  // Day 15 avoids UTC midnight shifting to the previous month in UTC-3
  const date = new Date(year, month - 1, 15);
  return date.toLocaleDateString(locale === 'pt' ? 'pt-BR' : 'en-US', {
    year: 'numeric',
    month: 'short',
  });
}

export interface LanguageInsigniaItem {
  id: LanguageId;
  flag: FlagCode;
  name: string;
  level: string;
  discreteCode: string;
  segments: number;
  badgeClass: string;
  accentHex: string;
  shieldGradStart: string;
  shieldGradMid: string;
  shieldGradEnd: string;
  hoverGlowRgba: string;
}

export function getLanguageInsigniaItems(
  locale: string,
  languageLevels: { english: string; portuguese: string; spanish: string }
): LanguageInsigniaItem[] {
  const isPt = locale === 'pt';

  return [
    {
      id: 'pt',
      flag: 'br',
      name: isPt ? 'Português' : 'Portuguese',
      level: languageLevels.portuguese,
      discreteCode: 'C2',
      segments: 5,
      badgeClass:
        'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-700/60',
      accentHex: '#10b981',
      shieldGradStart: '#10b981',
      shieldGradMid: '#2dd4bf',
      shieldGradEnd: '#fbbf24',
      hoverGlowRgba: 'rgba(16, 185, 129, 0.28)',
    },
    {
      id: 'en',
      flag: 'us',
      name: isPt ? 'Inglês' : 'English',
      level: languageLevels.english,
      discreteCode: 'C1 · TOEIC® 780',
      segments: 4,
      badgeClass:
        'bg-blue-500/10 text-blue-700 border-blue-500/25 dark:bg-blue-950/50 dark:text-sky-300 dark:border-blue-700/60',
      accentHex: '#2563eb',
      shieldGradStart: '#2563eb',
      shieldGradMid: '#38bdf8',
      shieldGradEnd: '#6366f1',
      hoverGlowRgba: 'rgba(37, 99, 235, 0.28)',
    },
    {
      id: 'es',
      flag: 'es',
      name: isPt ? 'Espanhol' : 'Spanish',
      level: languageLevels.spanish,
      discreteCode: 'A2',
      segments: 2,
      badgeClass:
        'bg-orange-500/10 text-orange-700 border-orange-500/25 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-700/60',
      accentHex: '#f97316',
      shieldGradStart: '#f97316',
      shieldGradMid: '#f59e0b',
      shieldGradEnd: '#ef4444',
      hoverGlowRgba: 'rgba(249, 115, 22, 0.28)',
    },
  ];
}
