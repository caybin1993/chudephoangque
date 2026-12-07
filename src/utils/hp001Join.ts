/**
 * HP001 Cursive Letter Joining (Nối nét chữ theo chuẩn HP001: ơ-i, o-n, y-ê, b-i, kh/nh/ch/gh/ph/th...)
 * Comprehensive joining engine combining:
 *  - Native 2-letter & 3-letter pre-joined ligatures in HP001_4_hang / HP001_5_hang
 *  - All 6 Vietnamese digraphs (kh, nh, ch, gh, ph, th, Gh) + tr before e/ê
 *  - Context-sensitive consonants before e/ê (b, d, đ, k, l, r, x, H, K, L, M, R)
 *  - High-connecting vowels (i, u, ư) after b, v, s, q & uppercase B, C, D, Đ, G, S, T, V, X
 *  - Smooth e / ê joining variants after consonants, b, v, s, o, y, i, u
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
const HIGH_EXIT_LOWER = new Set(['b', 'v', 's']);
const HIGH_EXIT_UPPER = new Set(['B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'I', 'O', 'Ô', 'Ơ', 'S', 'T', 'V', 'X']);
// Capitals/lowercase with positive rsb (+68..+128) that require bridge stroke 454 before high-entry i/u/ư
const BRIDGE_454_BEFORE_IU = new Set(['B', 'C', 'D', 'Đ', 'E', 'Ê', 'I', 'O', 'Ô', 'Ơ', 'T', 'X']);
// Uppercase vowels O, Ô, Ơ, E, Ê, I (any tone) that join into coda n, m, t, p, c, ch, nh
const UPPER_VOWEL_JOIN_BASES = new Set(['o', 'ô', 'ơ', 'e', 'ê', 'i']);

// 3-char pre-joined ligatures
const LIGATURES_3: Record<string, number> = {
  oon: 940,
  ooc: 946,
  oóc: 947,
  oọc: 493,
};

// 2-char pre-joined vowel+coda ligatures (verified in all 4 HP001 fonts)
const LIGATURES_2: Record<string, number> = {
  // ơ-i / o-i / ô-i (all 6 tones)
  ơi: 928, ới: 414, ời: 415, ởi: 9643, ỡi: 491, ợi: 9702,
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
  ơc: 941, ớc: 976, ợc: 977,
  ôc: 8243, ốc: 492, ộc: 8467,

  // ơ-u
  ơu: 939, ớu: 372, ợu: 373,

  // o-a / o-ă (both old & new orthography)
  oa: 926, óa: 418, òa: 419, ỏa: 420, õa: 421, ọa: 422,
  oá: 488, oà: 9830, oả: 9834, oã: 9835, oạ: 306,
  oă: 281, oắ: 307, oằ: 380, oẳ: 383, oẵ: 395, oặ: 480,
};

// 2-letter consonant digraphs (all verified in HP001_4_hang & HP001_5_hang)
const DIGRAPHS_LOWER: Record<string, { beforeE: number; normal: number; final?: number }> = {
  kh: { beforeE: 902, normal: 948 },
  nh: { beforeE: 903, normal: 951, final: 950 },
  ch: { beforeE: 904, normal: 949 },
  gh: { beforeE: 905, normal: 952 },
  ph: { beforeE: 906, normal: 953 },
  th: { beforeE: 908, normal: 954 },
};

// Lowercase single consonants with long-tail (rsb ≈ -128) before e / ê
const CONS_BEFORE_E: Record<string, number> = {
  b: 967,
  d: 910,
  đ: 913,
  h: 914,
  k: 915,
  l: 916,
  t: 921,
  x: 922,
};

// Word-initial m / n with low exit tail (rsb ≈ -135) before e / ê (mèo, mẹ, mê, nét, nên...)
const INITIAL_MN_BEFORE_E: Record<string, number> = {
  m: 917,
  n: 918,
};

// Letters before which 'v' uses clean high-oval connector 957 (va, và, văn, vâng, vo, vỏ, vô, vở...)
const V_ROUND_NEXT = new Set(['a', 'ă', 'â', 'o', 'ô', 'ơ', 'c', 'd', 'đ', 'g', 'q']);

// Uppercase single consonants before e / ê
const UPPER_BEFORE_E: Record<string, number> = {
  H: 965,
  K: 964,
  L: 971,
  M: 958,
  R: 945,
};

// o before e (all 6 tones)
const O_BEFORE_E: number[] = [966, 319, 320, 356, 366, 367];

// e after high-exit b / v / o -> high-entry e (mid-word vs word-final without trailing stub)
const E_AFTER_BVO: number[] = [970, 271, 280, 983, 984, 283];
const E_AFTER_BVO_FINAL: number[] = [968, 574, 489, 490, 575, 576];

// e after s (mid-word & final, all 6 tones — lsb=-195 welds directly into s's rsb=+115!)
const E_AFTER_S_MID: number[] = [925, 384, 385, 386, 387, 388];
const E_AFTER_S_FINAL: number[] = [974, 403, 404, 405, 406, 407];

// e after consonants & medials -> clean low-entry e without crossing bottom-left tick (900..8722)
const E_CLEAN_AFTER_CONS: number[] = [900, 731, 733, 734, 711, 8722];

// ê after low-tail consonants & medials (x, đ, d, m, n, t, k, l, h, r, u, i, kh..th, tr, H, K, L, M, R, Gh)
// Exact ê twin of E_CLEAN_AFTER_CONS (gid 410..415, inner diagonal at y=150 — identical to 'e' in xem & đem!)
const E_HAT_CLEAN_AFTER_CONS: number[] = [322, 286, 987, 988, 287, 304];

// ê after y / Y (and mid-height exit g, c, p, G) -> raised inner diagonal (472..477)
const E_HAT_AFTER_Y: number[] = [472, 473, 474, 475, 476, 477];

// ê after b / v (mid-word vs word-final without trailing stub)
const E_HAT_AFTER_BV: number[] = [313, 314, 478, 317, 985, 986];
const E_HAT_AFTER_BV_FINAL: number[] = [579, 580, 478, 581, 582, 462];

// ê after s (mid-word & final, all 6 tones)
const E_HAT_AFTER_S_MID: number[] = [389, 390, 391, 392, 393, 394];
const E_HAT_AFTER_S_FINAL: number[] = [408, 409, 410, 411, 412, 413];

// High-connecting i / u / ư after b, v, s (and uppercase B, C, D, Đ, G, S, T, V, X)
const I_HIGH: number[] = [901, 357, 368, 369, 378, 379];
const U_HIGH: number[] = [943, 508, 509, 510, 511, 7808];
const UW_HIGH: number[] = [944, 7809, 7810, 7811, 7812, 7813];

// Isolated / word-initial i, y, u & ư with slanted upward diagonal entry stroke (all 6 tones, matching 'yêu')
const I_INITIAL: number[] = [321, 350, 351, 262, 263, 337];
const Y_INITIAL: number[] = [8976, 282, 341, 344, 345, 730];
const U_INITIAL: number[] = [270, 978, 268, 269, 979, 355];
const UW_INITIAL: number[] = [340, 354, 327, 328, 336, 980];

function transformWord(word: string, isBoldFont = false): string {
  const chars = Array.from(word);
  const infos = chars.map(analyzeChar);
  const out: string[] = [];

  for (let i = 0; i < chars.length; i++) {
    const cur = infos[i];
    if (!isLetter(cur.raw)) {
      out.push(cur.raw);
      continue;
    }

    const prev = i > 0 && isLetter(chars[i - 1]) ? infos[i - 1] : null;
    const next = i < chars.length - 1 && isLetter(chars[i + 1]) ? infos[i + 1] : null;
    const next2 = i + 2 < chars.length && isLetter(chars[i + 2]) ? infos[i + 2] : null;

    // 1. 3-letter pre-joined ligatures (lowercase: oon, ooc, oóc, oọc)
    if (i + 2 < chars.length && !cur.isCap && !infos[i + 1].isCap && !infos[i + 2].isCap) {
      const tri = chars[i] + chars[i + 1] + chars[i + 2];
      if (LIGATURES_3[tri]) {
        out.push(fromCodes(LIGATURES_3[tri]));
        i += 2;
        continue;
      }
    }

    // 2. Capitalized 'Gh' digraph (Ghế -> 374, Ghi -> 375) & 'G' before i/u/ư -> 973 (Gió, Giữ, Gửi)
    if (cur.raw === 'G' && next && !next.isCap) {
      if (next.base === 'h') {
        if (next2 && E_GROUP.has(next2.base)) {
          out.push(fromCodes(374));
          i += 1;
          continue;
        }
        if (!next2 || next2.base === 'i') {
          out.push(fromCodes(375));
          i += 1;
          continue;
        }
      }
      if (next.base === 'i' || next.base === 'u' || next.base === 'ư') {
        out.push(fromCodes(973));
        continue;
      }
    }

    const prevUpperVowelJoin = prev !== null && prev.isCap && UPPER_VOWEL_JOIN_BASES.has(prev.base);

    // 3. Lowercase 2-letter consonant digraphs (kh, nh, ch, gh, ph, th)
    if (!cur.isCap && next && !next.isCap) {
      const pair = cur.base + next.base;
      const dg = DIGRAPHS_LOWER[pair];
      if (dg) {
        const prefix = prevUpperVowelJoin && (pair === 'ch' || pair === 'nh') ? fromCodes(454) : '';
        if (next2 && E_GROUP.has(next2.base)) {
          out.push(prefix + fromCodes(dg.beforeE));
        } else if (!next2 && prev && dg.final) {
          out.push(prefix + fromCodes(dg.final));
        } else {
          out.push(prefix + fromCodes(dg.normal));
        }
        i += 1;
        continue;
      }
    }

    // 4. 2-letter pre-joined 'tr' before e / ê (923 is the combined 'tr' ligature)
    if (
      !cur.isCap &&
      cur.base === 't' &&
      next &&
      !next.isCap &&
      next.base === 'r' &&
      next2 &&
      E_GROUP.has(next2.base)
    ) {
      out.push(fromCodes(923));
      i += 1;
      continue;
    }

    // 5. 2-letter pre-joined vowel+coda ligatures (ời, ới, ồi, ón, òn, ớn, ờn, ốt, ớp, óc, ọc, oa...)
    if (i + 1 < chars.length && !cur.isCap && !infos[i + 1].isCap) {
      const pair = chars[i] + chars[i + 1];
      if (LIGATURES_2[pair]) {
        out.push(fromCodes(LIGATURES_2[pair]));
        i += 1;
        continue;
      }
    }

    // 6. Uppercase single consonants before e / ê (H, K, L, M, R)
    if (cur.isCap && UPPER_BEFORE_E[cur.raw] && next && E_GROUP.has(next.base)) {
      out.push(fromCodes(UPPER_BEFORE_E[cur.raw]));
      continue;
    }

    // 7. b before i / u / ư -> high-exit b (955: biếc, bình, bút, bướm)
    if (!cur.isCap && cur.base === 'b' && next && (next.base === 'i' || next.base === 'u' || next.base === 'ư')) {
      out.push(fromCodes(955));
      continue;
    }

    // 7b. Contextual v joining (matching hoclieu.app):
    //  - Before a/ă/â/o/ô/ơ/c/d/đ/g/q -> 553 (va, và, văn, vâng, vo, vở...)
    //  - Before i/u/ư -> 555 (vui, vững, viết, vì...)
    //  - Before e/ê -> 556 (vẻ, vẽ, về, vệ, vên...)
    if (!cur.isCap && cur.base === 'v' && next && !next.isCap) {
      if (V_ROUND_NEXT.has(next.base)) {
        out.push(fromCodes(553));
        continue;
      }
      if (next.base === 'i' || next.base === 'u' || next.base === 'ư') {
        out.push(fromCodes(555));
        continue;
      }
      if (E_GROUP.has(next.base)) {
        out.push(fromCodes(556));
        continue;
      }
    }

    // 8. o before e (khoe, khỏe, xòe, xoè, khoẻ, loe...) -> o with inner loop (966 / 319..367)
    if (!cur.isCap && cur.base === 'o' && next && next.base === 'e') {
      out.push(fromCodes(O_BEFORE_E[cur.tone]));
      continue;
    }

    // 9. Coda joining after uppercase vowels O, Ô, Ơ, E, Ê, I (any tone: Ông, Ơn, Ôm, Ớt, Ốp, Ốc, Em, Êm, Ít, Ép...)
    if (!cur.isCap && prevUpperVowelJoin) {
      if (cur.base === 'n' && (!next || next.base === 'g')) {
        out.push(fromCodes(457, 459));
        continue;
      }
      if (cur.base === 'm' && !next) {
        out.push(isBoldFont ? fromCodes(457, 458) : fromCodes(457, 458, 459));
        continue;
      }
      if (cur.base === 't' && !next) {
        out.push(fromCodes(942));
        continue;
      }
      if (cur.base === 'p' && !next) {
        out.push(fromCodes(454, 456));
        continue;
      }
      if (cur.base === 'c' && !next) {
        out.push(fromCodes(454, 99));
        continue;
      }
    }

    // 9b. High top-left connecting tails after lowercase toned o / ô / ơ not covered by 2-letter ligatures
    if (!cur.isCap && prev && !prev.isCap && O_GROUP.has(prev.base)) {
      if (cur.base === 'i' && cur.tone === 0 && !next) {
        out.push(fromCodes(321));
        continue;
      }
      if (cur.base === 'u' && cur.tone === 0 && !next) {
        out.push(fromCodes(943));
        continue;
      }
      if (cur.base === 't' && !next) {
        out.push(fromCodes(932, 942)); // e.g. ỏt, òt, ởt
        continue;
      }
      if (cur.base === 'p' && !next) {
        out.push(fromCodes(932, 456)); // e.g. ỏp, òp, ởp
        continue;
      }
    }

    // 10. Lowercase q + u -> q uses high-exit connector 469; uppercase Q + u before e/ê -> 961
    if (!cur.isCap && cur.base === 'q' && next && !next.isCap && next.base === 'u') {
      out.push(fromCodes(469));
      continue;
    }
    if (!cur.isCap && cur.base === 'u' && prev && prev.base === 'q') {
      if (prev.isCap) {
        if (cur.tone === 0 && next && E_GROUP.has(next.base)) {
          out.push(fromCodes(961));
          continue;
        }
      } else {
        if (cur.tone === 0 && next && E_GROUP.has(next.base)) {
          out.push(fromCodes(924));
        } else {
          out.push(fromCodes(U_HIGH[cur.tone]));
        }
        continue;
      }
    }

    const prevUpperBase = prev && prev.isCap ? prev.base.toUpperCase() : '';
    const prevIsHighExit =
      prev !== null &&
      ((!prev.isCap && HIGH_EXIT_LOWER.has(prev.base)) || (prev.isCap && HIGH_EXIT_UPPER.has(prevUpperBase)));
    const needsBridge454 =
      prev !== null &&
      ((!prev.isCap && prev.base === 's') || (prev.isCap && BRIDGE_454_BEFORE_IU.has(prevUpperBase)));
    const iuBridge = needsBridge454 ? fromCodes(454) : '';

    // 11. i joining rules (i, in, ít, biếc, viết, bình, sĩ, tiếng, kiến...)
    if (!cur.isCap && cur.base === 'i') {
      if (prevIsHighExit) {
        if (cur.tone === 0 && next && E_GROUP.has(next.base)) {
          out.push(iuBridge + fromCodes(956)); // High-entry i before e/ê (biếc, viết, biển, viên, siêu, Tiếng, Điện)
          continue;
        }
        out.push(iuBridge + fromCodes(I_HIGH[cur.tone])); // High-entry i (Ơi, Ời, Ôi, Oi, Bí, Đi, Tí, sĩ...)
        continue;
      }
      if (cur.tone === 0 && next && E_GROUP.has(next.base)) {
        if (!prev) {
          out.push(fromCodes(920)); // Word-initial i before e/ê
        } else if (!['a', 'p', 'u', 'ư'].includes(prev.base)) {
          out.push(fromCodes(919)); // Consonant + i before e/ê (tiếng, kiến, miền, chiều)
        } else {
          out.push(cur.raw);
        }
        continue;
      }
      if (!prev || prev.raw === 'N' || prev.raw === 'P') {
        out.push(fromCodes(I_INITIAL[cur.tone])); // Isolated / initial i with diagonal entry stroke
        continue;
      }
    }

    // 12. u joining rules (u, uế, uống, bút, vui, sức, Bút, Tú, Đủ, Cú, Xuân, Êu, Ỉu, suê, buê, thuê, huệ...)
    if (!cur.isCap && cur.base === 'u') {
      if (prevIsHighExit) {
        if (cur.tone === 0 && next && E_GROUP.has(next.base)) {
          out.push(iuBridge + fromCodes(924)); // High-entry u with low exit tail before e/ê (suê, buê, Tuệ, Tuyết)
          continue;
        }
        out.push(iuBridge + fromCodes(U_HIGH[cur.tone])); // High-entry u (bút, vui, sức, Bút, Tú, Đủ, Cú, Xuân)
        continue;
      }
      if (!prev || prev.raw === 'N' || prev.raw === 'P') {
        if (cur.tone === 0 && next && E_GROUP.has(next.base)) {
          out.push(fromCodes(960)); // Word-initial u before e/ê (slanted entry + low exit tail)
        } else {
          out.push(fromCodes(U_INITIAL[cur.tone])); // Isolated / initial u with slanted entry stroke
        }
        continue;
      }
      if (cur.tone === 0 && prev && next && E_GROUP.has(next.base)) {
        out.push(fromCodes(961)); // u after consonant before e/ê (thuê, huệ, tuệ)
        continue;
      }
    }

    // 13. ư joining rules (ư, ưng, ưa, bức, bướm, vườn, sữa, Bướm, Từ, Tươi, Cửa, Đường, Xưa...)
    if (!cur.isCap && cur.base === 'ư') {
      if (prevIsHighExit) {
        out.push(iuBridge + fromCodes(UW_HIGH[cur.tone]));
        continue;
      }
      if (!prev || prev.raw === 'N' || prev.raw === 'P') {
        out.push(fromCodes(UW_INITIAL[cur.tone])); // Isolated / initial ư with slanted entry stroke
        continue;
      }
    }

    // 14. y / Y contextual forms:
    //  - Before ê -> joined y (912 word-initial 'yêu', 911 after consonant, 972 uppercase Y)
    //  - Isolated / word-initial NOT before ê -> 8976..730 (slanted upward entry stroke matching 'yêu'!)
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
    if (!cur.isCap && cur.base === 'y' && (!prev || prev.raw === 'N' || prev.raw === 'P')) {
      out.push(fromCodes(Y_INITIAL[cur.tone]));
      continue;
    }

    // 15. e / é / è / ẻ / ẽ / ẹ joining:
    //  - After high-exit b / v / o: high-entry e (970/271/280/983/984/283, final 968)
    //  - After s or uppercase B, T, X (sen, sẻ, Bé, Bè, Tên, Tẻ, Xe, Xé): s/BTX-connector e (925..388 / 974..407)
    //  - After any other lowercase letter or connecting capital (G, H, K, L, M, R, Y):
    //    clean low-entry e (900/731/733/734/711/8722) with ZERO crossing bottom-left tick!
    if (!cur.isCap && cur.base === 'e' && prev) {
      if (!prev.isCap && (prev.base === 'b' || prev.base === 'v' || prev.base === 'o')) {
        if (!next) {
          out.push(fromCodes(E_AFTER_BVO_FINAL[cur.tone]));
        } else {
          out.push(fromCodes(E_AFTER_BVO[cur.tone]));
        }
        continue;
      }
      if ((!prev.isCap && prev.base === 's') || ['B', 'T', 'X'].includes(prev.raw)) {
        out.push(fromCodes(next ? E_AFTER_S_MID[cur.tone] : E_AFTER_S_FINAL[cur.tone]));
        continue;
      }
      if (!prev.isCap || ['G', 'H', 'K', 'L', 'M', 'R', 'Y'].includes(prev.raw)) {
        out.push(fromCodes(E_CLEAN_AFTER_CONS[cur.tone]));
        continue;
      }
    }

    // 16. ê / ế / ề / ể / ễ / ệ joining:
    //  - After lowercase b / v: E_HAT_AFTER_BV (313/314/478/317/985/986)
    //  - After lowercase s or uppercase B, T, X (sên, Bế, Bến, Tết, Tên, Xếp): E_HAT_AFTER_S_MID / FINAL
    //  - After y / Y or mid-height exit g, c, p, G: E_HAT_AFTER_Y (472..477, raised inner diagonal)
    //  - After low-tail consonants & medials (x, đ, d, m, n, t, k, l, h, r, u, i, kh..th, tr, H, K, L, M, R, Gh):
    //    E_HAT_CLEAN_AFTER_CONS (322, 286, 987, 988, 287, 304) — pixel-identical body to E_CLEAN_AFTER_CONS (900)
    //    so xêm, xế, xên, xếch, đếm, mềm, mến, tên match xem & đem 100%!
    if (!cur.isCap && cur.base === 'ê' && prev) {
      if (!prev.isCap && (prev.base === 'b' || prev.base === 'v')) {
        out.push(fromCodes(!next ? E_HAT_AFTER_BV_FINAL[cur.tone] : E_HAT_AFTER_BV[cur.tone]));
        continue;
      }
      if ((!prev.isCap && prev.base === 's') || ['B', 'T', 'X'].includes(prev.raw)) {
        out.push(fromCodes(next ? E_HAT_AFTER_S_MID[cur.tone] : E_HAT_AFTER_S_FINAL[cur.tone]));
        continue;
      }
      if (
        (!prev.isCap && ['y', 'g', 'c', 'p'].includes(prev.base)) ||
        prev.raw === 'Y' ||
        prev.raw === 'G'
      ) {
        out.push(fromCodes(E_HAT_AFTER_Y[cur.tone]));
        continue;
      }
      if (
        (!prev.isCap && !O_GROUP.has(prev.base)) ||
        ['H', 'K', 'L', 'M', 'R'].includes(prev.raw)
      ) {
        out.push(fromCodes(E_HAT_CLEAN_AFTER_CONS[cur.tone]));
        continue;
      }
    }

    // 17. r joining: after uppercase T -> 479; before e/ê -> 962; word-initial -> 479
    if (!cur.isCap && cur.base === 'r') {
      if (prev && prev.isCap && prev.base === 't') {
        out.push(fromCodes(479));
        continue;
      }
      if (next && E_GROUP.has(next.base) && !(prev && prev.base === 't')) {
        out.push(fromCodes(962));
        continue;
      }
      if (!prev) {
        out.push(fromCodes(479));
        continue;
      }
    }

    // 18. Word-initial / isolated m / n contextual forms (across ALL 7 HP001 fonts):
    //  - Before e / ê -> 917 / 918 (curved entry arch + low exit tail for e/ê)
    //  - Isolated or initial before non-e/ê (n, na, nam, m, ma, mừng...) ->
    //    n: 457+459 | m: 457+458 (Bold/1oly/2oly) or 457+458+459 (Normal)
    //    (exact curved primary-school entry arch matching 'nh' + clean natural ending hook!)
    //  - Medial / final after vowels (an, nam, xem...) -> standard 110 / 109
    if (!cur.isCap && !prev && (cur.base === 'm' || cur.base === 'n')) {
      if (next && E_GROUP.has(next.base)) {
        out.push(fromCodes(INITIAL_MN_BEFORE_E[cur.base]));
        continue;
      }
      if (cur.base === 'n') {
        out.push(fromCodes(457, 459));
      } else {
        out.push(isBoldFont ? fromCodes(457, 458) : fromCodes(457, 458, 459));
      }
      continue;
    }

    // 19. Single consonants (b, d, đ, h, k, l, t, x) before e / ê
    if (!cur.isCap && CONS_BEFORE_E[cur.base] && next && E_GROUP.has(next.base)) {
      out.push(fromCodes(CONS_BEFORE_E[cur.base]));
      continue;
    }

    // 20. Clean symmetric word-initial t before non-e/ê letters (ta, to, tu, từ, trà, trong...)
    if (!cur.isCap && cur.base === 't' && !prev) {
      out.push(fromCodes(455));
      continue;
    }

    // 21. Word-final g after n / N (vang, vững, váng, bàng, sáng, tiếng...) -> 607
    if (!cur.isCap && cur.base === 'g' && prev && prev.base === 'n' && !next) {
      out.push(fromCodes(607));
      continue;
    }

    out.push(cur.raw);
  }

  return out.join('');
}

export function joinHp001Text(text: string, fontId?: string): string {
  const isBoldFont =
    typeof fontId === 'string' &&
    fontId.startsWith('hp001-') &&
    !fontId.endsWith('-normal');
  // Normalize to Unicode NFC so decomposed NFD diacritics (e.g. 'e' + U+0302 for 'ê')
  // are treated as a single grapheme cluster and never interrupt cursive joining.
  return text
    .normalize('NFC')
    .split(/(\s+)/)
    .map((part) => (part.trim() ? transformWord(part, isBoldFont) : part))
    .join('');
}
