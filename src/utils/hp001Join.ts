/**
 * HP001 Cursive Letter Joining (Nối nét chữ theo chuẩn HP001: ơ-i, o-n, y-ê...)
 * Verified directly against the glyph table of HP001_4_hang_normal.ttf & HP001_5_hang_normal.ttf:
 *   - Pre-joined ligatures: oa(926), oc(927), ơi(928), oi(929), ơt(931), ot(932), ơp(933), op(934),
 *     ơm(935), om(936), ơn(937), on(938), ơu(939), oon(940), ơc(941), ooc(946), oóc(947),
 *     ốc(976), ộc(977), ởm(981), ỡm(982)
 *   - High top-left connecting tails after toned o/ô/ơ: i(956), n(918), m(917), t(921), u(943)
 *   - High-curved e after b/v/o: e(925)
 *   - y-ê joining: y(912/911/972) + ê(472..477)
 */

type Tone = 0 | 1 | 2 | 3 | 4 | 5; // 0: ngang, 1: sắc, 2: huyền, 3: hỏi, 4: ngã, 5: nặng

interface CharInfo {
  base: string;
  isCap: boolean;
  tone: Tone;
  raw: string;
}

const VOWEL_TONES: Record<string, { base: string; tone: Tone }> = {
  a: { base: 'a', tone: 0 }, á: { base: 'a', tone: 1 }, à: { base: 'a', tone: 2 },
  ả: { base: 'a', tone: 3 }, ã: { base: 'a', tone: 4 }, ạ: { base: 'a', tone: 5 },
  ă: { base: 'ă', tone: 0 }, ắ: { base: 'ă', tone: 1 }, ằ: { base: 'ă', tone: 2 },
  ẳ: { base: 'ă', tone: 3 }, ẵ: { base: 'ă', tone: 4 }, ặ: { base: 'ă', tone: 5 },
  â: { base: 'â', tone: 0 }, ấ: { base: 'â', tone: 1 }, ầ: { base: 'â', tone: 2 },
  ẩ: { base: 'â', tone: 3 }, ẫ: { base: 'â', tone: 4 }, ậ: { base: 'â', tone: 5 },
  e: { base: 'e', tone: 0 }, é: { base: 'e', tone: 1 }, è: { base: 'e', tone: 2 },
  ẻ: { base: 'e', tone: 3 }, ẽ: { base: 'e', tone: 4 }, ẹ: { base: 'e', tone: 5 },
  ê: { base: 'ê', tone: 0 }, ế: { base: 'ê', tone: 1 }, ề: { base: 'ê', tone: 2 },
  ể: { base: 'ê', tone: 3 }, ễ: { base: 'ê', tone: 4 }, ệ: { base: 'ê', tone: 5 },
  i: { base: 'i', tone: 0 }, í: { base: 'i', tone: 1 }, ì: { base: 'i', tone: 2 },
  ỉ: { base: 'i', tone: 3 }, ĩ: { base: 'i', tone: 4 }, ị: { base: 'i', tone: 5 },
  o: { base: 'o', tone: 0 }, ó: { base: 'o', tone: 1 }, ò: { base: 'o', tone: 2 },
  ỏ: { base: 'o', tone: 3 }, õ: { base: 'o', tone: 4 }, ọ: { base: 'o', tone: 5 },
  ô: { base: 'ô', tone: 0 }, ố: { base: 'ô', tone: 1 }, ồ: { base: 'ô', tone: 2 },
  ổ: { base: 'ô', tone: 3 }, ỗ: { base: 'ô', tone: 4 }, ộ: { base: 'ô', tone: 5 },
  ơ: { base: 'ơ', tone: 0 }, ớ: { base: 'ơ', tone: 1 }, ờ: { base: 'ơ', tone: 2 },
  ở: { base: 'ơ', tone: 3 }, ỡ: { base: 'ơ', tone: 4 }, ợ: { base: 'ơ', tone: 5 },
  u: { base: 'u', tone: 0 }, ú: { base: 'u', tone: 1 }, ù: { base: 'u', tone: 2 },
  ủ: { base: 'u', tone: 3 }, ũ: { base: 'u', tone: 4 }, ụ: { base: 'u', tone: 5 },
  ư: { base: 'ư', tone: 0 }, ứ: { base: 'ư', tone: 1 }, ừ: { base: 'ư', tone: 2 },
  ử: { base: 'ư', tone: 3 }, ữ: { base: 'ư', tone: 4 }, ự: { base: 'ư', tone: 5 },
  y: { base: 'y', tone: 0 }, ý: { base: 'y', tone: 1 }, ỳ: { base: 'y', tone: 2 },
  ỷ: { base: 'y', tone: 3 }, ỹ: { base: 'y', tone: 4 }, ỵ: { base: 'y', tone: 5 },
};

function analyzeChar(ch: string): CharInfo {
  const lower = ch.toLowerCase();
  const isCap = ch !== lower;
  const v = VOWEL_TONES[lower];
  if (v) return { base: v.base, isCap, tone: v.tone, raw: ch };
  return { base: lower, isCap, tone: 0, raw: ch };
}

function isLetter(ch: string): boolean {
  return /[a-zA-ZÀ-ỹ]/.test(ch);
}

const fromCodes = (...codes: number[]) => String.fromCharCode(...codes);

const O_GROUP = new Set(['o', 'ô', 'ơ']);
const E_GROUP = new Set(['e', 'ê']);

