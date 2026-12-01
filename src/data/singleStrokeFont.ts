export interface SingleStrokeSegment {
  d: string;
  start: [number, number];
  arrowDir: [number, number];
}

export interface SingleStrokeGlyph {
  width: number;
  strokes: SingleStrokeSegment[];
  isUpper?: boolean;
}

/**
 * True single-stroke (centerline) geometric print glyphs for Vietnamese tracing worksheets.
 * Coordinate system:
 *   y = 100 : baseline
 *   y = 35  : lowercase x-height top (body height = 65 units)
 *   y = 0   : uppercase / ascender top (height = 100 units)
 *   y = 132 : descender bottom
 */
const BASE_GLYPHS: Record<string, SingleStrokeGlyph> = {
  /* ================= LOWERCASE ================= */
  a: {
    width: 54,
    strokes: [
      { d: 'M 46 46 C 36 30, 8 34, 8 68 C 8 100, 36 104, 46 88', start: [46, 46], arrowDir: [26, 35] },
      { d: 'M 46 35 L 46 100', start: [46, 35], arrowDir: [46, 68] },
    ],
  },
  b: {
    width: 54,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 40] },
      { d: 'M 10 48 C 20 32, 48 34, 48 68 C 48 100, 20 102, 10 88', start: [10, 48], arrowDir: [34, 38] },
    ],
  },
  c: {
    width: 48,
    strokes: [
      { d: 'M 44 48 C 36 30, 8 34, 8 68 C 8 100, 36 104, 44 86', start: [44, 48], arrowDir: [24, 35] },
    ],
  },
  d: {
    width: 54,
    strokes: [
      { d: 'M 46 48 C 36 32, 8 34, 8 68 C 8 100, 36 102, 46 88', start: [46, 48], arrowDir: [24, 35] },
      { d: 'M 46 0 L 46 100', start: [46, 0], arrowDir: [46, 40] },
    ],
  },
  đ: {
    width: 56,
    strokes: [
      { d: 'M 44 48 C 34 32, 8 34, 8 68 C 8 100, 34 102, 44 88', start: [44, 48], arrowDir: [24, 35] },
      { d: 'M 44 0 L 44 100', start: [44, 0], arrowDir: [44, 40] },
      { d: 'M 32 18 L 54 18', start: [32, 18], arrowDir: [48, 18] },
    ],
  },
  e: {
    width: 50,
    strokes: [
      { d: 'M 9 66 L 44 66 C 44 38, 28 33, 18 40 C 6 48, 6 92, 22 98 C 32 102, 40 96, 44 88', start: [9, 66], arrowDir: [32, 66] },
    ],
  },
  f: {
    width: 36,
    strokes: [
      { d: 'M 32 10 C 26 0, 16 2, 16 18 L 16 100', start: [32, 10], arrowDir: [18, 14] },
      { d: 'M 6 38 L 30 38', start: [6, 38], arrowDir: [22, 38] },
    ],
  },
  g: {
    width: 54,
    strokes: [
      { d: 'M 46 48 C 36 32, 8 34, 8 68 C 8 100, 36 102, 46 88', start: [46, 48], arrowDir: [24, 35] },
      { d: 'M 46 35 L 46 112 C 46 132, 20 134, 10 122', start: [46, 35], arrowDir: [46, 75] },
    ],
  },
  h: {
    width: 54,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 42] },
      { d: 'M 10 56 C 14 34, 44 34, 44 56 L 44 100', start: [10, 56], arrowDir: [32, 38] },
    ],
  },
  i: {
    width: 22,
    strokes: [
      { d: 'M 11 35 L 11 100', start: [11, 35], arrowDir: [11, 68] },
      { d: 'M 11 18 L 11 21', start: [11, 18], arrowDir: [11, 21] },
    ],
  },
  j: {
    width: 26,
    strokes: [
      { d: 'M 16 35 L 16 116 C 16 130, 8 134, 2 128', start: [16, 35], arrowDir: [16, 76] },
      { d: 'M 16 18 L 16 21', start: [16, 18], arrowDir: [16, 21] },
    ],
  },
  k: {
    width: 50,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 42] },
      { d: 'M 42 36 L 10 68', start: [42, 36], arrowDir: [24, 54] },
      { d: 'M 20 58 L 44 100', start: [20, 58], arrowDir: [34, 82] },
    ],
  },
  l: {
    width: 22,
    strokes: [{ d: 'M 11 0 L 11 100', start: [11, 0], arrowDir: [11, 45] }],
  },
  m: {
    width: 78,
    strokes: [
      { d: 'M 8 35 L 8 100', start: [8, 35], arrowDir: [8, 68] },
      { d: 'M 8 54 C 12 34, 38 34, 38 54 L 38 100', start: [8, 54], arrowDir: [26, 38] },
      { d: 'M 38 54 C 42 34, 70 34, 70 54 L 70 100', start: [38, 54], arrowDir: [58, 38] },
    ],
  },
  n: {
    width: 52,
    strokes: [
      { d: 'M 10 35 L 10 100', start: [10, 35], arrowDir: [10, 68] },
      { d: 'M 10 54 C 14 34, 44 34, 44 54 L 44 100', start: [10, 54], arrowDir: [30, 38] },
    ],
  },
  o: {
    width: 52,
    strokes: [
      { d: 'M 26 35 C 4 35, 4 100, 26 100 C 48 100, 48 35, 26 35 Z', start: [26, 35], arrowDir: [11, 52] },
    ],
  },
  p: {
    width: 54,
    strokes: [
      { d: 'M 10 35 L 10 132', start: [10, 35], arrowDir: [10, 76] },
      { d: 'M 10 48 C 20 32, 48 34, 48 68 C 48 100, 20 102, 10 88', start: [10, 48], arrowDir: [34, 38] },
    ],
  },
  q: {
    width: 54,
    strokes: [
      { d: 'M 46 48 C 36 32, 8 34, 8 68 C 8 100, 36 102, 46 88', start: [46, 48], arrowDir: [24, 35] },
      { d: 'M 46 35 L 46 132', start: [46, 35], arrowDir: [46, 78] },
    ],
  },
  r: {
    width: 38,
    strokes: [
      { d: 'M 10 35 L 10 100', start: [10, 35], arrowDir: [10, 68] },
      { d: 'M 10 54 C 14 36, 26 34, 34 38', start: [10, 54], arrowDir: [24, 36] },
    ],
  },
  s: {
    width: 46,
    strokes: [
      { d: 'M 39 46 C 34 34, 10 34, 10 49 C 10 64, 40 66, 40 84 C 40 102, 12 102, 8 88', start: [39, 46], arrowDir: [18, 37] },
    ],
  },
  t: {
    width: 36,
    strokes: [
      { d: 'M 16 12 L 16 86 C 16 98, 24 101, 32 98', start: [16, 12], arrowDir: [16, 52] },
      { d: 'M 6 38 L 30 38', start: [6, 38], arrowDir: [22, 38] },
    ],
  },
  u: {
    width: 52,
    strokes: [
      { d: 'M 10 35 L 10 80 C 10 102, 40 102, 44 80', start: [10, 35], arrowDir: [10, 68] },
      { d: 'M 44 35 L 44 100', start: [44, 35], arrowDir: [44, 68] },
    ],
  },
  v: {
    width: 48,
    strokes: [
      { d: 'M 6 35 L 24 100', start: [6, 35], arrowDir: [16, 72] },
      { d: 'M 42 35 L 24 100', start: [42, 35], arrowDir: [32, 72] },
    ],
  },
  w: {
    width: 68,
    strokes: [
      { d: 'M 6 35 L 18 100 L 34 46 L 50 100 L 62 35', start: [6, 35], arrowDir: [13, 72] },
    ],
  },
  x: {
    width: 48,
    strokes: [
      { d: 'M 8 35 L 40 100', start: [8, 35], arrowDir: [26, 72] },
      { d: 'M 40 35 L 8 100', start: [40, 35], arrowDir: [22, 72] },
    ],
  },
  y: {
    width: 50,
    strokes: [
      { d: 'M 8 35 L 26 96', start: [8, 35], arrowDir: [18, 68] },
      { d: 'M 44 35 L 18 132', start: [44, 35], arrowDir: [30, 86] },
    ],
  },
  z: {
    width: 46,
    strokes: [
      { d: 'M 8 36 L 40 36 L 8 98 L 40 98', start: [8, 36], arrowDir: [28, 36] },
    ],
  },

  /* ================= UPPERCASE (Clean geometric print like hoclieu.app!) ================= */
  A: {
    width: 60,
    isUpper: true,
    strokes: [
      { d: 'M 30 0 L 6 100', start: [30, 0], arrowDir: [18, 50] },
      { d: 'M 30 0 L 54 100', start: [30, 0], arrowDir: [42, 50] },
      { d: 'M 14 68 L 46 68', start: [14, 68], arrowDir: [34, 68] },
    ],
  },
  B: {
    width: 58,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 32 0 C 52 0, 52 48, 32 48 L 10 48', start: [10, 0], arrowDir: [36, 4] },
      { d: 'M 10 48 L 35 48 C 56 48, 56 100, 35 100 L 10 100', start: [10, 48], arrowDir: [38, 52] },
    ],
  },
  C: {
    width: 56,
    isUpper: true,
    strokes: [
      { d: 'M 52 20 C 44 0, 8 0, 8 50 C 8 100, 44 100, 52 80', start: [52, 20], arrowDir: [26, 4] },
    ],
  },
  D: {
    width: 58,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 26 0 C 54 0, 54 100, 26 100 L 10 100', start: [10, 0], arrowDir: [38, 8] },
    ],
  },
  Đ: {
    width: 60,
    isUpper: true,
    strokes: [
      { d: 'M 14 0 L 14 100', start: [14, 0], arrowDir: [14, 44] },
      { d: 'M 14 0 L 30 0 C 56 0, 56 100, 30 100 L 14 100', start: [14, 0], arrowDir: [40, 8] },
      { d: 'M 2 50 L 34 50', start: [2, 50], arrowDir: [24, 50] },
    ],
  },
  E: {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 48 0', start: [10, 0], arrowDir: [34, 0] },
      { d: 'M 10 48 L 42 48', start: [10, 48], arrowDir: [30, 48] },
      { d: 'M 10 100 L 48 100', start: [10, 100], arrowDir: [34, 100] },
    ],
  },
  F: {
    width: 50,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 46 0', start: [10, 0], arrowDir: [32, 0] },
      { d: 'M 10 48 L 40 48', start: [10, 48], arrowDir: [28, 48] },
    ],
  },
  G: {
    width: 58,
    isUpper: true,
    strokes: [
      { d: 'M 52 20 C 44 0, 8 0, 8 50 C 8 100, 44 100, 52 82 L 52 54 L 32 54', start: [52, 20], arrowDir: [24, 4] },
    ],
  },
  H: {
    width: 56,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 48 0 L 48 100', start: [48, 0], arrowDir: [48, 44] },
      { d: 'M 10 50 L 48 50', start: [10, 50], arrowDir: [32, 50] },
    ],
  },
  I: {
    width: 26,
    isUpper: true,
    strokes: [{ d: 'M 13 0 L 13 100', start: [13, 0], arrowDir: [13, 44] }],
  },
  J: {
    width: 46,
    isUpper: true,
    strokes: [
      { d: 'M 38 0 L 38 74 C 38 102, 8 102, 8 78', start: [38, 0], arrowDir: [38, 44] },
    ],
  },
  K: {
    width: 56,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 48 0 L 10 52', start: [48, 0], arrowDir: [28, 28] },
      { d: 'M 22 36 L 50 100', start: [22, 36], arrowDir: [38, 72] },
    ],
  },
  L: {
    width: 48,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 100 L 46 100', start: [10, 100], arrowDir: [32, 100] },
    ],
  },
  M: {
    width: 68,
    isUpper: true,
    strokes: [
      { d: 'M 8 0 L 8 100', start: [8, 0], arrowDir: [8, 44] },
      { d: 'M 8 0 L 34 62 L 60 0', start: [8, 0], arrowDir: [22, 34] },
      { d: 'M 60 0 L 60 100', start: [60, 0], arrowDir: [60, 44] },
    ],
  },
  N: {
    width: 58,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 48 100', start: [10, 0], arrowDir: [30, 52] },
      { d: 'M 48 0 L 48 100', start: [48, 0], arrowDir: [48, 44] },
    ],
  },
  O: {
    width: 60,
    isUpper: true,
    strokes: [
      { d: 'M 30 0 C 4 0, 4 100, 30 100 C 56 100, 56 0, 30 0 Z', start: [30, 0], arrowDir: [12, 26] },
    ],
  },
  P: {
    width: 54,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 32 0 C 52 0, 52 52, 32 52 L 10 52', start: [10, 0], arrowDir: [36, 4] },
    ],
  },
  Q: {
    width: 62,
    isUpper: true,
    strokes: [
      { d: 'M 30 0 C 4 0, 4 100, 30 100 C 56 100, 56 0, 30 0 Z', start: [30, 0], arrowDir: [12, 26] },
      { d: 'M 36 74 L 56 102', start: [36, 74], arrowDir: [48, 90] },
    ],
  },
  R: {
    width: 56,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 100', start: [10, 0], arrowDir: [10, 44] },
      { d: 'M 10 0 L 32 0 C 52 0, 52 50, 32 50 L 10 50', start: [10, 0], arrowDir: [36, 4] },
      { d: 'M 30 50 L 50 100', start: [30, 50], arrowDir: [42, 78] },
    ],
  },
  S: {
    width: 54,
    isUpper: true,
    strokes: [
      { d: 'M 48 18 C 42 0, 10 0, 10 24 C 10 48, 48 50, 48 76 C 48 102, 12 102, 8 82', start: [48, 18], arrowDir: [22, 4] },
    ],
  },
  T: {
    width: 54,
    isUpper: true,
    strokes: [
      { d: 'M 4 0 L 50 0', start: [4, 0], arrowDir: [32, 0] },
      { d: 'M 27 0 L 27 100', start: [27, 0], arrowDir: [27, 44] },
    ],
  },
  U: {
    width: 58,
    isUpper: true,
    strokes: [
      { d: 'M 10 0 L 10 68 C 10 102, 48 102, 48 68 L 48 0', start: [10, 0], arrowDir: [10, 44] },
    ],
  },
  V: {
    width: 58,
    isUpper: true,
    strokes: [
      { d: 'M 6 0 L 29 100', start: [6, 0], arrowDir: [18, 52] },
      { d: 'M 52 0 L 29 100', start: [52, 0], arrowDir: [40, 52] },
    ],
  },
  W: {
    width: 76,
    isUpper: true,
    strokes: [
      { d: 'M 6 0 L 20 100 L 38 30 L 56 100 L 70 0', start: [6, 0], arrowDir: [14, 52] },
    ],
  },
  X: {
    width: 56,
    isUpper: true,
    strokes: [
      { d: 'M 8 0 L 48 100', start: [8, 0], arrowDir: [28, 50] },
      { d: 'M 48 0 L 8 100', start: [48, 0], arrowDir: [28, 50] },
    ],
  },
  Y: {
    width: 56,
    isUpper: true,
    strokes: [
      { d: 'M 6 0 L 28 52', start: [6, 0], arrowDir: [18, 28] },
      { d: 'M 50 0 L 28 52 L 28 100', start: [50, 0], arrowDir: [38, 28] },
    ],
  },
  Z: {
    width: 54,
    isUpper: true,
    strokes: [
      { d: 'M 8 0 L 46 0 L 8 100 L 46 100', start: [8, 0], arrowDir: [32, 0] },
    ],
  },

  /* ================= DIGITS 0-9 ================= */
  '0': {
    width: 54,
    isUpper: true,
    strokes: [
      { d: 'M 27 0 C 6 0, 6 100, 27 100 C 48 100, 48 0, 27 0 Z', start: [27, 0], arrowDir: [12, 28] },
    ],
  },
  '1': {
    width: 36,
    isUpper: true,
    strokes: [
      { d: 'M 10 22 L 24 0 L 24 100', start: [10, 22], arrowDir: [24, 30] },
    ],
  },
  '2': {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 8 24 C 8 0, 46 0, 46 26 C 46 48, 24 64, 8 100 L 48 100', start: [8, 24], arrowDir: [32, 6] },
    ],
  },
  '3': {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 10 18 C 14 0, 44 0, 44 24 C 44 44, 28 48, 20 48 C 36 48, 46 58, 46 76 C 46 102, 14 102, 8 84', start: [10, 18], arrowDir: [34, 6] },
    ],
  },
  '4': {
    width: 54,
    isUpper: true,
    strokes: [
      { d: 'M 38 0 L 6 68 L 50 68', start: [38, 0], arrowDir: [20, 38] },
      { d: 'M 38 0 L 38 100', start: [38, 0], arrowDir: [38, 48] },
    ],
  },
  '5': {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 44 0 L 12 0 L 10 44 C 20 34, 46 38, 46 68 C 46 102, 16 102, 8 86', start: [44, 0], arrowDir: [22, 0] },
    ],
  },
  '6': {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 42 12 C 30 -2, 8 16, 8 62 C 8 102, 46 102, 46 70 C 46 42, 14 42, 8 66', start: [42, 12], arrowDir: [16, 20] },
    ],
  },
  '7': {
    width: 50,
    isUpper: true,
    strokes: [
      { d: 'M 6 0 L 46 0 L 18 100', start: [6, 0], arrowDir: [30, 0] },
    ],
  },
  '8': {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 26 48 C 8 48, 8 0, 26 0 C 44 0, 44 48, 26 48 C 4 48, 4 100, 26 100 C 48 100, 48 48, 26 48', start: [26, 48], arrowDir: [12, 24] },
    ],
  },
  '9': {
    width: 52,
    isUpper: true,
    strokes: [
      { d: 'M 44 34 C 38 58, 8 58, 8 30 C 8 -2, 44 -2, 44 38 C 44 82, 26 102, 12 94', start: [44, 34], arrowDir: [22, 52] },
    ],
  },
  ' ': { width: 26, strokes: [] },
};

