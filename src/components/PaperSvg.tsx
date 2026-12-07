import React from 'react';
import {
  DecorationTheme,
  GiayOLySettings,
  LuyenChuDepSettings,
  Orientation,
  PAPER_SIZES,
  PaperSizeId,
  TapToNetSettings,
  TapVietSettings,
  TiengAnhSettings,
  TraceStyle,
} from '../types';
import { FONT_OPTIONS, STROKE_DEFINITIONS } from '../data/presets';
import { getSingleStrokeGlyph } from '../data/singleStrokeFont';
import { joinHp001Text } from '../utils/hp001Join';
import { PageBorderDecoration } from './Decorations';

export function getPaperDims(paperSize: PaperSizeId, orientation: Orientation) {
  const base = PAPER_SIZES[paperSize];
  return orientation === 'landscape'
    ? { width: base.height, height: base.width }
    : { width: base.width, height: base.height };
}

/**
 * Renders HP001 text with per-junction TrueType optical kerning:
 *  - Welds mid-height (y≈400, rsb≈-28) consonants [g, c, p, q, G, mid-m/n, Tr-r] seamlessly
 *    into clean low-entry e/ê (900/731/733/734/711/8722 & 472..477, lsb=+27 in Normal / -21 in Bold)
 *    with 1-stroke-width overlap (gen, Gen, gê, ce, pe, Tre) and ZERO crossing tick!
 *  - Separates ớ/ợ/ờ/ở/ỡ horn from following 'c' (nước, được, bước, trước)
 *  - Compensates for the +180-unit right-sidebearing bug on 'q' in HP001 Bold
 *    (HP001_4_hang_bold.ttf & HP001_5_hang_bold.ttf have q.rsb=+151 vs -29 in Normal).
 */
const HP001_CLEAN_E_RE = /^[\u0384\u02DB\u02DD\u02DE\u02C7\u2212\u01D8-\u01DD]/;
const HP001_MID_E_PAIR_RE = /(?=[gcpqGmn\u01DF][\u0384\u02DB\u02DD\u02DE\u02C7\u2212\u01D8-\u01DD])/;
// Uppercase O, Ô, Ơ (all 6 tones) and D, Đ curve inward at y≈420, so bridge 454 (\u01C6) + following i/u/ư
// slides left by ~98 units (-0.048em) to embed cleanly into their lower-right belly with zero gap.
const HP001_BRIDGE_PULL_RE = /(?<=[OÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢDĐ])(?=\u01C6)/;

function renderHp001Content(text: string, fontSize: number, fontId: string): React.ReactNode {
  if (!fontId.startsWith('hp001-')) return text;
  const isBoldHp001 = fontId === 'hp001-4-bold' || fontId === 'hp001-5-bold';
  const hasOc = /[ớờởỡợ]c/i.test(text);
  const hasMidE = HP001_MID_E_PAIR_RE.test(text);
  const hasBridgePull = HP001_BRIDGE_PULL_RE.test(text);
  if (!hasOc && !hasMidE && !hasBridgePull) return text;

  const pattern =
    /(?<=[ớờởỡợỚỜỞỠỢ])(?=[cC])|(?<=[gcpqGmn\u01DF])(?=[\u0384\u02DB\u02DD\u02DE\u02C7\u2212\u01D8-\u01DD])|(?<=[OÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢDĐ])(?=\u01C6)/;
  const parts = text.split(pattern);
  return parts.map((part, idx) => {
    if (idx === 0) return <React.Fragment key={idx}>{part}</React.Fragment>;
    let dx = fontSize * 0.06;
    if (part.startsWith('\u01C6')) {
      dx = -fontSize * 0.048;
    } else if (HP001_CLEAN_E_RE.test(part)) {
      dx = isBoldHp001 ? -fontSize * 0.02 : -fontSize * 0.032;
    }
    return (
      <tspan key={idx} dx={dx}>
        {part}
      </tspan>
    );
  });
}

function getFontFamily(fontId: string): string {
  return FONT_OPTIONS.find((f) => f.id === fontId)?.family || "'HP001 4 Hang Normal', 'Playwrite VN', cursive";
}

/**
 * Exact x-height-to-em ratio measured from TrueType metrics:
 * - HP001 (4 hàng & 5 hàng): upem = 2048, sxHeight = 824 -> 0.40234
 *   (so lowercase = N ô ly, uppercase/ascender = 2.5*N ô ly, descender = 1.5*N ô ly)
 * - Other Vietnamese fonts: ~0.52
 */
function getFontSizeForCells(fontId: string, cellMm: number, letterHeightCells: number): number {
  const isHp001 = fontId.startsWith('hp001-');
  const xRatio = isHp001 ? 0.40234 : 0.52;
  return (cellMm * letterHeightCells) / xRatio;
}

function getCharWidthFactor(fontId: string): number {
  if (fontId.startsWith('hp001-')) return 0.42;
  if (fontId === 'playwrite-vn') return 0.72;
  if (fontId === 'mali' || fontId === 'playpen') return 0.6;
  return 0.54;
}

let measureCanvasCtx: CanvasRenderingContext2D | null = null;

/**
 * Measures the true rendered millimeter width of a string in the active font
 * using an offscreen Canvas 2D context, with optional SVG wordSpacing delta.
 */
function measureTextMm(
  text: string,
  fontFamily: string,
  fontSizeMm: number,
  fontId: string,
  wordSpacingDeltaMm = 0
): number {
  const spaceCount = wordSpacingDeltaMm !== 0 ? (text.match(/ /g) || []).length : 0;
  const extraSpace = spaceCount * wordSpacingDeltaMm;
  if (typeof document !== 'undefined') {
    if (!measureCanvasCtx) {
      const c = document.createElement('canvas');
      measureCanvasCtx = c.getContext('2d');
    }
    if (measureCanvasCtx) {
      const refPx = 100;
      measureCanvasCtx.font = `400 ${refPx}px ${fontFamily}`;
      const wPx = measureCanvasCtx.measureText(text).width;
      if (wPx > 0) {
        return Math.max(0.1, (wPx / refPx) * fontSizeMm * 1.03 + extraSpace);
      }
    }
  }
  return Math.max(0.1, text.length * fontSizeMm * getCharWidthFactor(fontId) + extraSpace);
}

/**
 * Computes the exact SVG `wordSpacing` delta (in mm) so that spaces between words
 * equal `wordSpacingCells * cellMm` (default: 1.5 ô ly).
 */
function computeWordSpacingDeltaMm(
  wordSpacingCells: number | undefined,
  cellMm: number,
  fontFamily: string,
  fontSizeMm: number,
  fontId: string
): number {
  const cells = typeof wordSpacingCells === 'number' && wordSpacingCells > 0 ? wordSpacingCells : 1.5;
  const naturalSpace = measureTextMm(' ', fontFamily, fontSizeMm, fontId) / 1.03;
  const targetGap = cells * cellMm;
  return Number((targetGap - naturalSpace).toFixed(3));
}

/**
 * Automatically wraps long lines using exact measured text width so lines only
 * wrap when they truly reach the right border of the ô ly grid.
 */