// 3-char pre-joined ligatures in HP001_4_hang / HP001_5_hang
const LIGATURES_3: Record<string, number> = {
  oon: 940,
  ooc: 946,
  oóc: 947,
};

// 2-char pre-joined ligatures in HP001_4_hang / HP001_5_hang
const LIGATURES_2: Record<string, number> = {
  oa: 926,
  oc: 927,
  ơi: 928,
  oi: 929,
  ơt: 931,
  ot: 932,
  ơp: 933,
  op: 934,
  ơm: 935,
  om: 936,
  ơn: 937,
  on: 938,
  ơu: 939,
  ơc: 941,
  ốc: 976,
  ộc: 977,
  ởm: 981,
  ỡm: 982,
};

// Consonants before e / ê
const CONS_BEFORE_E: Record<string, number> = {
  b: 967,
  d: 910,
  đ: 913,
  k: 915,
  l: 916,
  m: 917,
  n: 918,
  t: 921,
  x: 922,
};

// ê after y / Y (all 6 tones: 472..477)
const E_HAT_AFTER_Y: number[] = [472, 473, 474, 475, 476, 477];

function transformWord(word: string): string {
  const chars = Array.from(word);
  const infos = chars.map(analyzeChar);
  const out: string[] = [];

  for (let i = 0; i < chars.length; i++) {
    const cur = infos[i];
    if (!isLetter(cur.raw)) {
      out.push(cur.raw);
      continue;
    }

    // Check 3-letter pre-joined ligatures (lowercase)
    if (i + 2 < chars.length && !cur.isCap && !infos[i + 1].isCap && !infos[i + 2].isCap) {
      const tri = chars[i] + chars[i + 1] + chars[i + 2];
      if (LIGATURES_3[tri]) {
        out.push(fromCodes(LIGATURES_3[tri]));
        i += 2;
        continue;
      }
    }

    // Check 2-letter pre-joined ligatures (lowercase: ơi, oi, on, ơn, om, ơm, ot, ơt, op, ơp, oc, ơc, oa, ốc, ộc, ởm, ỡm)
    if (i + 1 < chars.length && !cur.isCap && !infos[i + 1].isCap) {
      const pair = chars[i] + chars[i + 1];
      if (LIGATURES_2[pair]) {
        out.push(fromCodes(LIGATURES_2[pair]));
        i += 1;
        continue;
      }
    }

    const prev = i > 0 && isLetter(chars[i - 1]) ? infos[i - 1] : null;
    const next = i < chars.length - 1 && isLetter(chars[i + 1]) ? infos[i + 1] : null;

    // High top-left connecting tails after toned o / ô / ơ (e.g. nói, rồi, người, bốn, tròn, xóm, tốt, một)
    if (!cur.isCap && prev && O_GROUP.has(prev.base)) {
      if (cur.base === 'i' && cur.tone === 0 && !next) {
        out.push(fromCodes(956));
        continue;
      }
      if (cur.base === 'n' && (!next || next.base === 'g')) {
        out.push(fromCodes(918));
        continue;
      }
      if (cur.base === 'm' && !next) {
        out.push(fromCodes(917));
        continue;
      }
      if (cur.base === 't' && !next) {
        out.push(fromCodes(921));
        continue;
      }
      if (cur.base === 'u' && cur.tone === 0 && !next) {
        out.push(fromCodes(943));
        continue;
      }
      if (cur.base === 'e' && cur.tone === 0) {
        out.push(fromCodes(925));
        continue;
      }
    }

    // High-curved e after b / v (level tone e)
    if (!cur.isCap && cur.base === 'e' && cur.tone === 0 && prev && (prev.base === 'b' || prev.base === 'v')) {
      out.push(fromCodes(925));
      continue;
    }

    // y / Y before ê -> joined y (912 word-initial, 911 after consonant, 972 uppercase Y)
    if (cur.base === 'y' && cur.tone === 0 && next && next.base === 'ê') {
      if (cur.isCap) {
        out.push(fromCodes(972));
      } else if (!prev) {
        out.push(fromCodes(912));
      } else {
        out.push(fromCodes(911));
      }
      continue;
    }

    // ê after y / Y (followed by m, n, u, t, c) -> 472..477
    if (
      !cur.isCap &&
      cur.base === 'ê' &&
      prev &&
      prev.base === 'y' &&
      next &&
      ['m', 'n', 'u', 't', 'c'].includes(next.base)
    ) {
      out.push(fromCodes(E_HAT_AFTER_Y[cur.tone]));
      continue;
    }

    // r before e, ê -> 962 (or 923 after t); r before other vowels -> 479
    if (!cur.isCap && cur.base === 'r') {
      if (next && E_GROUP.has(next.base)) {
        out.push(fromCodes(prev && prev.base === 't' ? 923 : 962));
        continue;
      }
      if (!prev || (prev.base === 't' && prev.isCap)) {
        out.push(fromCodes(479));
        continue;
      }
    }

    // Consonants (b, d, đ, k, l, m, n, t, x) before e / ê
    if (!cur.isCap && CONS_BEFORE_E[cur.base] && next && E_GROUP.has(next.base)) {
      out.push(fromCodes(CONS_BEFORE_E[cur.base]));
      continue;
    }

    out.push(cur.raw);
  }

  return out.join('');
}

export function joinHp001Text(text: string): string {
  return text
    .split(/(\s+)/)
    .map((part) => (part.trim() ? transformWord(part) : part))
    .join('');
}
