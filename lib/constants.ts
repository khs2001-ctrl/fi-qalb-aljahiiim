// ================================================================
// lib/constants.ts
// Single source of truth for all content, scene data, links.
// Sections are fully data-driven — no hardcoding in components.
// ================================================================

/* ── Site / book identity ───────────────────────────────────── */
export const BOOK_TITLE    = 'في قلب الجحيم';
export const AUTHOR_NAME   = 'حنين سعد حايس';
export const PUBLISHER     = 'دار ملاذ للنشر والتوزيع';
export const RELEASE_EVENT = 'معرض القاهرة الدولي للكتاب ٢٠٢٦';

/* ── Purchase links ─────────────────────────────────────────── */
export const BUY_LINKS = {
  bookbuzz:
    'https://bookbuzz.store/en/products/%D9%81%D9%8A-%D9%82%D9%84%D8%A8-%D8%A7%D9%84%D8%AC%D8%AD%D9%8A%D9%85-%D8%AD%D9%86%D9%8A%D9%86-%D8%B3%D8%B9%D8%AF-%D8%AD%D8%A7%D9%8A%D8%B3-%D9%85%D9%84%D8%A7%D8%B0-%D9%84%D9%84%D9%86%D8%B4%D8%B1-%D9%88-%D8%A7%D9%84%D8%AA%D9%88%D8%B2%D9%8A%D8%B9-bookbuzz-store#',
  egbookfair:
    'https://egbookfair.com/products/%D9%81%D9%8A-%D9%82%D9%84%D8%A8-%D8%A7%D9%84%D8%AC%D8%AD%D9%8A%D9%85-%D8%AD%D9%86%D9%8A%D9%86-%D8%B3%D8%B9%D8%AF-%D8%AD%D8%A7%D9%8A%D8%B3-%D9%85%D9%84%D8%A7%D8%B0-%D9%84%D9%84%D9%86%D8%B4%D8%B1-%D9%88-%D8%A7%D9%84%D8%AA%D9%88%D8%B2%D9%8A%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%B6-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A-%D9%84%D9%84%D9%83%D8%AA%D8%A7%D8%A8-egbookfair?_pos=1&_sid=6e9bf2efc&_ss=r',
} as const;

/* ── Social links ───────────────────────────────────────────── */
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/hanean_saad_hayes/',
  facebook:  'https://www.facebook.com',
} as const;

/* ── Ambient sound types ────────────────────────────────────── */
export type AmbientType =
  | 'distant-wind'
  | 'wooden-creak'
  | 'atmospheric-rumble'
  | 'gravel-footsteps'
  | 'distant-dog'
  | 'paper-texture'
  | 'near-silence'
  | 'rising-tension'
  | 'silence';

/* ── Scene definition ───────────────────────────────────────── */
export interface Scene {
  /** 1-based index */
  id: number;
  /** First poetic line — short, punchy */
  line1: string;
  /** Second poetic line — continues or contrasts */
  line2: string;
  /** Video path relative to /public */
  videoSrc: string;
  /** Procedural ambient sound type */
  ambience: AmbientType;
  /**
   * Artistic horizontal offset for text block.
   * Alternates each section to break perfect symmetry.
   */
  textOffset: string;
}

/* ── 8 Narrative scenes — data-driven, not hardcoded ───────── */
export const SCENES: Scene[] = [
  {
    id:         1,
    line1:      'هناك قرية…',
    line2:      'يبتلعها الصمت.',
    videoSrc:   '/videos/1.mp4',
    ambience:   'distant-wind',
    textOffset: '-2%',
  },
  {
    id:         2,
    line1:      'حين يتكرر الموت…',
    line2:      'يبدأ الناس في تصديق الأساطير.',
    videoSrc:   '/videos/2.mp4',
    ambience:   'wooden-creak',
    textOffset: '3%',
  },
  {
    id:         3,
    line1:      'لكن الخوف…',
    line2:      'ليس دليلًا.',
    videoSrc:   '/videos/3.mp4',
    ambience:   'atmospheric-rumble',
    textOffset: '-3%',
  },
  {
    id:         4,
    line1:      'كل جريمة…',
    line2:      'تترك أثرًا.',
    videoSrc:   '/videos/4.mp4',
    ambience:   'gravel-footsteps',
    textOffset: '2%',
  },
  {
    id:         5,
    line1:      'وكل أثر…',
    line2:      'يبحث عمّن يقرأه.',
    videoSrc:   '/videos/5.mp4',
    ambience:   'distant-dog',
    textOffset: '-4%',
  },
  {
    id:         6,
    line1:      'الخرافة…',
    line2:      'تحمي أحدًا ما.',
    videoSrc:   '/videos/6.mp4',
    ambience:   'paper-texture',
    textOffset: '1%',
  },
  {
    id:         7,
    line1:      'والحقيقة…',
    line2:      'تنتظر من يجرؤ.',
    videoSrc:   '/videos/7.mp4',
    ambience:   'near-silence',
    textOffset: '-2%',
  },
  {
    id:         8,
    line1:      'في قلب الظلام…',
    line2:      'يبدأ التحقيق.',
    videoSrc:   '/videos/8.mp4',
    ambience:   'rising-tension',
    textOffset: '0%',
  },
];

/* ── Post-transition copy ───────────────────────────────────── */
export const TRANSITION_TAGLINE = 'ليس كل جحيمٍ يُشبه النار…';

/* ── Book description paragraphs — /book page ──────────────── */
export const BOOK_DESCRIPTION_PARAGRAPHS: string[] = [
  '"في قلب الجحيم" رواية تحقيق جنائي تدور أحداثها داخل قرية غامضة تتوالى فيها الجرائم في ظروف غير مفهومة، ما يدفع السكان إلى تداول شائعات عن لعنة تسيطر على المكان. ومع تصاعد الخوف، تظهر محققة تُصر على كشف الحقيقة، في مواجهة شبكة معقدة من الأدلة والخرافات.',
  'تقدم الرواية تجربة تشويقية تعتمد على التحليل والبحث، وتكشف كيف يمكن للخوف أن يتحول إلى أداة لإخفاء الجرائم.',
];

/* ── Author biography paragraphs — /author page ────────────── */
export const AUTHOR_BIO_PARAGRAPHS: string[] = [
  'كاتبة سعودية شابة، تجمع بين شغف القصص البوليسية وعمق الرواية الأدبية.',
  'صدر لها "في قلب الجحيم" عن دار ملاذ للنشر والتوزيع في معرض القاهرة الدولي للكتاب ٢٠٢٦، وهو عملها الروائي الأول الذي يكشف عن صوت سردي مميز يُوازن بين التشويق والتحليل النفسي.',
  'تؤمن بأن الرواية الجيدة لا تُثير الأسئلة فحسب، بل تجعل القارئ يعيش وسطها دون أن يجد سبيلًا للهروب.',
];