function wrapLinesToWidth(
  rawLines: string[],
  usableWidthMm: number,
  fontFamily: string,
  fontSizeMm: number,
  fontId: string,
  wordSpacingDeltaMm = 0
): string[] {
  const result: string[] = [];

  for (const raw of rawLines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (measureTextMm(trimmed, fontFamily, fontSizeMm, fontId, wordSpacingDeltaMm) <= usableWidthMm) {
      result.push(trimmed);
      continue;
    }

    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (measureTextMm(candidate, fontFamily, fontSizeMm, fontId, wordSpacingDeltaMm) <= usableWidthMm) {
        current = candidate;
      } else {
        if (current) {
          result.push(current);
        }
        // If a single word is wider than the entire line, split by character
        if (measureTextMm(word, fontFamily, fontSizeMm, fontId, wordSpacingDeltaMm) > usableWidthMm) {
          let chunk = '';
          for (const ch of word) {
            if (measureTextMm(chunk + ch, fontFamily, fontSizeMm, fontId) <= usableWidthMm) {
              chunk += ch;
            } else {
              if (chunk) result.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) result.push(current);
  }

  return result;
}

interface HeaderProps {
  width: number;
  margin: number;
  title: string;
  studentName?: string;
  decoration?: DecorationTheme;
  isEnglish?: boolean;
}

const SheetHeader: React.FC<HeaderProps> = ({
  width,
  margin,
  title,
  studentName,
  isEnglish = false,
}) => {
  const contentW = width - margin * 2;
  return (
    <g>
      <text
        x={width / 2}
        y={margin + 5.5}
        textAnchor="middle"
        fontFamily="'Be Vietnam Pro', sans-serif"
        fontWeight={700}
        fontSize={5.2}
        fill="#006B54"
        letterSpacing="0.3"
      >
        {title || (isEnglish ? 'ENGLISH HANDWRITING PRACTICE' : 'PHIẾU TẬP VIẾT CHỮ')}
      </text>

      <g fontFamily="'Be Vietnam Pro', sans-serif" fontSize={3.4} fill="#334155">
        <text x={margin} y={margin + 13}>
          {isEnglish ? 'Name:' : 'Họ và tên:'}
        </text>
        {studentName ? (
          <text
            x={margin + (isEnglish ? 13 : 19)}
            y={margin + 13}
            fontWeight={700}
            fill="#0f172a"
          >
            {studentName}
          </text>
        ) : (
          <line
            x1={margin + (isEnglish ? 12.5 : 18.5)}
            y1={margin + 13.6}
            x2={margin + contentW * 0.54}
            y2={margin + 13.6}
            stroke="#94a3b8"
            strokeWidth={0.3}
            strokeDasharray="0.9 0.9"
          />
        )}

        <text x={margin + contentW * 0.58} y={margin + 13}>
          {isEnglish ? 'Class:' : 'Lớp:'}
        </text>
        <line
          x1={margin + contentW * 0.58 + (isEnglish ? 11 : 8.5)}
          y1={margin + 13.6}
          x2={margin + contentW * 0.76}
          y2={margin + 13.6}
          stroke="#94a3b8"
          strokeWidth={0.3}
          strokeDasharray="0.9 0.9"
        />

        <text x={margin + contentW * 0.79} y={margin + 13}>
          {isEnglish ? 'Date:' : 'Ngày:'}
        </text>
        <line
          x1={margin + contentW * 0.79 + 10.5}
          y1={margin + 13.6}
          x2={width - margin}
          y2={margin + 13.6}
          stroke="#94a3b8"
          strokeWidth={0.3}
          strokeDasharray="0.9 0.9"
        />
      </g>

      <line
        x1={margin}
        y1={margin + 17.5}
        x2={width - margin}
        y2={margin + 17.5}
        stroke="#006B54"
        strokeWidth={0.45}
        strokeOpacity={0.35}
      />
    </g>
  );
};

function getTraceSvgProps(
  traceStyle: TraceStyle,
  inkColor: string,
  opacity: number,
  isBoldSample: boolean
): React.SVGProps<SVGTextElement> {
  if (isBoldSample) {
    return {
      fill: inkColor,
      fillOpacity: 0.95,
      stroke: 'none',
    };
  }
  const op = Math.max(0.08, Math.min(1, opacity));
  switch (traceStyle) {
    case 'to-mo':
      return {
        fill: inkColor,
        fillOpacity: op,
        stroke: 'none',
      };
    case 'net-dut':
      return {
        fill: 'none',
        stroke: inkColor,
        strokeOpacity: Math.min(1, op + 0.25),
        strokeWidth: 0.24,
        strokeDasharray: '0.85 0.65',
        strokeLinecap: 'round',
      };
    case 'net-cham':
      return {
        fill: 'none',
        stroke: inkColor,
        strokeOpacity: Math.min(1, op + 0.3),
        strokeWidth: 0.26,
        strokeDasharray: '0.28 0.72',
        strokeLinecap: 'round',
      };
    case 'vien-rong':
      return {
        fill: 'none',
        stroke: inkColor,
        strokeOpacity: Math.min(1, op + 0.2),
        strokeWidth: 0.22,
      };
  }
}

/** Shared Vietnamese Ô Ly grid block */
function renderOLyGrid(opts: {
  x: number;
  y: number;
  width: number;
  height: number;
  cellSize: number;
  cellHeight?: number;
  boldEvery: number;
  verticalBoldEvery?: number;
  color: string;
  subColor?: string;
  opacity: number;
  showRedMargin?: boolean;
  slantAngle?: number;
  showSlantGuides?: boolean;
  clipId: string;
}) {
  const {
    x,
    y,
    width,
    height,
    cellSize,
    cellHeight = cellSize,
    boldEvery,
    verticalBoldEvery = boldEvery,
    color,
    subColor,
    opacity,
    showRedMargin,
    slantAngle = 0,
    showSlantGuides = false,
    clipId,
  } = opts;

  const cols = Math.round(width / cellSize);
  const rows = Math.round(height / cellHeight);
  const gridW = cols * cellSize;
  const gridH = rows * cellHeight;
  const baseOp = opacity / 100;

  const lines: React.ReactNode[] = [];

  for (let r = 0; r <= rows; r++) {
    const yy = y + r * cellHeight;
    const isBold = boldEvery > 0 && r % boldEvery === 0;
    lines.push(
      <line
        key={`h-${r}`}
        x1={x}
        y1={yy}
        x2={x + gridW}
        y2={yy}
        stroke={isBold || !subColor ? color : subColor}
        strokeWidth={isBold ? (subColor ? 0.22 : 0.36) : 0.16}
        strokeOpacity={
          subColor
            ? 1
            : isBold
            ? Math.min(1, baseOp * 1.45)
            : baseOp * 0.65
        }
      />
    );
  }

  for (let c = 0; c <= cols; c++) {
    const xx = x + c * cellSize;
    const isBold = verticalBoldEvery > 0 && c % verticalBoldEvery === 0;
    lines.push(
      <line
        key={`v-${c}`}
        x1={xx}
        y1={y}
        x2={xx}
        y2={y + gridH}
        stroke={isBold || !subColor ? color : subColor}
        strokeWidth={isBold ? (subColor ? 0.28 : 0.36) : 0.15}
        strokeOpacity={
          subColor
            ? 1
            : isBold
            ? Math.min(1, baseOp * 1.45)
            : baseOp * 0.65
        }
      />
    );
  }

  const slantLines: React.ReactNode[] = [];
  if (showSlantGuides && slantAngle > 0) {
    const rad = (slantAngle * Math.PI) / 180;
    const dx = Math.tan(rad) * gridH;
    const step = Math.max(cellSize * 2, cellSize * (boldEvery === 5 ? 2.4 : 2));
    for (let sx = -gridH; sx <= gridW + dx + step; sx += step) {
      slantLines.push(
        <line
          key={`sl-${sx.toFixed(2)}`}
          x1={x + sx + dx}
          y1={y}
          x2={x + sx}
          y2={y + gridH}
          stroke="#e07a7a"
          strokeWidth={0.16}
          strokeOpacity={0.42}
        />
      );
    }
  }

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={x} y={y} width={gridW} height={gridH} />
        </clipPath>
      </defs>
      <rect
        x={x}
        y={y}
        width={gridW}
        height={gridH}
        fill="none"
        stroke={color}
        strokeWidth={subColor ? 0.22 : 0.4}
        strokeOpacity={subColor ? 1 : Math.min(1, baseOp * 1.5)}
      />
      {lines}
      {slantLines.length > 0 && <g clipPath={`url(#${clipId})`}>{slantLines}</g>}
      {showRedMargin && (
        <line
          x1={x + cellSize * (boldEvery > 0 ? boldEvery : 4)}
          y1={y}
          x2={x + cellSize * (boldEvery > 0 ? boldEvery : 4)}
          y2={y + gridH}
          stroke="#ef4444"
          strokeWidth={0.42}
          strokeOpacity={0.68}
        />
      )}
    </g>
  );
}

/* ============================================================
   1. TẬP VIẾT CHỮ & TÊN BÉ (HỖ TRỢ TỰ ĐỘNG NHẢY TRANG MỚI)
============================================================ */
export interface TapVietRowPlan {
  text: string;
  isBlank: boolean;
  repeatIndex: number;
  totalRepeats: number;
  sourceLineIndex: number;
}

export interface TapVietPageData {
  pageIndex: number;
  totalPages: number;
  rows: TapVietRowPlan[];
  showHeaderOnPage: boolean;
  totalBandsOnPage: number;
}

function computeTapVietLayout(settings: TapVietSettings) {
  const { width, height } = getPaperDims(settings.paperSize, settings.orientation);
  const isFull = Boolean(settings.fullNotebookGrid);
  const marginX = isFull ? 5.0 : settings.marginMm;
  const marginY = isFull ? 7.38 : settings.marginMm;
  const headerH = settings.showHeader ? 21 : 0;

  const boldEvery = isFull
    ? 4
    : settings.gridType === 'oly-5'
    ? 5
    : settings.gridType === 'o-lon'
    ? 2
    : 4;

  const cellW = isFull
    ? 2.5
    : settings.gridType === 'o-lon'
    ? Math.max(4, settings.cellSizeMm * 1.8)
    : settings.cellSizeMm;
  const cellH = isFull ? 2.52 : cellW;

  const ascenderCells = Math.ceil(settings.letterHeightCells * 2.5);
  const descenderCells = Math.ceil(settings.letterHeightCells * 1.5);
  const is1Ly = settings.letterHeightCells === 1;
  const bandCells = isFull
    ? settings.letterHeightCells === 2
      ? 8 // 20.16 mm -> 14 writing rows per A4 page (exact tapviet123 5 ô ly / cỡ nhỡ)
      : 4 // 10.08 mm -> 28 writing rows per A4 page (exact tapviet123 4 ô ly / cỡ nhỏ)
    : settings.gridType === 'oly-4' && is1Ly
    ? 4 // Every row lands dead-on a bold 4-ô-ly horizontal line (r = 4, 8, 12...)
    : settings.gridType === 'oly-5' && is1Ly
    ? 5 // Every row lands dead-on a bold 5-ô-ly horizontal line (r = 5, 10, 15...)
    : settings.gridType === 'oly-5' && settings.letterHeightCells === 2
    ? 10 // Every row lands dead-on a bold 5-ô-ly horizontal line (r = 5, 15, 25...)
    : ascenderCells + descenderCells;

  const extraBottomCells =
    !isFull && (settings.gridType === 'oly-4' || settings.gridType === 'oly-5') && is1Ly ? 2 : 0;

  const bandHeight =
    settings.gridType === 'dong-ke' || settings.gridType === 'trang'
      ? Math.max(10, cellH * bandCells)
      : cellH * bandCells;

  const rawContentW = width - marginX * 2;
  const shouldSnapBlock =
    !isFull && (settings.gridType === 'oly-4' || settings.gridType === 'oly-5' || settings.gridType === 'o-lon');
  const blockW = boldEvery * cellW;
  const contentW = shouldSnapBlock
    ? Math.max(blockW, Math.floor((rawContentW + 0.05) / blockW) * blockW)
    : rawContentW;
  const resolvedMarginX = shouldSnapBlock ? (width - contentW) / 2 : marginX;
  const firstPageH = height - marginY * 2 - headerH - extraBottomCells * cellH;
  const nextPageH = height - marginY * 2 - extraBottomCells * cellH;
  const firstPageBands = Math.max(
    1,
    Math.floor((firstPageH + 0.05) / bandHeight) - (isFull ? 1 : 0)
  );
  const nextPageBands = Math.max(
    1,
    Math.floor((nextPageH + 0.05) / bandHeight) - (isFull ? 1 : 0)
  );

  const baselineOffsetCells = isFull
    ? settings.letterHeightCells === 2
      ? 8
      : 4
    : settings.gridType === 'oly-4' && is1Ly
    ? 4
    : settings.gridType === 'oly-5'
    ? 5
    : ascenderCells;

  return {
    width,
    height,
    isFull,
    marginX: resolvedMarginX,
    marginY,
    headerH,
    contentW,
    boldEvery,
    cellW,
    cellH,
    bandCells,
    bandHeight,
    extraBottomCells,
    firstPageBands,
    nextPageBands,
    baselineOffsetCells,
  };
}

export function paginateTapViet(
  settings: TapVietSettings,
  studentName?: string
): TapVietPageData[] {
  const L = computeTapVietLayout(settings);

  const fontFamily = getFontFamily(settings.fontId);
  const fontSize = getFontSizeForCells(settings.fontId, L.cellH, settings.letterHeightCells);
  const startOffsetX = settings.showRedMargin
    ? L.cellW * L.boldEvery + L.cellW
    : L.isFull
    ? L.cellW
    : 2;
  const scaleX = settings.letterWidthMode === 'tron-li' ? 1.22 : 1;
  const usableW = (L.contentW - startOffsetX - 2) / scaleX;

  const rawSource =
    settings.useStudentNameAsContent && studentName ? studentName : settings.text;
  const rawLines = rawSource.split('\n');
  const wrappedWithSource: { text: string; sourceLineIndex: number }[] = [];
  rawLines.forEach((rawLine, lineIdx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;
    const pieces = wrapLinesToWidth([trimmed], usableW, fontFamily, fontSize, settings.fontId);
    pieces.forEach((p) => wrappedWithSource.push({ text: p, sourceLineIndex: lineIdx }));
  });

  const allRows: TapVietRowPlan[] = [];
  for (const item of wrappedWithSource) {
    for (let r = 0; r < settings.linesPerSample; r++) {
      allRows.push({
        text: item.text,
        isBlank: false,
        repeatIndex: r,
        totalRepeats: settings.linesPerSample,
        sourceLineIndex: item.sourceLineIndex,
      });
    }
    for (let b = 0; b < settings.blankLinesAfter; b++) {
      allRows.push({
        text: '',
        isBlank: true,
        repeatIndex: 0,
        totalRepeats: 1,
        sourceLineIndex: -1,
      });
    }
  }

  // If content fits on page 1 in `cau-tu` mode and has fewer rows than page 1,
  // cycle the prompts to fill page 1 nicely (without spilling onto page 2).
  if (
    wrappedWithSource.length > 0 &&
    settings.mode === 'cau-tu' &&
    allRows.length > 0 &&
    allRows.length < L.firstPageBands
  ) {
    let idx = 0;
    while (allRows.length < L.firstPageBands) {
      const item = wrappedWithSource[idx % wrappedWithSource.length];
      for (let r = 0; r < settings.linesPerSample && allRows.length < L.firstPageBands; r++) {
        allRows.push({
          text: item.text,
          isBlank: false,
          repeatIndex: r,
          totalRepeats: settings.linesPerSample,
          sourceLineIndex: item.sourceLineIndex,
        });
      }
      for (let b = 0; b < settings.blankLinesAfter && allRows.length < L.firstPageBands; b++) {
        allRows.push({
          text: '',
          isBlank: true,
          repeatIndex: 0,
          totalRepeats: 1,
          sourceLineIndex: -1,
        });
      }
      idx++;
    }
  }

  if (allRows.length === 0) {
    return [
      {
        pageIndex: 0,
        totalPages: 1,
        rows: [],
        showHeaderOnPage: settings.showHeader,
        totalBandsOnPage: L.firstPageBands,
      },
    ];
  }

  const chunks: { rows: TapVietRowPlan[]; showHeaderOnPage: boolean; totalBandsOnPage: number }[] = [];
  let cursor = 0;
  while (cursor < allRows.length) {
    const isFirst = chunks.length === 0;
    const cap = isFirst ? L.firstPageBands : L.nextPageBands;
    chunks.push({
      rows: allRows.slice(cursor, cursor + cap),
      showHeaderOnPage: isFirst && settings.showHeader,
      totalBandsOnPage: cap,
    });
    cursor += cap;
  }

  return chunks.map((ch, idx) => ({
    pageIndex: idx,
    totalPages: chunks.length,
    rows: ch.rows,
    showHeaderOnPage: ch.showHeaderOnPage,
    totalBandsOnPage: ch.totalBandsOnPage,
  }));
}

export const TapVietSvg: React.FC<{
  settings: TapVietSettings;
  studentName?: string;
  pageData?: TapVietPageData;
  onUpdateText?: (nextText: string) => void;
  svgId?: string;
}> = ({ settings, studentName, pageData, onUpdateText, svgId = 'tap-viet-svg' }) => {
  const [editingRow, setEditingRow] = React.useState<{
    rIdx: number;
    sourceLineIndex: number;
    draft: string;
  } | null>(null);
  const [hoveredRow, setHoveredRow] = React.useState<number | null>(null);

  const L = computeTapVietLayout(settings);
  const resolvedPage = pageData || paginateTapViet(settings, studentName)[0];
  const showHeaderHere = resolvedPage.showHeaderOnPage;
  const headerH = showHeaderHere ? 21 : 0;
  const contentX = L.marginX;
  const contentY = L.marginY + headerH;
  const contentW = L.contentW;

  const totalBands = resolvedPage.totalBandsOnPage;
  const fontFamily = getFontFamily(settings.fontId);
  const fontSize = getFontSizeForCells(settings.fontId, L.cellH, settings.letterHeightCells);

  const startOffsetX = settings.showRedMargin
    ? L.cellW * L.boldEvery + L.cellW
    : L.isFull
    ? L.cellW
    : 2;
  const usableW = contentW - startOffsetX - 2;
  const rowPlans = resolvedPage.rows;

  const commitInlineEdit = (
    target: { rIdx: number; sourceLineIndex: number; draft: string },
    moveNext = false
  ) => {
    if (!onUpdateText) {
      setEditingRow(null);
      return;
    }
    const rawLines = settings.text.split('\n');
    const trimmed = target.draft.trim();

    if (target.sourceLineIndex >= 0 && target.sourceLineIndex < rawLines.length) {
      if (trimmed) {
        rawLines[target.sourceLineIndex] = target.draft;
      } else {
        rawLines.splice(target.sourceLineIndex, 1);
      }
      onUpdateText(rawLines.join('\n'));
    } else if (trimmed) {
      const next = settings.text.trim() ? `${settings.text}\n${trimmed}` : trimmed;
      onUpdateText(next);
    }

    if (moveNext && target.rIdx + 1 < totalBands) {
      const nextRow = rowPlans[target.rIdx + 1];
      const nextSrcIdx = nextRow ? nextRow.sourceLineIndex : -1;
      const nextInitial =
        nextSrcIdx >= 0 && nextSrcIdx < rawLines.length ? rawLines[nextSrcIdx] : '';
      setEditingRow({ rIdx: target.rIdx + 1, sourceLineIndex: nextSrcIdx, draft: nextInitial });
    } else {
      setEditingRow(null);
    }
  };

  const openRowEditor = (rIdx: number) => {
    if (!onUpdateText) return;
    const row = rowPlans[rIdx];
    const srcIdx = row ? row.sourceLineIndex : -1;
    const rawLines = settings.text.split('\n');
    const initialDraft =
      srcIdx >= 0 && srcIdx < rawLines.length ? rawLines[srcIdx] : '';
    setEditingRow({ rIdx, sourceLineIndex: srcIdx, draft: initialDraft });
  };

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${L.width} ${L.height}`}
      width="100%"
      height="100%"
      style={{ background: '#ffffff', display: 'block' }}
    >
      <rect x={0} y={0} width={L.width} height={L.height} fill="#ffffff" />

      <PageBorderDecoration theme={settings.decoration} width={L.width} height={L.height} />

      {showHeaderHere && (
        <SheetHeader
          width={L.width}
          margin={L.marginX}
          title={settings.title}
          studentName={studentName}
        />
      )}

      {/* Grid / Ruled Background */}
      {(settings.gridType === 'oly-4' ||
        settings.gridType === 'oly-5' ||
        settings.gridType === 'o-lon') &&
        renderOLyGrid({
          x: contentX,
          y: contentY,
          width: contentW,
          height: L.isFull
            ? L.height - L.marginY * 2 - headerH
            : totalBands * L.bandHeight + L.extraBottomCells * L.cellH,
          cellSize: L.cellW,
          cellHeight: L.cellH,
          boldEvery: L.isFull
            ? 4
            : settings.showGuideLines && settings.letterHeightCells >= 2
            ? 0
            : L.boldEvery,
          verticalBoldEvery: settings.verticalBoldEvery,
          color: L.isFull ? '#3d8fc6' : settings.gridColor,
          subColor: L.isFull ? '#b5d8ee' : undefined,
          opacity: settings.gridOpacity,
          showRedMargin: settings.showRedMargin,
          clipId: `${svgId}-clip`,
        })}

      {settings.gridType === 'dong-ke' && (
        <g>
          {Array.from({ length: totalBands + 1 }).map((_, i) => (
            <line
              key={i}
              x1={contentX}
              y1={contentY + i * L.bandHeight}
              x2={contentX + contentW}
              y2={contentY + i * L.bandHeight}
              stroke={settings.gridColor}
              strokeWidth={0.28}
              strokeOpacity={settings.gridOpacity / 100}
            />
          ))}
          {settings.showRedMargin && (
            <line
              x1={contentX + 12}
              y1={contentY}
              x2={contentX + 12}
              y2={contentY + totalBands * L.bandHeight}
              stroke="#ef4444"
              strokeWidth={0.4}
              strokeOpacity={0.65}
            />
          )}
        </g>
      )}

      {/* Baseline (solid) & Height Guides (dashed, matching hoclieu.app/tap-viet-chu) */}
      {!L.isFull &&
        settings.showGuideLines &&
        settings.gridType !== 'trang' &&
        Array.from({ length: totalBands }).map((_, b) => {
          const baseY = contentY + b * L.bandHeight + L.baselineOffsetCells * L.cellH;
          const xH = L.cellH * settings.letterHeightCells;
          const xTopY = baseY - xH;
          const ascY = baseY - xH * 2.5;
          const descY = baseY + xH * 1.5;
          const gridBottom = contentY + totalBands * L.bandHeight;
          const dashOpacity = Math.min(0.7, (settings.gridOpacity / 100) * 1.35);
          return (
            <g key={`guide-${b}`}>
              <line
                x1={contentX}
                y1={baseY}
                x2={contentX + contentW}
                y2={baseY}
                stroke={settings.gridColor}
                strokeWidth={0.42}
                strokeOpacity={Math.min(0.9, (settings.gridOpacity / 100) * 1.75)}
              />
              {settings.gridType !== 'dong-ke' && (
                <>
                  <line
                    x1={contentX}
                    y1={xTopY}
                    x2={contentX + contentW}
                    y2={xTopY}
                    stroke={settings.gridColor}
                    strokeWidth={0.28}
                    strokeOpacity={dashOpacity}
                    strokeDasharray="1.4 1.2"
                  />
                  {ascY >= contentY && (
                    <line
                      x1={contentX}
                      y1={ascY}
                      x2={contentX + contentW}
                      y2={ascY}
                      stroke={settings.gridColor}
                      strokeWidth={0.22}
                      strokeOpacity={dashOpacity * 0.85}
                      strokeDasharray="1.4 1.2"
                    />
                  )}
                  {descY <= gridBottom && (
                    <line
                      x1={contentX}
                      y1={descY}
                      x2={contentX + contentW}
                      y2={descY}
                      stroke={settings.gridColor}
                      strokeWidth={0.22}
                      strokeOpacity={dashOpacity * 0.85}
                      strokeDasharray="1.4 1.2"
                    />
                  )}
                </>
              )}
            </g>
          );
        })}

      {/* Text Rows */}
      <defs>
        <clipPath id={`${svgId}-text-clip`}>
          <rect
            x={contentX - L.cellW * 0.5}
            y={contentY - L.cellH * 2.2}
            width={contentW + L.cellW}
            height={
              (L.isFull
                ? L.height - L.marginY * 2 - headerH
                : totalBands * L.bandHeight + L.extraBottomCells * L.cellH) + L.cellH * 2.5
            }
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${svgId}-text-clip)`}>
        {rowPlans.map((row, rIdx) => {
          if (row.isBlank || !row.text) return null;
          if (editingRow && editingRow.rIdx === rIdx) return null;

          // Detect repeated short-token practice rows (e.g. "a a a a a", "ă ă ă ă ă", "an an an an")
          // and space each token cleanly with ~5.8-cell gaps matching tapviet123.com!
          const rawTokens = row.text.trim().split(/\s+/);
          const isRepeatedTokenRow =
            rawTokens.length >= 2 &&
            rawTokens[0].length <= 4 &&
            rawTokens.every((t) => t === rawTokens[0]);

          const unitRawText = isRepeatedTokenRow ? rawTokens[0] : row.text;
          const displayText =
            settings.hp001Join && settings.fontId.startsWith('hp001-')
              ? joinHp001Text(unitRawText, settings.fontId)
              : unitRawText;
          const baselineY = contentY + rIdx * L.bandHeight + L.baselineOffsetCells * L.cellH;
          const scaleX = settings.letterWidthMode === 'tron-li' ? 1.22 : 1;
          const wordSpacingCells = settings.wordSpacingCells ?? 1.5;
          const wordSpacingDelta = computeWordSpacingDeltaMm(
            wordSpacingCells,
            L.cellW,
            fontFamily,
            fontSize,
            settings.fontId
          );
          const rawWordW = Math.max(
            fontSize * 0.55,
            measureTextMm(displayText, fontFamily, fontSize, settings.fontId, wordSpacingDelta)
          );
          const wordW = rawWordW * scaleX;
          const isSingleChar = unitRawText.trim().length === 1;
          const gapW = isSingleChar
            ? wordSpacingCells === 1.5
              ? Math.max(fontSize * 1.15, L.cellW * 5.6)
              : Math.max(L.cellW * wordSpacingCells, L.cellW * 1.5)
            : isRepeatedTokenRow
            ? wordSpacingCells === 1.5
              ? Math.max(fontSize * 0.9, L.cellW * 5)
              : Math.max(L.cellW * wordSpacingCells, L.cellW * 1.5)
            : Math.max(L.cellW * wordSpacingCells * 1.5, L.cellW * 2.5);

          const vBoldCells = settings.verticalBoldEvery > 0 ? settings.verticalBoldEvery : L.boldEvery;
          const vStep = vBoldCells * L.cellW;

          // Compute horizontal X positions for each repetition on the row
          const positions: number[] = [];
          const canRepeat = settings.repeatAcrossLine && settings.mode === 'cau-tu';

          if (isRepeatedTokenRow) {
            const maxX = contentX + contentW - L.cellW;
            const targetCount = canRepeat
              ? Math.max(rawTokens.length, Math.floor((usableW + gapW) / (wordW + gapW)))
              : rawTokens.length;
            for (let cIdx = 0; cIdx < targetCount; cIdx++) {
              const nextX = contentX + startOffsetX + cIdx * (wordW + gapW);
              if (cIdx === 0 || nextX + wordW <= maxX) {
                positions.push(nextX);
              }
            }
          } else if (settings.snapVerticalMode === 'dau-mau') {
            const firstOffset = settings.showRedMargin ? vStep : vStep;
            let curX = contentX + firstOffset;
            const maxX = contentX + contentW - L.cellW;
            positions.push(curX);
            if (canRepeat) {
              while (true) {
                const nextRel = Math.ceil((curX - contentX + wordW + L.cellW * 2) / vStep) * vStep;
                const nextX = contentX + nextRel;
                if (nextX + wordW <= maxX) {
                  positions.push(nextX);
                  curX = nextX;
                } else {
                  break;
                }
              }
            }
          } else if (settings.snapVerticalMode === 'net-khuyet') {
            const loopMatch = row.text.search(/[bhklgyBHKLGY]/);
            const prefix = loopMatch >= 0 ? row.text.slice(0, loopMatch) : '';
            const prefixW = prefix
              ? measureTextMm(prefix, fontFamily, fontSize, settings.fontId) * scaleX
              : 0;
            const stemRel = prefixW + L.cellW * 0.4;
            const baseStart = contentX + startOffsetX;
            const targetGridX =
              contentX + Math.ceil((baseStart - contentX + stemRel) / L.cellW) * L.cellW;
            const firstX = Math.max(contentX + L.cellW * 0.5, targetGridX - stemRel);
            positions.push(firstX);
            if (canRepeat) {
              let curX = firstX;
              const maxX = contentX + contentW - L.cellW;
              while (true) {
                const rawNext = curX + wordW + gapW;
                const snappedGrid =
                  contentX + Math.ceil((rawNext - contentX + stemRel) / L.cellW) * L.cellW;
                const nextX = snappedGrid - stemRel;
                if (nextX + wordW <= maxX) {
                  positions.push(nextX);
                  curX = nextX;
                } else {
                  break;
                }
              }
            }
          } else {
            const repeatCount = canRepeat
              ? Math.max(1, Math.floor((usableW + gapW) / (wordW + gapW)))
              : 1;
            for (let cIdx = 0; cIdx < repeatCount; cIdx++) {
              positions.push(contentX + startOffsetX + cIdx * (wordW + gapW));
            }
          }

          return (
            <g key={`row-${rIdx}`}>
              {positions.map((tx, cIdx) => {
                const isFirstBold = isRepeatedTokenRow
                  ? settings.boldFirstSample && row.repeatIndex === 0
                  : settings.boldFirstSample && cIdx === 0 && row.repeatIndex === 0;

                let op = settings.traceOpacity / 100;
                if (settings.progressiveFade && !isFirstBold) {
                  const progress =
                    !isRepeatedTokenRow && positions.length > 1
                      ? cIdx / Math.max(1, positions.length - 1)
                      : row.repeatIndex / Math.max(1, row.totalRepeats);
                  op = Math.max(0.1, op * (1 - progress * 0.62));
                }

                const styleProps = getTraceSvgProps(
                  settings.traceStyle,
                  settings.inkColor,
                  op,
                  isFirstBold
                );

                const widthTransform =
                  scaleX !== 1
                    ? `translate(${tx}, ${baselineY}) scale(${scaleX}, 1) translate(${-tx}, ${-baselineY})`
                    : undefined;

                return (
                  <text
                    key={`cell-${rIdx}-${cIdx}`}
                    x={tx}
                    y={baselineY}
                    fontFamily={fontFamily}
                    fontSize={fontSize}
                    wordSpacing={!isRepeatedTokenRow ? wordSpacingDelta : undefined}
                    transform={widthTransform}
                    {...styleProps}
                  >
                    {renderHp001Content(displayText, fontSize, settings.fontId)}
                  </text>
                );
              })}
            </g>
          );
        })}
      </g>

      {/* Click-to-edit interactive row overlays (hidden on print/PDF) */}
      {onUpdateText && (
        <g className="no-print">
          {Array.from({ length: totalBands }).map((_, rIdx) => {
            const bandTop = contentY + rIdx * L.bandHeight;
            const isHovered = hoveredRow === rIdx;
            const isEditing = editingRow?.rIdx === rIdx;
            if (isEditing) return null;
            return (
              <rect
                key={`hit-${rIdx}`}
                x={contentX}
                y={bandTop}
                width={contentW}
                height={L.bandHeight}
                fill={isHovered ? '#006b54' : 'transparent'}
                fillOpacity={isHovered ? 0.06 : 0}
                style={{ cursor: 'text' }}
                onMouseEnter={() => setHoveredRow(rIdx)}
                onMouseLeave={() => setHoveredRow((prev) => (prev === rIdx ? null : prev))}
                onClick={() => openRowEditor(rIdx)}
              >
                <title>Bấm để sửa chữ trực tiếp trên giấy</title>
              </rect>
            );
          })}

          {editingRow && (() => {
            const bandTop = contentY + editingRow.rIdx * L.bandHeight;
            const boxY = Math.max(contentY, bandTop);
            return (
              <foreignObject
                x={contentX + startOffsetX - 1}
                y={boxY}
                width={usableW + 2}
                height={L.bandHeight}
              >
                <input
                  type="text"
                  autoFocus
                  value={editingRow.draft}
                  onChange={(e) =>
                    setEditingRow((prev) => (prev ? { ...prev, draft: e.target.value } : null))
                  }
                  onBlur={() => commitInlineEdit(editingRow, false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      commitInlineEdit(editingRow, true);
                    } else if (e.key === 'Escape') {
                      e.preventDefault();
                      setEditingRow(null);
                    }
                  }}
                  placeholder="Gõ chữ tại đây, nhấn Enter để lưu..."
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.92)',
                    border: '0.45px solid #e0457b',
                    borderRadius: '1px',
                    outline: 'none',
                    padding: '0 1px',
                    margin: 0,
                    fontFamily,
                    fontSize: `${fontSize}px`,
                    lineHeight: `${L.bandHeight}px`,
                    color: settings.inkColor,
                    boxSizing: 'border-box',
                  }}
                />
              </foreignObject>
            );
          })()}
        </g>
      )}

      {/* Subtle footer */}
      {(settings.footerText.trim() || resolvedPage.totalPages > 1) && (
        <text
          x={L.width - L.marginX}
          y={L.height - 3.2}
          textAnchor="end"
          fontFamily="'Be Vietnam Pro', sans-serif"
          fontSize={2.4}
          fill="#94a3b8"
        >
          {resolvedPage.totalPages > 1
            ? `Trang ${resolvedPage.pageIndex + 1}/${resolvedPage.totalPages}${
                settings.footerText.trim() ? ` • ${settings.footerText}` : ''
              }`
            : settings.footerText}
        </text>
      )}
    </svg>
  );
};