/** Build combining diacritic strokes for any Vietnamese accented character */
function getDiacriticStrokes(
  marks: string[],
  glyphW: number,
  isUpper: boolean
): SingleStrokeSegment[] {
  const cx = glyphW / 2;
  const topY = isUpper ? -12 : 16;
  const result: SingleStrokeSegment[] = [];
  let hasVowelMod = false;

  for (const m of marks) {
    if (m === '\u0306') {
      // Breve (ă, Ă)
      hasVowelMod = true;
      result.push({
        d: `M ${cx - 10} ${topY - 6} Q ${cx} ${topY + 6}, ${cx + 10} ${topY - 6}`,
        start: [cx - 10, topY - 6],
        arrowDir: [cx + 2, topY],
      });
    } else if (m === '\u0302') {
      // Circumflex (â, ê, ô, Â, Ê, Ô)
      hasVowelMod = true;
      result.push({
        d: `M ${cx - 11} ${topY + 3} L ${cx} ${topY - 9} L ${cx + 11} ${topY + 3}`,
        start: [cx - 11, topY + 3],
        arrowDir: [cx, topY - 9],
      });
    } else if (m === '\u031B') {
      // Horn (ơ, ư, Ơ, Ư)
      const hx = glyphW - 4;
      const hy = isUpper ? 6 : 36;
      result.push({
        d: `M ${hx - 4} ${hy} C ${hx + 8} ${hy - 4}, ${hx + 8} ${hy + 12}, ${hx - 2} ${hy + 14}`,
        start: [hx - 4, hy],
        arrowDir: [hx + 4, hy + 4],
      });
    }
  }

  const toneY = hasVowelMod ? topY - 14 : topY;
  for (const m of marks) {
    if (m === '\u0301') {
      // Sắc
      result.push({
        d: `M ${cx + 8} ${toneY - 10} L ${cx - 2} ${toneY + 2}`,
        start: [cx + 8, toneY - 10],
        arrowDir: [cx + 2, toneY - 3],
      });
    } else if (m === '\u0300') {
      // Huyền
      result.push({
        d: `M ${cx - 8} ${toneY - 10} L ${cx + 2} ${toneY + 2}`,
        start: [cx - 8, toneY - 10],
        arrowDir: [cx - 2, toneY - 3],
      });
    } else if (m === '\u0309') {
      // Hỏi
      result.push({
        d: `M ${cx - 4} ${toneY - 9} C ${cx + 6} ${toneY - 11}, ${cx + 6} ${toneY - 1}, ${cx - 2} ${toneY + 2} L ${cx - 2} ${toneY + 6}`,
        start: [cx - 4, toneY - 9],
        arrowDir: [cx + 4, toneY - 5],
      });
    } else if (m === '\u0303') {
      // Ngã
      result.push({
        d: `M ${cx - 9} ${toneY - 2} C ${cx - 4} ${toneY - 10}, ${cx + 4} ${toneY + 6}, ${cx + 9} ${toneY - 4}`,
        start: [cx - 9, toneY - 2],
        arrowDir: [cx, toneY - 2],
      });
    } else if (m === '\u0323') {
      // Nặng
      result.push({
        d: `M ${cx} 112 L ${cx} 116`,
        start: [cx, 112],
        arrowDir: [cx, 116],
      });
    }
  }

  return result;
}

export function getSingleStrokeGlyph(ch: string): SingleStrokeGlyph | null {
  if (BASE_GLYPHS[ch]) return BASE_GLYPHS[ch];
  const nfd = ch.normalize('NFD');
  const baseChar = nfd[0];
  const base = BASE_GLYPHS[baseChar];
  if (!base) return null;
  const marks = Array.from(nfd.slice(1));
  if (marks.length === 0) return base;
  return {
    width: base.width,
    isUpper: base.isUpper,
    strokes: [...base.strokes, ...getDiacriticStrokes(marks, base.width, Boolean(base.isUpper))],
  };
}
