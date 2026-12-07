export type ToolId =
  | 'tap-viet'
  | 'bai-tap'
  | 'giay-o-ly'
  | 'tap-to-net'
  | 'luyen-chu-dep'
  | 'tieng-anh';

export type PaperSizeId = 'A4' | 'A5' | 'B5' | 'Letter';
export type Orientation = 'portrait' | 'landscape';

export type TraceStyle = 'to-mo' | 'net-dut' | 'vien-rong' | 'net-cham';

export type GridType = 'oly-4' | 'oly-5' | 'o-lon' | 'dong-ke' | 'trang';

export type BlankPaperStyle =
  | 'oly-4'
  | 'oly-5'
  | 'grid'
  | 'lined'
  | 'dot'
  | 'english-4'
  | 'calligraphy'
  | 'hanzi-tian'
  | 'hanzi-mi'
  | 'cornell'
  | 'music'
  | 'blank';

export type DecorationTheme =
  | 'none'
  | 'unicorn'
  | 'dino'
  | 'space'
  | 'ocean'
  | 'capybara'
  | 'flowers';

export type StrokeId =
  | 'thang-dung'
  | 'ngang'
  | 'xien-trai'
  | 'xien-phai'
  | 'cong-trai'
  | 'cong-phai'
  | 'cong-kin'
  | 'moc-xuoi'
  | 'moc-nguoc'
  | 'moc-hai-dau'
  | 'gap-khuc'
  | 'luon-song'
  | 'xoan-oc'
  | 'hinh-tron'
  | 'hinh-vuong'
  | 'tam-giac'
  | 'chu-nhat';

export interface FontOption {
  id: string;
  label: string;
  family: string;
  note: string;
  cssName?: string;
  ttfUrl?: string;
  baselineOffsetRatio?: number;
}

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface TapVietSettings {
  mode: 'cau-tu' | 'tho' | 'doan-van';
  text: string;
  fontId: string;
  gridType: GridType;
  cellSizeMm: number; // 2, 2.5, 3, 4
  letterHeightCells: number; // 1, 2, 3, 4
  traceStyle: TraceStyle;
  traceOpacity: number; // 15 - 90
  inkColor: string;
  gridColor: string;
  gridOpacity: number; // 15 - 100
  boldFirstSample: boolean;
  progressiveFade: boolean;
  repeatAcrossLine: boolean;
  linesPerSample: number;
  blankLinesAfter: number;
  showGuideLines: boolean;
  showRedMargin: boolean;
  showHeader: boolean;
  title: string;
  footerText: string;
  decoration: DecorationTheme;
  studentNamesText: string;
  useStudentNameAsContent: boolean;
  paperSize: PaperSizeId;
  orientation: Orientation;
  marginMm: number;
  /** Uses exact tapviet123.com A4 grid: 200 x 282.24 mm (20 x 28 major blocks, 2.50 x 2.52 mm sub-cells) */
  fullNotebookGrid?: boolean;
  /** Chữ tròn li (bé lớp 1 hạ cỡ) options */
  letterWidthMode: 'chuan' | 'tron-li';
  verticalBoldEvery: 0 | 4 | 5;
  snapVerticalMode: 'khong' | 'dau-mau' | 'net-khuyet';
  /** Nối nét chữ theo chuẩn HP001 (ơ-i, o-n, y-ê...) */
  hp001Join: boolean;
  /** Khoảng cách giữa các chữ / tiếng tính theo ô ly (mặc định 1.5 ô ly) */
  wordSpacingCells: number;
}

export interface GiayOLySettings {
  paperStyle: BlankPaperStyle;
  paperSize: PaperSizeId;
  orientation: Orientation;
  cellSizeMm: number; // 2 - 10
  lineColor: string;
  lineOpacity: number; // 10 - 100
  boldInterval: number; // 0, 2, 4, 5, 10
  slantAngle: number; // 15, 20, 25 (for calligraphy)
  showRedMargin: boolean;
  marginMm: number; // 5 - 25
  pageCount: number; // 1 - 20
  showHeader: boolean;
  title: string;
  footerText: string;
  watermark: string;
}

export interface TapToNetSettings {
  contentMode: 'chu-so' | 'net-hinh';
  text: string;
  selectedStrokes: StrokeId[];
  paperType: 'o-ly' | 'dong-ke' | 'giay-trang';
  cellSizeMm: number; // 4, 5, 6, 8
  strokeHeightCells: number; // 1.5, 2, 3
  traceStyle: 'net-dut' | 'net-cham' | 'to-mo';
  showArrows: 'first' | 'all' | 'none';
  boldFirstSample: boolean;
  showGuideLines: boolean;
  inkColor: string;
  gridColor: string;
  gridOpacity: number;
  traceOpacity: number;
  rowsPerStroke: number;
  showHeader: boolean;
  title: string;
  footerText: string;
  decoration: DecorationTheme;
  studentNamesText: string;
  paperSize: PaperSizeId;
  marginMm: number;
}

export interface LuyenChuDepSettings {
  mode: 'chu-nghieng' | 'chep-doan' | 'ren-toc-do';
  text: string;
  fontId: string;
  gridType: 'oly-4' | 'oly-5';
  cellSizeMm: number; // 2, 2.5, 3, 4
  slantAngle: number; // 0, 15, 20, 25
  showSlantGuides: boolean;
  traceStyle: TraceStyle;
  traceOpacity: number;
  inkColor: string;
  gridColor: string;
  gridOpacity: number;
  boldFirstSample: boolean;
  progressiveFade: boolean;
  linesPerSample: number;
  showRedMargin: boolean;
  showHeader: boolean;
  title: string;
  footerText: string;
  paperSize: PaperSizeId;
  marginMm: number;
  hp001Join: boolean;
  /** Khoảng cách giữa các chữ / tiếng tính theo ô ly (mặc định 1.5 ô ly) */
  wordSpacingCells: number;
}

export interface TiengAnhSettings {
  text: string;
  fontId: string;
  paperStyle: 'oly-4' | 'dong-ke-4';
  cellSizeMm: number; // 2, 2.5, 3 (for oly-4)
  lineSpacingMm: number; // 5, 6, 7, 8 (for dong-ke-4)
  traceStyle: TraceStyle;
  traceOpacity: number;
  inkColor: string;
  gridColor: string;
  gridOpacity: number;
  boldFirstSample: boolean;
  progressiveFade: boolean;
  repeatAcrossLine: boolean;
  showPhonetics: boolean;
  selectedLessonId?: string;
  linesPerSample: number;
  blankLinesAfter: number;
  showHeader: boolean;
  title: string;
  footerText: string;
  decoration: DecorationTheme;
  studentNamesText: string;
  paperSize: PaperSizeId;
  marginMm: number;
}

export interface PaperDimensions {
  width: number;
  height: number;
}

export const PAPER_SIZES: Record<PaperSizeId, PaperDimensions> = {
  A4: { width: 210, height: 297 },
  A5: { width: 148, height: 210 },
  B5: { width: 176, height: 250 },
  Letter: { width: 215.9, height: 279.4 },
};