/* ============================================================
   2. GIẤY Ô LY, DÒNG KẺ & GIẤY CHUYÊN DỤNG
============================================================ */
export const GiayOLySvg: React.FC<{
  settings: GiayOLySettings;
  pageNumber?: number;
  svgId?: string;
}> = ({ settings, pageNumber = 1, svgId = 'giay-oly-svg' }) => {
  const { width, height } = getPaperDims(settings.paperSize, 'portrait' === settings.orientation ? 'portrait' : 'landscape');
  const m = settings.marginMm;
  const headerH = settings.showHeader ? 21 : 0;
  const rawW = width - m * 2;
  const rawH = height - m * 2 - headerH;
  const isBlockGrid =
    settings.paperStyle === 'oly-4' ||
    settings.paperStyle === 'oly-5' ||
    settings.paperStyle === 'grid' ||
    settings.paperStyle === 'calligraphy';
  const gridBoldEvery =
    settings.paperStyle === 'oly-5'
      ? 5
      : settings.paperStyle === 'grid'
      ? Math.max(1, settings.boldInterval)
      : 4;
  const blockSize = gridBoldEvery * settings.cellSizeMm;
  const w = isBlockGrid
    ? Math.max(blockSize, Math.floor((rawW + 0.05) / blockSize) * blockSize)
    : rawW;
  const h = isBlockGrid
    ? Math.max(blockSize, Math.floor((rawH + 0.05) / blockSize) * blockSize)
    : rawH;
  const x = isBlockGrid ? (width - w) / 2 : m;
  const y = m + headerH;
  const op = settings.lineOpacity / 100;
  const c = settings.lineColor;

  const renderPaperPattern = () => {
    switch (settings.paperStyle) {
      case 'oly-4':
      case 'oly-5':
      case 'grid': {
        const boldEvery =
          settings.paperStyle === 'oly-4'
            ? 4
            : settings.paperStyle === 'oly-5'
            ? 5
            : settings.boldInterval;
        return renderOLyGrid({
          x,
          y,
          width: w,
          height: h,
          cellSize: settings.cellSizeMm,
          boldEvery,
          color: c,
          opacity: settings.lineOpacity,
          showRedMargin: settings.showRedMargin,
          clipId: `${svgId}-clip`,
        });
      }

      case 'calligraphy':
        return renderOLyGrid({
          x,
          y,
          width: w,
          height: h,
          cellSize: settings.cellSizeMm,
          boldEvery: 4,
          color: c,
          opacity: settings.lineOpacity,
          showRedMargin: settings.showRedMargin,
          slantAngle: settings.slantAngle,
          showSlantGuides: true,
          clipId: `${svgId}-clip`,
        });

      case 'lined': {
        const step = Math.max(5, settings.cellSizeMm * 2);
        const rows = Math.floor(h / step);
        return (
          <g>
            {Array.from({ length: rows + 1 }).map((_, r) => (
              <line
                key={r}
                x1={x}
                y1={y + r * step}
                x2={x + w}
                y2={y + r * step}
                stroke={c}
                strokeWidth={0.28}
                strokeOpacity={op}
              />
            ))}
            {settings.showRedMargin && (
              <line
                x1={x + 16}
                y1={y}
                x2={x + 16}
                y2={y + rows * step}
                stroke="#ef4444"
                strokeWidth={0.42}
                strokeOpacity={0.7}
              />
            )}
          </g>
        );
      }

      case 'dot': {
        const step = Math.max(3, settings.cellSizeMm);
        const cols = Math.floor(w / step);
        const rows = Math.floor(h / step);
        const dots: React.ReactNode[] = [];
        for (let r = 0; r <= rows; r++) {
          for (let col = 0; col <= cols; col++) {
            dots.push(
              <circle
                key={`${r}-${col}`}
                cx={x + col * step}
                cy={y + r * step}
                r={0.32}
                fill={c}
                fillOpacity={op}
              />
            );
          }
        }
        return <g>{dots}</g>;
      }

      case 'english-4': {
        const unit = Math.max(3, settings.cellSizeMm);
        const bandH = unit * 3;
        const gap = unit * 1.4;
        const step = bandH + gap;
        const bands = Math.floor(h / step);
        return (
          <g>
            {Array.from({ length: bands }).map((_, b) => {
              const by = y + b * step;
              return (
                <g key={b}>
                  <line x1={x} y1={by} x2={x + w} y2={by} stroke={c} strokeWidth={0.22} strokeOpacity={op} />
                  <line
                    x1={x}
                    y1={by + unit}
                    x2={x + w}
                    y2={by + unit}
                    stroke={c}
                    strokeWidth={0.22}
                    strokeOpacity={op}
                    strokeDasharray="1.5 1.2"
                  />
                  <line
                    x1={x}
                    y1={by + unit * 2}
                    x2={x + w}
                    y2={by + unit * 2}
                    stroke="#ef4444"
                    strokeWidth={0.34}
                    strokeOpacity={Math.min(1, op + 0.15)}
                  />
                  <line
                    x1={x}
                    y1={by + unit * 3}
                    x2={x + w}
                    y2={by + unit * 3}
                    stroke={c}
                    strokeWidth={0.22}
                    strokeOpacity={op}
                  />
                </g>
              );
            })}
          </g>
        );
      }

      case 'hanzi-tian':
      case 'hanzi-mi': {
        const box = Math.max(10, settings.cellSizeMm * 3);
        const gap = 2.5;
        const cols = Math.floor((w + gap) / (box + gap));
        const rows = Math.floor((h + gap) / (box + gap));
        const offsetX = (w - (cols * box + (cols - 1) * gap)) / 2;
        const cells: React.ReactNode[] = [];
        for (let r = 0; r < rows; r++) {
          for (let col = 0; col < cols; col++) {
            const cx = x + offsetX + col * (box + gap);
            const cy = y + r * (box + gap);
            cells.push(
              <g key={`${r}-${col}`}>
                <rect
                  x={cx}
                  y={cy}
                  width={box}
                  height={box}
                  fill="none"
                  stroke={c}
                  strokeWidth={0.32}
                  strokeOpacity={Math.min(1, op * 1.3)}
                />
                <line
                  x1={cx}
                  y1={cy + box / 2}
                  x2={cx + box}
                  y2={cy + box / 2}
                  stroke={c}
                  strokeWidth={0.18}
                  strokeOpacity={op * 0.75}
                  strokeDasharray="1 1"
                />
                <line
                  x1={cx + box / 2}
                  y1={cy}
                  x2={cx + box / 2}
                  y2={cy + box}
                  stroke={c}
                  strokeWidth={0.18}
                  strokeOpacity={op * 0.75}
                  strokeDasharray="1 1"
                />
                {settings.paperStyle === 'hanzi-mi' && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={cx + box}
                      y2={cy + box}
                      stroke={c}
                      strokeWidth={0.16}
                      strokeOpacity={op * 0.6}
                      strokeDasharray="1 1"
                    />
                    <line
                      x1={cx + box}
                      y1={cy}
                      x2={cx}
                      y2={cy + box}
                      stroke={c}
                      strokeWidth={0.16}
                      strokeOpacity={op * 0.6}
                      strokeDasharray="1 1"
                    />
                  </>
                )}
              </g>
            );
          }
        }
        return <g>{cells}</g>;
      }

      case 'cornell': {
        const cueW = w * 0.3;
        const summaryH = h * 0.2;
        const mainH = h - summaryH;
        const lineStep = 7;
        const mainRows = Math.floor(mainH / lineStep);
        const sumRows = Math.floor((summaryH - 8) / lineStep);
        return (
          <g>
            <rect x={x} y={y} width={w} height={h} fill="none" stroke={c} strokeWidth={0.45} strokeOpacity={op * 1.3} />
            <line x1={x + cueW} y1={y} x2={x + cueW} y2={y + mainH} stroke={c} strokeWidth={0.45} strokeOpacity={op * 1.3} />
            <line x1={x} y1={y + mainH} x2={x + w} y2={y + mainH} stroke={c} strokeWidth={0.45} strokeOpacity={op * 1.3} />
            <text x={x + 2.5} y={y + 5} fontFamily="'Be Vietnam Pro', sans-serif" fontSize={3} fontWeight={600} fill={c} fillOpacity={0.8}>
              Từ khóa / Câu hỏi
            </text>
            <text x={x + cueW + 2.5} y={y + 5} fontFamily="'Be Vietnam Pro', sans-serif" fontSize={3} fontWeight={600} fill={c} fillOpacity={0.8}>
              Nội dung ghi chép
            </text>
            <text x={x + 2.5} y={y + mainH + 5} fontFamily="'Be Vietnam Pro', sans-serif" fontSize={3} fontWeight={600} fill={c} fillOpacity={0.8}>
              Tóm tắt bài học
            </text>
            {Array.from({ length: mainRows - 1 }).map((_, r) => (
              <line
                key={`cm-${r}`}
                x1={x + cueW}
                y1={y + (r + 1) * lineStep + 2}
                x2={x + w}
                y2={y + (r + 1) * lineStep + 2}
                stroke={c}
                strokeWidth={0.2}
                strokeOpacity={op * 0.7}
              />
            ))}
            {Array.from({ length: sumRows }).map((_, r) => (
              <line
                key={`cs-${r}`}
                x1={x}
                y1={y + mainH + 8 + r * lineStep}
                x2={x + w}
                y2={y + mainH + 8 + r * lineStep}
                stroke={c}
                strokeWidth={0.2}
                strokeOpacity={op * 0.7}
              />
            ))}
          </g>
        );
      }

      case 'music': {
        const lineGap = 2.2;
        const staffH = lineGap * 4;
        const staffStep = staffH + 11;
        const staves = Math.floor(h / staffStep);
        return (
          <g>
            {Array.from({ length: staves }).map((_, s) => {
              const sy = y + s * staffStep + 4;
              return (
                <g key={s}>
                  {Array.from({ length: 5 }).map((__, l) => (
                    <line
                      key={l}
                      x1={x}
                      y1={sy + l * lineGap}
                      x2={x + w}
                      y2={sy + l * lineGap}
                      stroke={c}
                      strokeWidth={0.26}
                      strokeOpacity={op * 1.2}
                    />
                  ))}
                  <line x1={x} y1={sy} x2={x} y2={sy + staffH} stroke={c} strokeWidth={0.4} strokeOpacity={op * 1.3} />
                  <line x1={x + w} y1={sy} x2={x + w} y2={sy + staffH} stroke={c} strokeWidth={0.4} strokeOpacity={op * 1.3} />
                </g>
              );
            })}
          </g>
        );
      }

      case 'blank':
        return (
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx={1.5}
            fill="none"
            stroke={c}
            strokeWidth={0.4}
            strokeOpacity={op}
          />
        );
    }
  };

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="100%"
      style={{ background: '#ffffff', display: 'block' }}
    >
      <rect x={0} y={0} width={width} height={height} fill="#ffffff" />

      {settings.showHeader && (
        <SheetHeader width={width} margin={x} title={settings.title} />
      )}

      {renderPaperPattern()}

      {settings.watermark.trim() && (
        <text
          x={width / 2}
          y={height / 2}
          textAnchor="middle"
          fontFamily="'Be Vietnam Pro', sans-serif"
          fontWeight={700}
          fontSize={18}
          fill="#94a3b8"
          fillOpacity={0.14}
          transform={`rotate(-32 ${width / 2} ${height / 2})`}
        >
          {settings.watermark}
        </text>
      )}

      {settings.footerText.trim() && (
        <text
          x={width - m}
          y={height - 5.5}
          textAnchor="end"
          fontFamily="'Be Vietnam Pro', sans-serif"
          fontSize={2.4}
          fill="#94a3b8"
        >
          Trang {pageNumber} • {settings.footerText}
        </text>
      )}
    </svg>
  );
};

