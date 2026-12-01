/**
 * HP001 Cursive Letter Joining (Nối nét chữ theo chuẩn HP001: ơ-i, ờ-i, o-n, ô-n, y-ê...)
 * Complete table of 80+ pre-joined ligatures & high-tail connectors verified directly
 * against HP001_4_hang_normal.ttf & HP001_5_hang_normal.ttf.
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

// 3-char pre-joined ligatures
const LIGATURES_3: Record<string, number> = {
  oon: 940,
  ooc: 946,
  oóc: 947,
  oọc: 493,
};

// 2-char pre-joined ligatures (verified directly in HP001_4_hang_normal.ttf)
const LIGATURES_2: Record<string, number> = {
  // ơ-i / o-i / ô-i
  ơi: 928, ới: 414, ời: 415,
  oi: 929, ói: 256, òi: 257, ỏi: 264, õi: 265, ọi: 266,
  ôi: 267, ối: 274, ồi: 275, ổi: 276, ỗi: 277, ội: 278,

  // o-n / ơ-n / ô-n
  on: 938, ón: 343, òn: 348, ỏn: 349, õn: 358, ọn: 359,
  ơn: 937, ớn: 326, ờn: 330, ởn: 331, ỡn: 335, ợn: 342,
  ôn: 362, ốn: 363, ồn: 364, ổn: 365, ỗn: 370, ộn: 371,

  // o-m / ơ-m / ô-m
  om: 936, óm: 298, òm: 299, ỏm: 300, õm: 301, ọm: 302,
  ơm: 935, ớm: 293, ờm: 294, ởm: 981, ỡm: 982, ợm: 295,
  ôm: 303, ốm: 308, ồm: 309, ổm: 310, ỗm: 311, ộm: 312,

  // o-t / ơ-t / ô-t
  ot: 932, ót: 285, ọt: 288,
  ơt: 931, ớt: 279, ợt: 284,
  ôt: 332, ốt: 333, ột: 334,

  // o-p / ơ-p / ô-p
  op: 934, óp: 291, ọp: 292,
  ơp: 933, ớp: 289, ợp: 290,
  ôp: 315, ốp: 316, ộp: 325,

  // o-c / ơ-c / ô-c
  oc: 927, óc: 329, ọc: 460,
  ơc: 941,
  ốc: 976, ộc: 977,

  // ơ-u
  ơu: 939, ớu: 372, ợu: 373,

  // o-a / o-ă
  oa: 926, óa: 418, òa: 419, ỏa: 420, õa: 421, ọa: 422, oá: 488, oạ: 306,
  oă: 281, oắ: 307, oằ: 380, oẳ: 383, oẵ: 395, oặ: 480,
};

// Consonants before e / ê (only b has a distinct clean variant in HP001_4_hang/5_hang;
// 917/918/921 are top-left-tail variants for m/n/t AFTER o/ô/ơ, not before e/ê!)
const CONS_BEFORE_E: Record<string, number> = {
  b: 967,
};

// o before e (all 6 tones verified present in HP001_4_hang & HP001_5_hang)
const O_BEFORE_E: number[] = [966, 319, 320, 356, 366, 367];

// e after consonants (m, n, k, l, d, đ, t, x, r, h, c, p, g, b, v) -> short clean entry without crossing tail
const E_AFTER_CONS: number[] = [970, 271, 280, 983, 984, 283];

// ê after y / Y or consonants (all 6 tones: 472..477)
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

    // Check 2-letter pre-joined ligatures (lowercase: ời, ới, ồi, ón, òn, ớn, ờn, ốt, ớp, óc, ọc, oa...)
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

    // o before e (khoe, khỏe, xòe, loe...) -> o with inner loop (966 / 319..367)
    if (!cur.isCap && cur.base === 'o' && next && next.base === 'e') {
      out.push(fromCodes(O_BEFORE_E[cur.tone]));
      continue;
    }

    // High top-left connecting tails after toned o / ô / ơ not covered by 2-letter ligatures (e.g. nói, gọi, hỏi)
    if (!cur.isCap && prev && O_GROUP.has(prev.base)) {
      if (cur.base === 'i' && cur.tone === 0 && !next) {
        out.push(fromCodes(321)); // Dotted cursive i with high top-left connecting tail!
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
        out.push(fromCodes(968)); // Clean e after o (966+968 for khoe, khỏe, xòe!)
        continue;
      }
    }

    // q + u (quá, quả, quê, quen, quần, quý...) -> u with clean mid-left diagonal connecting stroke (960)
    if (!cur.isCap && cur.base === 'u' && cur.tone === 0 && prev && prev.base === 'q') {
      out.push(fromCodes(960));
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

    // e / é / è / ẻ / ẽ / ẹ after consonants -> smooth joined e (970, 271, 280, 983, 984, 283)
    // Eliminates the protruding bottom-left tick in mèo, mẹ, đẹp, kẹo, bé, vẽ...
    if (
      !cur.isCap &&
      cur.base === 'e' &&
      prev &&
      ['m', 'n', 'k', 'l', 'd', 'đ', 't', 'x', 'r', 'h', 'c', 'p', 'g', 'b', 'v'].includes(prev.base)
    ) {
      out.push(fromCodes(E_AFTER_CONS[cur.tone]));
      continue;
    }

    // ê after y / Y / u or any consonant -> clean joined ê (472..477) without double-crossing tail
    if (
      !cur.isCap &&
      cur.base === 'ê' &&
      prev &&
      ['y', 'u', 'k', 'n', 'm', 't', 'x', 'r', 'd', 'đ', 'l', 'h', 'p', 'c', 'g', 's', 'b', 'v'].includes(prev.base) &&
      (!next || ['m', 'n', 'u', 't', 'c', 'p'].includes(next.base))
    ) {
      out.push(fromCodes(E_HAT_AFTER_Y[cur.tone]));
      continue;
    }

    // Check 2-letter pre-joined 'tr' before e / ê (923 is the combined 'tr' ligature!)
    if (
      !cur.isCap &&
      cur.base === 't' &&
      i + 2 < chars.length &&
      !infos[i + 1].isCap &&
      infos[i + 1].base === 'r' &&
      E_GROUP.has(infos[i + 2].base)
    ) {
      out.push(fromCodes(923));
      i += 1;
      continue;
    }

    // r before e, ê -> 962; standalone/initial r before other vowels -> 479
    if (!cur.isCap && cur.base === 'r') {
      if (next && E_GROUP.has(next.base) && !(prev && prev.base === 't')) {
        out.push(fromCodes(962));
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