/* ============================================================
   3. TẬP TÔ NÉT CƠ BẢN, CHỮ CÁI & CHỮ SỐ (TIỀN TIỂU HỌC & LỚP 1)
============================================================ */
export interface TapToNetRowItem {
  kind: 'text' | 'stroke';
  text?: string;
  strokeId?: string;
}

export interface TapToNetPageData {
  pageIndex: number;
  totalPages: number;
  rows: TapToNetRowItem[];
  showHeaderOnPage: boolean;
  totalBandsOnPage: number;
}

function computeTapToNetBandMetrics(settings: TapToNetSettings) {
  const { width, height } = getPaperDims(settings.paperSize, 'portrait');
  const m = settings.marginMm;
  const headerH = settings.showHeader ? 21 : 0;
  const cell = settings.cellSizeMm;
  const bandCells = Math.max(4, Math.ceil(settings.strokeHeightCells * 2.5));
  const bandH = bandCells * cell;
  const firstPageH = height - m * 2 - headerH;
  const nextPageH = height - m * 2;
  const firstPageBands = Math.max(1, Math.floor(firstPageH / bandH));
  const nextPageBands = Math.max(1, Math.floor(nextPageH / bandH));
  return { width, height, m, headerH, cell, bandCells, bandH, firstPageBands, nextPageBands };
}

export function paginateTapToNet(settings: TapToNetSettings): TapToNetPageData[] {
  const M = computeTapToNetBandMetrics(settings);
  const allRows: TapToNetRowItem[] = [];

  if (settings.contentMode === 'chu-so') {
    const prompts = settings.text
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    for (const p of prompts) {
      for (let r = 0; r < settings.rowsPerStroke; r++) {
        allRows.push({ kind: 'text', text: p });
      }
    }
  } else {
    for (const sid of settings.selectedStrokes) {
      for (let r = 0; r < settings.rowsPerStroke; r++) {
        allRows.push({ kind: 'stroke', strokeId: sid });
      }
    }
  }

  if (allRows.length === 0) {
    return [
      {
        pageIndex: 0,
        totalPages: 1,
        rows: [],
        showHeaderOnPage: settings.showHeader,
        totalBandsOnPage: M.firstPageBands,
      },
    ];
  }

  const pages: TapToNetPageData[] = [];
  let cursor = 0;
  while (cursor < allRows.length) {
    const isFirst = pages.length === 0;
    const cap = isFirst ? M.firstPageBands : M.nextPageBands;
    pages.push({
      pageIndex: pages.length,
      totalPages: 1,
      rows: allRows.slice(cursor, cursor + cap),
      showHeaderOnPage: isFirst && settings.showHeader,
      totalBandsOnPage: cap,
    });
    cursor += cap;
  }

  return pages.map((p) => ({ ...p, totalPages: pages.length }));
}

export const TapToNetSvg: React.FC<{
  settings: TapToNetSettings;
  studentName?: string;
  pageData?: TapToNetPageData;
  svgId?: string;
}> = ({ settings, studentName, pageData, svgId = 'tap-to-net-svg' }) => {
  const M = computeTapToNetBandMetrics(settings);
  const resolvedPage = pageData || paginateTapToNet(settings)[0];
  const showHeaderHere = resolvedPage.showHeaderOnPage;
  const headerH = showHeaderHere ? M.headerH : 0;
  const x = M.m;
  const y = M.m + headerH;
  const w = M.width - M.m * 2;
  const totalBands = resolvedPage.totalBandsOnPage;
  const gridH = totalBands * M.bandH;

  const glyphH = settings.strokeHeightCells * M.cell;
  const fontFamily = "'Andika', 'Be Vietnam Pro', sans-serif";
  const fontSize = glyphH / 0.54;

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${M.width} ${M.height}`}
      width="100%"
      height="100%"
      style={{ background: '#ffffff', display: 'block' }}
    >
      <rect x={0} y={0} width={M.width} height={M.height} fill="#ffffff" />

      <PageBorderDecoration theme={settings.decoration} width={M.width} height={M.height} />

      {showHeaderHere && (
        <SheetHeader
          width={M.width}
          margin={M.m}
          title={settings.title}
          studentName={studentName}
        />
      )}

      {/* Paper background: Ô ly / Dòng kẻ / Giấy trắng */}
      {settings.paperType === 'o-ly' &&
        renderOLyGrid({
          x,
          y,
          width: w,
          height: gridH,
          cellSize: M.cell,
          boldEvery: M.bandCells,
          verticalBoldEvery: 0,
          color: settings.gridColor,
          opacity: settings.gridOpacity,
          clipId: `${svgId}-clip`,
        })}

      {settings.paperType === 'dong-ke' && (
        <g>
          {Array.from({ length: totalBands + 1 }).map((_, i) => (
            <line
              key={`dk-${i}`}
              x1={x}
              y1={y + i * M.bandH}
              x2={x + w}
              y2={y + i * M.bandH}
              stroke={settings.gridColor}
              strokeWidth={0.28}
              strokeOpacity={settings.gridOpacity / 100}
            />
          ))}
        </g>
      )}

      {/* Baseline & x-height guide lines */}
      {settings.showGuideLines &&
        settings.paperType !== 'giay-trang' &&
        Array.from({ length: totalBands }).map((_, b) => {
          const bandTop = y + b * M.bandH;
          const baseY = bandTop + (M.bandCells - 1) * M.cell;
          const xTopY = baseY - glyphH;
          return (
            <g key={`ttn-g-${b}`}>
              <line
                x1={x}
                y1={baseY}
                x2={x + w}
                y2={baseY}
                stroke={settings.gridColor}
                strokeWidth={0.44}
                strokeOpacity={0.68}
              />
              <line
                x1={x}
                y1={xTopY}
                x2={x + w}
                y2={xTopY}
                stroke={settings.gridColor}
                strokeWidth={0.28}
                strokeOpacity={0.46}
              />
            </g>
          );
        })}

      {/* Draw rows (either Letters/Numbers OR Basic Strokes/Shapes) */}
      {resolvedPage.rows.map((rowItem, rIdx) => {
        const bandTop = y + rIdx * M.bandH;
        const baseY = bandTop + (M.bandCells - 1) * M.cell;

        if (rowItem.kind === 'text' && rowItem.text) {
          const chars = Array.from(rowItem.text);
          const scale = glyphH / 65; // 65 units = lowercase x-height (2 ô), 100 units = uppercase (~3 ô)
          const glyphs = chars.map((ch) => ({ ch, g: getSingleStrokeGlyph(ch) }));
          const charGapUnits = 10;
          const totalUnitsW = glyphs.reduce(
            (acc, item, i) =>
              acc + (item.g ? item.g.width : 46) + (i < glyphs.length - 1 ? charGapUnits : 0),
            0
          );
          const itemW = Math.max(glyphH * 0.75, totalUnitsW * scale);
          const colGap = Math.max(M.cell * 1.1, glyphH * 0.45);
          const colStep = itemW + colGap;
          const colsPerRow = Math.max(1, Math.floor((w - 4 + colGap) / colStep));

          return (
            <g key={`t-row-${rIdx}`}>
              {Array.from({ length: colsPerRow }).map((_, cIdx) => {
                const gx = x + 3 + cIdx * colStep;
                const isSample = settings.boldFirstSample && cIdx === 0;
                const showGuide =
                  settings.showArrows === 'all' || (settings.showArrows === 'first' && cIdx === 0);

                const dash = isSample
                  ? undefined
                  : settings.traceStyle === 'net-dut'
                  ? '11 7.5'
                  : settings.traceStyle === 'net-cham'
                  ? '1.6 7.5'
                  : undefined;

                const strokeOp = isSample ? 0.94 : Math.max(0.18, settings.traceOpacity / 100);
                const strokeW = isSample ? 4.4 : 3.8;

                let cursorUnits = 0;
                return (
                  <g key={`tc-${rIdx}-${cIdx}`}>
                    {glyphs.map(({ ch, g }, chIdx) => {
                      const charX = gx + cursorUnits * scale;
                      const gw = g ? g.width : 46;
                      cursorUnits += gw + charGapUnits;

                      if (!g) {
                        return (
                          <text
                            key={`fb-${chIdx}`}
                            x={charX}
                            y={baseY}
                            fontFamily={fontFamily}
                            fontSize={fontSize}
                            fill={settings.inkColor}
                            fillOpacity={strokeOp}
                          >
                            {ch}
                          </text>
                        );
                      }

                      return (
                        <g
                          key={`sg-${chIdx}`}
                          transform={`translate(${charX}, ${baseY - 100 * scale}) scale(${scale})`}
                        >
                          {g.strokes.map((seg, sIdx) => {
                            const dx = seg.arrowDir[0] - seg.start[0];
                            const dy = seg.arrowDir[1] - seg.start[1];
                            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
                            return (
                              <g key={`seg-${sIdx}`}>
                                <path
                                  d={seg.d}
                                  fill="none"
                                  stroke={settings.inkColor}
                                  strokeWidth={strokeW}
                                  strokeOpacity={strokeOp}
                                  strokeDasharray={dash}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                {showGuide && (
                                  <g>
                                    <circle
                                      cx={seg.start[0]}
                                      cy={seg.start[1]}
                                      r={6.2}
                                      fill="#0f766e"
                                    />
                                    <text
                                      x={seg.start[0]}
                                      y={seg.start[1] + 2.7}
                                      textAnchor="middle"
                                      fontSize={8.2}
                                      fontWeight={700}
                                      fill="#ffffff"
                                      fontFamily="'Inter', sans-serif"
                                    >
                                      {sIdx + 1}
                                    </text>
                                    {(Math.abs(dx) > 1 || Math.abs(dy) > 1) && (
                                      <g
                                        transform={`translate(${seg.arrowDir[0]}, ${seg.arrowDir[1]}) rotate(${angle})`}
                                      >
                                        <path d="M -4.5 -3.8 L 4.5 0 L -4.5 3.8 Z" fill="#0f766e" />
                                      </g>
                                    )}
                                  </g>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </g>
          );
        }

        const strokeDef = STROKE_DEFINITIONS.find((s) => s.id === rowItem.strokeId);
        if (!strokeDef) return null;

        const glyphW = strokeDef.wide ? glyphH * 1.65 : glyphH;
        const glyphTop = baseY - glyphH;
        const scaleX = glyphW / 100;
        const scaleY = glyphH / 100;
        const colStep = glyphW + M.cell * 1.4;
        const colsPerRow = Math.max(1, Math.floor((w - 4) / colStep));

        return (
          <g key={`st-row-${rIdx}`}>
            <text
              x={x + 1.5}
              y={bandTop + 3.2}
              fontFamily="'Inter', sans-serif"
              fontSize={2.3}
              fontWeight={600}
              fill="#006B54"
              fillOpacity={0.78}
            >
              {strokeDef.label}
            </text>

            {Array.from({ length: colsPerRow }).map((_, cIdx) => {
              const gx = x + 3 + cIdx * colStep;
              const isSample = settings.boldFirstSample && cIdx === 0;
              const showGuide =
                settings.showArrows === 'all' || (settings.showArrows === 'first' && cIdx === 0);

              const dash = isSample
                ? undefined
                : settings.traceStyle === 'net-dut'
                ? '8 6'
                : settings.traceStyle === 'net-cham'
                ? '1.6 6.5'
                : undefined;

              const strokeOp = isSample ? 0.94 : settings.traceOpacity / 100;

              const dx = strokeDef.arrowDir[0] - strokeDef.start[0];
              const dy = strokeDef.arrowDir[1] - strokeDef.start[1];
              const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

              return (
                <g
                  key={`g-${rIdx}-${cIdx}`}
                  transform={`translate(${gx}, ${glyphTop}) scale(${scaleX}, ${scaleY})`}
                >
                  <path
                    d={strokeDef.path}
                    fill="none"
                    stroke={settings.inkColor}
                    strokeWidth={isSample ? 6.2 : 5.2}
                    strokeOpacity={strokeOp}
                    strokeDasharray={dash}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {showGuide && (
                    <g>
                      <circle cx={strokeDef.start[0]} cy={strokeDef.start[1]} r={6.2} fill="#0f766e" />
                      <text
                        x={strokeDef.start[0]}
                        y={strokeDef.start[1] + 2.6}
                        textAnchor="middle"
                        fontSize={8}
                        fontWeight={700}
                        fill="#ffffff"
                        fontFamily="'Inter', sans-serif"
                      >
                        1
                      </text>
                      <g
                        transform={`translate(${strokeDef.arrowDir[0]}, ${strokeDef.arrowDir[1]}) rotate(${angle})`}
                      >
                        <path d="M -5 -4.5 L 5 0 L -5 4.5 Z" fill="#0f766e" />
                      </g>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {(settings.footerText.trim() || resolvedPage.totalPages > 1) && (
        <text
          x={M.width - M.m}
          y={M.height - 4.5}
          textAnchor="end"
          fontFamily="'Be Vietnam Pro', sans-serif"
          fontSize={2.4}
          fill="#94a3b8"
        >
          {resolvedPage.totalPages > 1
            ? `Trang ${resolvedPage.pageIndex + 1}/${resolvedPage.totalPages}${
                settings.footerText.trim() ? ` • ${settings.footerText}` : ''
              }`
            : settings.footerText}
        </text>
      )}
    </svg>
  );
};

/* ============================================================
   4. LUYỆN CHỮ ĐẸP & CHỮ NGHIÊNG (chuẩn hoclieu.app/luyen-chu-dep-chu-nghieng)
============================================================ */
export const LuyenChuDepSvg: React.FC<{
  settings: LuyenChuDepSettings;
  svgId?: string;
}> = ({ settings, svgId = 'luyen-chu-dep-svg' }) => {
  const { width, height } = getPaperDims(settings.paperSize, 'portrait');
  const m = settings.marginMm;
  const headerH = settings.showHeader ? 21 : 0;
  const speedBoxH = settings.mode === 'ren-toc-do' ? 56 : 0;
  const y = m + headerH;
  const h = height - m * 2 - headerH - speedBoxH - (speedBoxH > 0 ? 4 : 0);

  const boldEvery = settings.gridType === 'oly-5' ? 5 : 4;
  const letterCells = settings.gridType === 'oly-5' ? 2 : 1; // 4 ô ly -> 1 ô, 5 ô ly -> 2 ô
  const cell = settings.cellSizeMm;
  const blockW = boldEvery * cell;
  const fullBlocks = Math.max(1, Math.floor((width - m * 2 + 0.05) / blockW));
  const w = fullBlocks * blockW;
  const x = (width - w) / 2;
  const pitchCells = settings.gridType === 'oly-5' ? 10 : 4;
  const baselineOffsetCells = settings.gridType === 'oly-5' ? 5 : 4; // Always lands dead-on a bold horizontal line!
  const extraBottomCells = settings.gridType === 'oly-5' ? 0 : 2; // Space for descenders below last baseline
  const bandH = cell * pitchCells;
  const totalBands = Math.max(1, Math.floor((h - extraBottomCells * cell) / bandH));
  const gridH = totalBands * bandH + extraBottomCells * cell;
  const fontFamily = getFontFamily(settings.fontId);
  const fontSize = getFontSizeForCells(settings.fontId, cell, letterCells);
  const xHeightMm = cell * letterCells;

  const lcdWordSpacingDelta = computeWordSpacingDeltaMm(
    settings.wordSpacingCells ?? 1.5,
    cell,
    fontFamily,
    fontSize,
    settings.fontId
  );
  const slantOverhangMm =
    settings.slantAngle > 0
      ? xHeightMm * 2.5 * Math.tan((settings.slantAngle * Math.PI) / 180)
      : 0;

  const baseStartX = x + (settings.showRedMargin ? cell * boldEvery + 2 : Math.max(2, cell * 0.6));
  const indentMm = Math.max(cell * 2, xHeightMm * 2);
  const rightPadMm = Math.max(2.5, cell * 0.6) + slantOverhangMm;
  const usableW = Math.max(20, w - (baseStartX - x) - rightPadMm);

  interface LcdRow {
    text: string;
    isBold: boolean;
    op: number;
    indent: number;
    isBlank?: boolean;
  }

  const rows: LcdRow[] = [];

  if (settings.mode === 'chu-nghieng') {
    const rawLines = settings.text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    rawLines.forEach((rawLine) => {
      const wrapped = wrapLinesToWidth(
        [rawLine],
        usableW,
        fontFamily,
        fontSize,
        settings.fontId,
        lcdWordSpacingDelta
      );
      wrapped.forEach((wLine) => {
        if (rows.length < totalBands) {
          rows.push({ text: wLine, isBold: true, op: 0.96, indent: 0 });
        }
        if (rows.length < totalBands) {
          rows.push({ text: wLine, isBold: false, op: 0.3, indent: 0 });
        }
      });
      // One blank practice row after each sample line
      if (rows.length < totalBands) {
        rows.push({ text: '', isBold: false, op: 0, indent: 0, isBlank: true });
      }
    });
  } else {
    // Chép đoạn & Rèn tốc độ: paragraph auto-indent + 1 solid sample row + 1 blank practice row
    const paragraphs = settings.text
      .split(/\n[ \t]*\n/)
      .map((p) => p.replace(/\s+/g, ' ').trim())
      .filter(Boolean);

    paragraphs.forEach((para) => {
      const words = para.split(' ');
      let curLine = '';
      let isFirstInPara = true;
      const pushLine = (lineStr: string, first: boolean) => {
        if (!lineStr.trim()) return;
        if (rows.length < totalBands) {
          rows.push({ text: lineStr.trim(), isBold: true, op: 0.96, indent: first ? indentMm : 0 });
        }
        if (rows.length < totalBands) {
          rows.push({ text: '', isBold: false, op: 0, indent: 0, isBlank: true });
        }
      };

      for (const word of words) {
        const candidate = curLine ? `${curLine} ${word}` : word;
        const maxW = isFirstInPara ? Math.max(20, usableW - indentMm) : usableW;
        const measured = measureTextMm(
          candidate,
          fontFamily,
          fontSize,
          settings.fontId,
          lcdWordSpacingDelta
        );
        if (curLine && measured > maxW) {
          pushLine(curLine, isFirstInPara);
          curLine = word;
          isFirstInPara = false;
        } else {
          curLine = candidate;
        }
      }
      if (curLine) {
        pushLine(curLine, isFirstInPara);
      }
    });
  }

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="100%"
      style={{ background: '#ffffff', display: 'block' }}
    >
      <rect x={0} y={0} width={width} height={height} fill="#ffffff" />

      {settings.showHeader && (
        <SheetHeader width={width} margin={x} title={settings.title} />
      )}

      {renderOLyGrid({
        x,
        y,
        width: w,
        height: gridH,
        cellSize: cell,
        boldEvery,
        color: settings.gridColor,
        opacity: settings.gridOpacity,
        showRedMargin: settings.showRedMargin,
        slantAngle: settings.slantAngle,
        showSlantGuides: settings.showSlantGuides,
        clipId: `${svgId}-clip`,
      })}

      {/* Per-row solid blue baseline & 3 dashed height guides (1x, 2x, 2.5x x-height) */}
      <g>
        {Array.from({ length: totalBands }).map((_, b) => {
          const baseY = y + b * bandH + baselineOffsetCells * cell;
          const cols = Math.floor(w / cell);
          const gridW = cols * cell;
          return (
            <g key={`lcd-guide-${b}`}>
              <line
                x1={x}
                y1={baseY}
                x2={x + gridW}
                y2={baseY}
                stroke={settings.gridColor}
                strokeWidth={0.28}
                strokeOpacity={0.72}
              />
              {[1, 2, 2.5].map((mult) => {
                const gy = baseY - xHeightMm * mult;
                if (gy < y) return null;
                return (
                  <line
                    key={`g-${b}-${mult}`}
                    x1={x}
                    y1={gy}
                    x2={x + gridW}
                    y2={gy}
                    stroke={settings.gridColor}
                    strokeWidth={0.18}
                    strokeOpacity={0.42}
                    strokeDasharray="1.2 1.2"
                  />
                );
              })}
            </g>
          );
        })}
      </g>

      {/* Slanted or upright text */}
      <g>
        {rows.map((row, idx) => {
          if (row.isBlank || !row.text) return null;
          const baselineY = y + idx * bandH + baselineOffsetCells * cell;
          const tx = baseStartX + row.indent;
          const styleProps = getTraceSvgProps(
            'to-mo',
            settings.inkColor,
            row.op,
            row.isBold
          );
          const skewTransform =
            settings.slantAngle > 0
              ? `translate(${tx}, ${baselineY}) skewX(${-settings.slantAngle}) translate(${-tx}, ${-baselineY})`
              : undefined;

          const lcdText =
            settings.hp001Join && settings.fontId.startsWith('hp001-')
              ? joinHp001Text(row.text, settings.fontId)
              : row.text;

          return (
            <text
              key={`lcd-${idx}`}
              x={tx}
              y={baselineY}
              fontFamily={fontFamily}
              fontSize={fontSize}
              wordSpacing={lcdWordSpacingDelta}
              transform={skewTransform}
              {...styleProps}
            >
              {renderHp001Content(lcdText, fontSize, settings.fontId)}
            </text>
          );
        })}
      </g>

      {/* Speed tracking footer table (5-column x 6-row table matching hoclieu.app) */}
      {settings.mode === 'ren-toc-do' && (() => {
        const tableY = height - m - speedBoxH + 2;
        const rowH = 7.4;
        const colPcts = [0, 0.1, 0.3, 0.52, 0.76, 1];
        const headers = ['Lần', 'Ngày', 'Thời gian (phút)', 'Số chữ đã chép', 'Số chữ mỗi phút'];
        const tableTop = 7;
        const tableH = rowH * 6;
        return (
          <g transform={`translate(${x}, ${tableY})`}>
            <rect x={0} y={-2} width={w} height={speedBoxH} fill="#ffffff" />
            <text
              x={0}
              y={4}
              fontFamily="'Be Vietnam Pro', sans-serif"
              fontSize={4}
              fontWeight={700}
              fill="#0f172a"
            >
              Bảng theo dõi tốc độ viết
            </text>
            {/* Header row background */}
            <rect x={0} y={tableTop} width={w} height={rowH} fill="#f1f5f9" />
            {/* Outer border */}
            <rect
              x={0}
              y={tableTop}
              width={w}
              height={tableH}
              fill="none"
              stroke="#1e293b"
              strokeWidth={0.3}
            />
            {/* Horizontal lines */}
            {[1, 2, 3, 4, 5].map((r) => (
              <line
                key={`shr-${r}`}
                x1={0}
                y1={tableTop + r * rowH}
                x2={w}
                y2={tableTop + r * rowH}
                stroke="#1e293b"
                strokeWidth={0.24}
              />
            ))}
            {/* Vertical lines */}
            {colPcts.slice(1, -1).map((pct, ci) => (
              <line
                key={`svc-${ci}`}
                x1={w * pct}
                y1={tableTop}
                x2={w * pct}
                y2={tableTop + tableH}
                stroke="#1e293b"
                strokeWidth={0.24}
              />
            ))}
            {/* Column headers */}
            {headers.map((label, ci) => (
              <text
                key={`sh-${ci}`}
                x={w * ((colPcts[ci] + colPcts[ci + 1]) / 2)}
                y={tableTop + rowH * 0.65}
                textAnchor="middle"
                fontFamily="'Be Vietnam Pro', sans-serif"
                fontSize={3}
                fontWeight={700}
                fill="#0f172a"
              >
                {label}
              </text>
            ))}
            {/* Numbered rows 1..5 */}
            {[1, 2, 3, 4, 5].map((n) => (
              <text
                key={`sn-${n}`}
                x={w * 0.05}
                y={tableTop + n * rowH + rowH * 0.65}
                textAnchor="middle"
                fontFamily="'Be Vietnam Pro', sans-serif"
                fontSize={3}
                fill="#334155"
              >
                {n}
              </text>
            ))}
          </g>
        );
      })()}

      {settings.footerText.trim() && (
        <text
          x={width - m}
          y={height - 5.5}
          textAnchor="end"
          fontFamily="'Be Vietnam Pro', sans-serif"
          fontSize={2.4}
          fill="#94a3b8"
        >
          {settings.footerText}
        </text>
      )}
    </svg>
  );
};

/* ============================================================
   5. TẬP VIẾT TIẾNG ANH (4 DÒNG KẺ)
============================================================ */
export interface TiengAnhRowPlan {
  kind: 'sample' | 'trace' | 'note' | 'blank';
  text: string;
  phoneticHint?: string;
  traceStepIndex: number;
  totalTraceSteps: number;
}

export interface TiengAnhPageData {
  pageIndex: number;
  rows: TiengAnhRowPlan[];
}

function computeTiengAnhLayout(settings: TiengAnhSettings) {
  const { width, height } = getPaperDims(settings.paperSize, 'portrait');
  const isOly4 = settings.paperStyle !== 'dong-ke-4';
  const marginY = settings.marginMm;
  const headerH = settings.showHeader ? 20 : 0;

  if (isOly4) {
    const cell = settings.cellSizeMm || 2.5;
    const bandH = cell * 4;
    const blockW = cell * 4;
    const rawContentW = width - marginY * 2;
    const contentW = Math.max(blockW, Math.floor((rawContentW + 0.05) / blockW) * blockW);
    const contentX = (width - contentW) / 2;
    const extraBottomCells = 2;
    const usableFirstH = height - marginY * 2 - headerH - extraBottomCells * cell;
    const usableNextH = height - marginY * 2 - extraBottomCells * cell;
    const firstPageBands = Math.max(1, Math.floor((usableFirstH + 0.05) / bandH));
    const nextPageBands = Math.max(1, Math.floor((usableNextH + 0.05) / bandH));
    const xRatio = settings.fontId.startsWith('hp001-') ? 0.40234 : 0.52;
    const fontSize = cell / xRatio;

    return {
      width,
      height,
      isOly4: true,
      marginY,
      headerH,
      contentX,
      contentW,
      cell,
      bandH,
      step: bandH,
      extraBottomCells,
      firstPageBands,
      nextPageBands,
      baselineInBand: bandH,
      fontSize,
    };
  }

  const unit = settings.lineSpacingMm || 6;
  const bandH = unit * 3;
  const step = bandH + unit * 1.25;
  const contentX = marginY;
  const contentW = width - marginY * 2;
  const firstPageBands = Math.max(1, Math.floor((height - marginY * 2 - headerH) / step));
  const nextPageBands = Math.max(1, Math.floor((height - marginY * 2) / step));
  const fontSize = settings.fontId.startsWith('hp001-') ? unit / 0.40234 : unit * 1.85;

  return {
    width,
    height,
    isOly4: false,
    marginY,
    headerH,
    contentX,
    contentW,
    cell: unit,
    bandH,
    step,
    extraBottomCells: 0,
    firstPageBands,
    nextPageBands,
    baselineInBand: unit * 2,
    fontSize,
  };
}

const SECTION_HEADING_RE = /^(Unit \d+:|Grammar \d+:|Vocabulary$|Sentences$|Examples$)/i;

export function paginateTiengAnh(settings: TiengAnhSettings): TiengAnhPageData[] {
  const L = computeTiengAnhLayout(settings);
  const fontFamily = getFontFamily(settings.fontId);
  const usableW = Math.max(20, L.contentW - 2.4);
  const noteFontSize = L.isOly4 ? Math.min(3.3, Math.max(2.4, L.cell * 1.2)) : Math.min(3.6, L.cell * 0.62);

  const allRows: TiengAnhRowPlan[] = [];
  const rawLines = settings.text.split(/\r?\n/);

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      allRows.push({ kind: 'blank', text: '', traceStepIndex: 0, totalTraceSteps: 1 });
      continue;
    }

    if (trimmed.startsWith('>')) {
      const noteBody = trimmed.slice(1).trim();
      const wrappedNotes = wrapLinesToWidth(
        [noteBody],
        usableW,
        "'Be Vietnam Pro', sans-serif",
        noteFontSize,
        'be-vietnam'
      );
      wrappedNotes.forEach((wn) => {
        allRows.push({ kind: 'note', text: wn, traceStepIndex: 0, totalTraceSteps: 1 });
      });
      continue;
    }

    const parts = trimmed.split('|');
    const rawSample = (parts[0] || '').trim();
    if (!rawSample) continue;
    const rawIpa = (parts[1] || '').trim();
    const rawMeaning = (parts[2] || '').trim();
    const phoneticHint = settings.showPhonetics
      ? [rawIpa, rawMeaning].filter(Boolean).join(' – ')
      : '';
    const traceBase = rawSample.replace(/^\d+\.\s+/, '');
    const isStructural = SECTION_HEADING_RE.test(traceBase);
    const traceRepeats = isStructural
      ? Math.min(1, Math.max(0, settings.linesPerSample))
      : Math.max(0, settings.linesPerSample);

    if (settings.boldFirstSample || phoneticHint) {
      const sampleWrapped = wrapLinesToWidth([rawSample], usableW, fontFamily, L.fontSize, settings.fontId);
      const sampleWidthFirst = measureTextMm(
        sampleWrapped[0] || rawSample,
        fontFamily,
        L.fontSize,
        settings.fontId
      );
      const hintFont = L.isOly4 ? Math.min(3.0, Math.max(2.2, L.cell * 1.12)) : Math.min(3.2, L.cell * 0.55);
      const hintWidth = phoneticHint
        ? measureTextMm(phoneticHint, "'Be Vietnam Pro', sans-serif", hintFont, 'be-vietnam')
        : 0;
      const hintFitsInline =
        Boolean(phoneticHint) && sampleWrapped.length === 1 && sampleWidthFirst + 3.2 + hintWidth <= usableW;

      sampleWrapped.forEach((sw, idx) => {
        allRows.push({
          kind: 'sample',
          text: sw,
          phoneticHint: hintFitsInline && idx === 0 ? phoneticHint : undefined,
          traceStepIndex: 0,
          totalTraceSteps: 1,
        });
      });

      if (phoneticHint && !hintFitsInline) {
        const wrappedHint = wrapLinesToWidth(
          [phoneticHint],
          usableW,
          "'Be Vietnam Pro', sans-serif",
          noteFontSize,
          'be-vietnam'
        );
        wrappedHint.forEach((wh) => {
          allRows.push({ kind: 'note', text: wh, traceStepIndex: 0, totalTraceSteps: 1 });
        });
      }
    }

    const wrappedTrace = wrapLinesToWidth([traceBase], usableW, fontFamily, L.fontSize, settings.fontId);
    const actualTraceCount =
      !settings.boldFirstSample && !phoneticHint ? Math.max(1, traceRepeats) : traceRepeats;

    for (let r = 0; r < actualTraceCount; r++) {
      for (const wt of wrappedTrace) {
        allRows.push({
          kind: 'trace',
          text: wt,
          traceStepIndex: r,
          totalTraceSteps: actualTraceCount,
        });
      }
    }

    if (!isStructural && settings.blankLinesAfter > 0) {
      for (let b = 0; b < settings.blankLinesAfter; b++) {
        allRows.push({ kind: 'blank', text: '', traceStepIndex: 0, totalTraceSteps: 1 });
      }
    }
  }

  const pages: TiengAnhPageData[] = [];
  let cursor = 0;
  let pageIndex = 0;
  while (cursor < allRows.length || pageIndex === 0) {
    const cap = pageIndex === 0 ? L.firstPageBands : L.nextPageBands;
    pages.push({
      pageIndex,
      rows: allRows.slice(cursor, cursor + cap),
    });
    cursor += cap;
    pageIndex++;
    if (cursor >= allRows.length) break;
  }
  return pages;
}

export const TiengAnhSvg: React.FC<{
  settings: TiengAnhSettings;
  studentName?: string;
  pageData?: TiengAnhPageData;
  svgId?: string;
}> = ({ settings, studentName, pageData, svgId = 'tieng-anh-svg' }) => {
  const L = computeTiengAnhLayout(settings);
  const { width, height, marginY, contentX, contentW, bandH, step, fontSize } = L;
  const pageIndex = pageData ? pageData.pageIndex : 0;
  const showHeaderOnPage = settings.showHeader && pageIndex === 0;
  const contentY = marginY + (showHeaderOnPage ? L.headerH : 0);
  const totalBands = pageIndex === 0 ? L.firstPageBands : L.nextPageBands;
  const rows = pageData ? pageData.rows : paginateTiengAnh(settings)[0]?.rows || [];
  const fontFamily = getFontFamily(settings.fontId);
  const gridBottom = contentY + totalBands * step + L.extraBottomCells * L.cell;
  const hintFont = L.isOly4 ? Math.min(3.0, Math.max(2.2, L.cell * 1.12)) : Math.min(3.2, L.cell * 0.55);
  const noteFont = L.isOly4 ? Math.min(3.3, Math.max(2.4, L.cell * 1.2)) : Math.min(3.6, L.cell * 0.62);

  return (
    <svg
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="100%"
      style={{ background: '#ffffff', display: 'block' }}
    >
      <rect x={0} y={0} width={width} height={height} fill="#ffffff" />

      <PageBorderDecoration theme={settings.decoration} width={width} height={height} />

      {showHeaderOnPage && (
        <SheetHeader
          width={width}
          margin={marginY}
          title={settings.title}
          studentName={studentName}
          isEnglish
        />
      )}

      {L.isOly4 ? (
        <>
          {renderOLyGrid({
            x: contentX,
            y: contentY,
            width: contentW,
            height: totalBands * bandH + L.extraBottomCells * L.cell,
            cellSize: L.cell,
            boldEvery: 4,
            verticalBoldEvery: 4,
            color: settings.gridColor || '#2563eb',
            opacity: settings.gridOpacity ?? 40,
            showRedMargin: false,
            clipId: `${svgId}-oly-clip`,
          })}
          {Array.from({ length: totalBands }).map((_, b) => {
            const baseY = contentY + (b + 1) * bandH;
            const dashOp = Math.min(0.45, ((settings.gridOpacity ?? 40) / 100) * 0.8);
            return (
              <g key={`en-cue-${b}`}>
                <line
                  x1={contentX}
                  y1={baseY}
                  x2={contentX + contentW}
                  y2={baseY}
                  stroke={settings.gridColor || '#2563eb'}
                  strokeWidth={0.42}
                  strokeOpacity={Math.min(0.9, ((settings.gridOpacity ?? 40) / 100) * 1.7)}
                />
                <line
                  x1={contentX}
                  y1={baseY - L.cell}
                  x2={contentX + contentW}
                  y2={baseY - L.cell}
                  stroke={settings.gridColor || '#2563eb'}
                  strokeWidth={0.22}
                  strokeOpacity={dashOp}
                  strokeDasharray="1.3 1.1"
                />
                <line
                  x1={contentX}
                  y1={baseY - L.cell * 2}
                  x2={contentX + contentW}
                  y2={baseY - L.cell * 2}
                  stroke={settings.gridColor || '#2563eb'}
                  strokeWidth={0.18}
                  strokeOpacity={dashOp * 0.75}
                  strokeDasharray="1.3 1.1"
                />
              </g>
            );
          })}
        </>
      ) : (
        Array.from({ length: totalBands }).map((_, b) => {
          const by = contentY + b * step;
          const unit = L.cell;
          const baseY = by + L.baselineInBand;
          return (
            <g key={`en-band-${b}`}>
              <line x1={contentX} y1={by} x2={contentX + contentW} y2={by} stroke="#3b82f6" strokeWidth={0.22} strokeOpacity={0.5} />
              <line
                x1={contentX}
                y1={by + unit}
                x2={contentX + contentW}
                y2={by + unit}
                stroke="#3b82f6"
                strokeWidth={0.22}
                strokeOpacity={0.55}
                strokeDasharray="1.4 1.1"
              />
              <line
                x1={contentX}
                y1={baseY}
                x2={contentX + contentW}
                y2={baseY}
                stroke="#ef4444"
                strokeWidth={0.34}
                strokeOpacity={0.65}
              />
              <line
                x1={contentX}
                y1={by + unit * 3}
                x2={contentX + contentW}
                y2={by + unit * 3}
                stroke="#3b82f6"
                strokeWidth={0.22}
                strokeOpacity={0.5}
              />
            </g>
          );
        })
      )}

      <defs>
        <clipPath id={`${svgId}-text-clip`}>
          <rect
            x={contentX - 1}
            y={contentY - 2}
            width={contentW + 2}
            height={gridBottom - contentY + 4}
          />
        </clipPath>
      </defs>

      <g clipPath={`url(#${svgId}-text-clip)`}>
        {Array.from({ length: totalBands }).map((_, b) => {
          const row = rows[b];
          if (!row || row.kind === 'blank' || !row.text) return null;

          const by = contentY + b * step;
          const baselineY = by + L.baselineInBand - (L.isOly4 ? 0 : 0.35);
          const startX = contentX + 1.2;
          const usableW = Math.max(10, contentW - 2.4);

          if (row.kind === 'note') {
            return (
              <text
                key={`en-note-${b}`}
                x={startX}
                y={baselineY}
                fontFamily="'Be Vietnam Pro', sans-serif"
                fontSize={noteFont}
                fontWeight={row.text.startsWith('Rules') || row.text.startsWith('Concept') ? 700 : 500}
                fill="#334155"
              >
                {row.text}
              </text>
            );
          }

          if (row.kind === 'sample') {
            const sampleW = measureTextMm(row.text, fontFamily, fontSize, settings.fontId);
            return (
              <g key={`en-sample-${b}`}>
                <text
                  x={startX}
                  y={baselineY}
                  fontFamily={fontFamily}
                  fontSize={fontSize}
                  fill={settings.inkColor}
                  fillOpacity={0.95}
                  fontWeight={SECTION_HEADING_RE.test(row.text) ? 600 : 400}
                >
                  {row.text}
                </text>
                {row.phoneticHint && (
                  <text
                    x={startX + sampleW + 3.2}
                    y={baselineY}
                    fontFamily="'Be Vietnam Pro', 'Segoe UI', sans-serif"
                    fontSize={hintFont}
                    fill="#475569"
                  >
                    {row.phoneticHint}
                  </text>
                )}
              </g>
            );
          }

          const wordW = Math.max(fontSize * 1.2, measureTextMm(row.text, fontFamily, fontSize, settings.fontId));
          const gapW = Math.max(4.5, fontSize * 1.05);
          const repeatCount = settings.repeatAcrossLine
            ? Math.max(1, Math.floor((usableW + gapW) / (wordW + gapW)))
            : 1;

          let op = settings.traceOpacity / 100;
          if (settings.progressiveFade && row.totalTraceSteps > 1) {
            const rowProgress = row.traceStepIndex / Math.max(1, row.totalTraceSteps);
            op = Math.max(0.14, op * (1 - rowProgress * 0.55));
          }

          return (
            <g key={`en-trace-${b}`}>
              {Array.from({ length: repeatCount }).map((__, cIdx) => {
                const tx = startX + cIdx * (wordW + gapW);
                const cellOp =
                  settings.progressiveFade && repeatCount > 1 && row.totalTraceSteps <= 1
                    ? Math.max(0.14, op * (1 - (cIdx / Math.max(1, repeatCount - 1)) * 0.5))
                    : op;
                const styleProps = getTraceSvgProps(
                  settings.traceStyle,
                  settings.inkColor,
                  cellOp,
                  false
                );
                return (
                  <text
                    key={`en-${b}-${cIdx}`}
                    x={tx}
                    y={baselineY}
                    fontFamily={fontFamily}
                    fontSize={fontSize}
                    {...styleProps}
                  >
                    {row.text}
                  </text>
                );
              })}
            </g>
          );
        })}
      </g>

      {settings.footerText.trim() && (
        <text
          x={width - marginY}
          y={height - 5.5}
          textAnchor="end"
          fontFamily="'Be Vietnam Pro', sans-serif"
          fontSize={2.4}
          fill="#94a3b8"
        >
          {settings.footerText}
        </text>
      )}
    </svg>
  );
};
