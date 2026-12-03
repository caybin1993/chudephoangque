import {
  ColorOption,
  FontOption,
  GiayOLySettings,
  LuyenChuDepSettings,
  StrokeId,
  TapToNetSettings,
  TapVietSettings,
  TiengAnhSettings,
} from '../types';

export const FONT_OPTIONS: FontOption[] = [
  {
    id: 'hp001-4-normal',
    label: 'HP001 4 hàng (Chuẩn tiểu học)',
    family: "'HP001 4 Hang Normal', 'Playwrite VN', cursive",
    cssName: 'HP001 4 Hang Normal',
    ttfUrl: './fonts/HP001_4_hang_normal.ttf',
    note: 'Nét đều chuẩn vở 4 ô ly tiểu học',
  },
  {
    id: 'hp001-4-bold',
    label: 'HP001 4 hàng (Nét đậm)',
    family: "'HP001 4 Hang Bold', 'Playwrite VN', cursive",
    cssName: 'HP001 4 Hang Bold',
    ttfUrl: './fonts/HP001_4_hang_bold.ttf?v=2',
    note: 'Nét đậm rõ ràng chuẩn vở 4 ô ly',
  },
  {
    id: 'hp001-5-normal',
    label: 'HP001 5 hàng (Chuẩn tiểu học)',
    family: "'HP001 5 Hang Normal', 'Playwrite VN', cursive",
    cssName: 'HP001 5 Hang Normal',
    ttfUrl: './fonts/HP001_5_hang_normal.ttf',
    note: 'Nét đều chuẩn vở 5 ô ly tiểu học',
  },
  {
    id: 'hp001-5-bold',
    label: 'HP001 5 hàng (Nét đậm)',
    family: "'HP001 5 Hang Bold', 'Playwrite VN', cursive",
    cssName: 'HP001 5 Hang Bold',
    ttfUrl: './fonts/HP001_5_hang_bold.ttf?v=2',
    note: 'Nét đậm rõ ràng chuẩn vở 5 ô ly',
  },
  {
    id: 'hp001-4-1oly',
    label: 'HP001 4 hàng (Có ô 1 ly)',
    family: "'HP001 4 Hang 1 O Ly', 'Playwrite VN', cursive",
    cssName: 'HP001 4 Hang 1 O Ly',
    ttfUrl: './fonts/HP001_4_hang_1_o_ly.ttf?v=2',
    note: 'Tích hợp sẵn khung 4 hàng 1 ô ly',
  },
  {
    id: 'hp001-4-2oly',
    label: 'HP001 4 hàng (Có ô 2 ly)',
    family: "'HP001 4 Hang 2 O Ly', 'Playwrite VN', cursive",
    cssName: 'HP001 4 Hang 2 O Ly',
    ttfUrl: './fonts/HP001_4_hang_2_o_ly.ttf?v=2',
    note: 'Tích hợp sẵn khung 4 hàng 2 ô ly',
  },
  {
    id: 'hp001-5-1oly',
    label: 'HP001 5 hàng (Có ô 1 ly)',
    family: "'HP001 5 Hang 1 O Ly', 'Playwrite VN', cursive",
    cssName: 'HP001 5 Hang 1 O Ly',
    ttfUrl: './fonts/HP001_5_hang_1_o_ly.ttf?v=2',
    note: 'Tích hợp sẵn khung 5 hàng 1 ô ly',
  },
  {
    id: 'playwrite-vn',
    label: 'Playwrite VN',
    family: "'Playwrite VN', cursive",
    note: 'Chữ viết tay Việt Nam mềm mại',
  },
  {
    id: 'mali',
    label: 'Mali',
    family: "'Mali', cursive",
    note: 'Chữ tròn nét tiểu học thân thiện',
  },
  {
    id: 'andika',
    label: 'Andika',
    family: "'Andika', sans-serif",
    note: 'Chữ in chuẩn lớp 1 (chữ a một nét)',
  },
  {
    id: 'playpen',
    label: 'Playpen Sans',
    family: "'Playpen Sans', cursive",
    note: 'Nét bút chì gần gũi học sinh',
  },
  {
    id: 'itim',
    label: 'Itim',
    family: "'Itim', cursive",
    note: 'Nét tròn đều, dễ tô theo',
  },
  {
    id: 'patrick',
    label: 'Patrick Hand',
    family: "'Patrick Hand', cursive",
    note: 'Chữ viết tay gọn, dễ đọc',
  },
  {
    id: 'be-vietnam',
    label: 'Be Vietnam Pro',
    family: "'Be Vietnam Pro', sans-serif",
    note: 'Chữ in đứng rõ nét (THCS/THPT)',
  },
];

export const INK_COLORS: ColorOption[] = [
  { id: 'slate', label: 'Xám đen', hex: '#1e293b' },
  { id: 'blue', label: 'Xanh mực', hex: '#1d4ed8' },
  { id: 'teal', label: 'Xanh lá', hex: '#047857' },
  { id: 'red', label: 'Đỏ son', hex: '#b91c1c' },
  { id: 'purple', label: 'Tím mực', hex: '#6d28d9' },
];

export const GRID_COLORS: ColorOption[] = [
  { id: 'blue', label: 'Xanh vở', hex: '#2563eb' },
  { id: 'teal', label: 'Xanh ngọc', hex: '#0d9488' },
  { id: 'gray', label: 'Xám đen', hex: '#475569' },
  { id: 'pink', label: 'Hồng phấn', hex: '#db2777' },
  { id: 'green', label: 'Xanh lá', hex: '#16a34a' },
  { id: 'brown', label: 'Nâu nhẹ', hex: '#92400e' },
];

export const TAP_VIET_PRESETS = [
  {
    id: 'ten-be',
    label: 'Tên bé',
    text: 'Nguyễn Minh Anh\nLớp 1A',
  },
  {
    id: 'chu-thuong',
    label: 'Chữ thường',
    text: 'a ă â b c d đ\ne ê g h i k l\nm n o ô ơ p q\nr s t u ư v x y',
  },
  {
    id: 'chu-hoa',
    label: 'Chữ in hoa',
    text: 'A Ă Â B C D Đ\nE Ê G H I K L\nM N O Ô Ơ P Q\nR S T U Ư V X Y',
  },
  {
    id: 'chu-so',
    label: 'Chữ số 0-9',
    text: '0 1 2 3 4\n5 6 7 8 9\n10 11 12 13 14',
  },
  {
    id: 'cau-mau',
    label: 'Câu lớp 1',
    text: 'Bé chăm học bài\nMẹ đi chợ sớm\nCô giáo giảng bài\nEm yêu trường em',
  },
  {
    id: 'ca-dao',
    label: 'Ca dao',
    text: 'Công cha như núi Thái Sơn\nNghĩa mẹ như nước trong nguồn chảy ra\nMột lòng thờ mẹ kính cha\nCho tròn chữ hiếu mới là đạo con.',
  },
];

export const LUYEN_CHU_DEP_PRESETS = [
  {
    id: 'tuc-ngu',
    label: 'Tục ngữ',
    text: 'Nét chữ nết người\nCó công mài sắt, có ngày nên kim\nHọc ăn, học nói, học gói, học mở\nĐi một ngày đàng, học một sàng khôn',
  },
  {
    id: 'tho-bac',
    label: 'Thơ thiếu nhi',
    text: 'Bàn tay cô giáo\nTết tóc cho em\nVề nhà mẹ khen\nTay cô đến khéo!',
  },
  {
    id: 'doan-van',
    label: 'Đoạn văn',
    text: 'Buổi sáng mùa thu, bầu trời trong xanh và cao vợi. Những tia nắng vàng dịu nhẹ trải dài trên sân trường rợp bóng phượng vĩ. Tiếng trống trường vang lên giòn giã báo hiệu một ngày học mới đầy niềm vui.',
  },
];

export const TIENG_ANH_PRESETS = [
  {
    id: 'lower-az',
    label: 'Chữ cái thường a–z',
    text: 'a\nb\nc\nd\ne\nf\ng\nh\ni\nj\nk\nl\nm\nn\no\np\nq\nr\ns\nt\nu\nv\nw\nx\ny\nz',
  },
  {
    id: 'upper-az',
    label: 'Chữ cái HOA A–Z',
    text: 'A\nB\nC\nD\nE\nF\nG\nH\nI\nJ\nK\nL\nM\nN\nO\nP\nQ\nR\nS\nT\nU\nV\nW\nX\nY\nZ',
  },
  {
    id: 'alphabet',
    label: 'Aa Bb Cc…',
    text: 'Aa\nBb\nCc\nDd\nEe\nFf\nGg\nHh\nIi\nJj\nKk\nLl\nMm\nNn\nOo\nPp\nQq\nRr\nSs\nTt\nUu\nVv\nWw\nXx\nYy\nZz',
  },
  {
    id: 'numbers',
    label: 'Số 1–10',
    text: 'one\ntwo\nthree\nfour\nfive\nsix\nseven\neight\nnine\nten',
  },
  {
    id: 'colors',
    label: 'Màu sắc',
    text: 'red\nblue\ngreen\nyellow\nblack\nwhite\npink\norange\nbrown\npurple',
  },
  {
    id: 'animals',
    label: 'Con vật',
    text: 'cat\ndog\nbird\nfish\nduck\npig\ncow\nrabbit\nmonkey',
  },
  {
    id: 'school',
    label: 'Đồ dùng học tập',
    text: 'book\npen\npencil\nruler\nbag\nrubber\ndesk\nchair',
  },
  {
    id: 'family',
    label: 'Gia đình',
    text: 'mother\nfather\nbrother\nsister\ngrandmother\ngrandfather',
  },
  {
    id: 'greetings',
    label: 'Câu chào hỏi',
    text: 'Hello, I am Lan.\nHow are you?\nI am fine, thank you.\nWhat is your name?\nMy name is Nam.',
  },
];

export const TAP_TO_NET_TEXT_PRESETS = [
  {
    id: 'chu-thuong',
    label: 'Chữ cái thường',
    text: 'a\nă\nâ\nb\nc\nd\nđ\ne\nê\ng\nh\ni\nk\nl\nm\nn\no\nô\nơ\np\nq\nr\ns\nt\nu\nư\nv\nx\ny',
  },
  {
    id: 'chu-hoa',
    label: 'Chữ cái HOA',
    text: 'A\nĂ\nÂ\nB\nC\nD\nĐ\nE\nÊ\nG\nH\nI\nK\nL\nM\nN\nO\nÔ\nƠ\nP\nQ\nR\nS\nT\nU\nƯ\nV\nX\nY',
  },
  {
    id: 'chu-so',
    label: 'Chữ số 0–9',
    text: '0\n1\n2\n3\n4\n5\n6\n7\n8\n9',
  },
  {
    id: 'nguyen-am',
    label: 'Nguyên âm',
    text: 'a\nă\nâ\ne\nê\ni\no\nô\nơ\nu\nư\ny',
  },
  {
    id: 'abc',
    label: 'Chữ a b c',
    text: 'a\nb\nc',
  },
];

export interface StrokeDefinition {
  id: StrokeId;
  label: string;
  group: 'Nét cơ bản' | 'Hình và nét tập vẽ';
  /** SVG path in normalized 0..100 x 0..100 box (or wider 0..140 for wave/zigzag) */
  path: string;
  wide?: boolean;
  start: [number, number];
  arrowDir: [number, number];
}

export const STROKE_DEFINITIONS: StrokeDefinition[] = [
  // Nhóm 1: 10 Nét cơ bản
  {
    id: 'thang-dung',
    label: 'Nét thẳng đứng',
    group: 'Nét cơ bản',
    path: 'M 50 10 L 50 90',
    start: [50, 10],
    arrowDir: [50, 38],
  },
  {
    id: 'ngang',
    label: 'Nét ngang',
    group: 'Nét cơ bản',
    path: 'M 14 50 L 86 50',
    start: [14, 50],
    arrowDir: [45, 50],
  },
  {
    id: 'xien-trai',
    label: 'Nét xiên trái',
    group: 'Nét cơ bản',
    path: 'M 72 12 L 28 88',
    start: [72, 12],
    arrowDir: [56, 40],
  },
  {
    id: 'xien-phai',
    label: 'Nét xiên phải',
    group: 'Nét cơ bản',
    path: 'M 28 12 L 72 88',
    start: [28, 12],
    arrowDir: [44, 40],
  },
  {
    id: 'cong-trai',
    label: 'Nét cong trái',
    group: 'Nét cơ bản',
    path: 'M 70 20 C 20 12, 20 88, 70 80',
    start: [70, 20],
    arrowDir: [38, 25],
  },
  {
    id: 'cong-phai',
    label: 'Nét cong phải',
    group: 'Nét cơ bản',
    path: 'M 30 20 C 80 12, 80 88, 30 80',
    start: [30, 20],
    arrowDir: [62, 25],
  },
  {
    id: 'cong-kin',
    label: 'Nét cong kín',
    group: 'Nét cơ bản',
    path: 'M 66 20 C 20 10, 20 90, 66 80 C 84 68, 84 32, 66 20 Z',
    start: [66, 20],
    arrowDir: [40, 20],
  },
  {
    id: 'moc-xuoi',
    label: 'Nét móc xuôi',
    group: 'Nét cơ bản',
    path: 'M 28 32 C 28 12, 66 12, 66 32 L 66 88',
    start: [28, 32],
    arrowDir: [50, 15],
  },
  {
    id: 'moc-nguoc',
    label: 'Nét móc ngược',
    group: 'Nét cơ bản',
    path: 'M 34 12 L 34 68 C 34 88, 72 88, 72 68',
    start: [34, 12],
    arrowDir: [34, 40],
  },
  {
    id: 'moc-hai-dau',
    label: 'Nét móc hai đầu',
    group: 'Nét cơ bản',
    path: 'M 22 30 C 22 12, 50 12, 50 30 L 50 70 C 50 88, 78 88, 78 70',
    start: [22, 30],
    arrowDir: [42, 14],
  },

  // Nhóm 2: 7 Hình và nét tập vẽ
  {
    id: 'gap-khuc',
    label: 'Nét gấp khúc (zigzag)',
    group: 'Hình và nét tập vẽ',
    wide: true,
    path: 'M 6 78 L 28 22 L 50 78 L 72 22 L 94 78',
    start: [6, 78],
    arrowDir: [20, 42],
  },
  {
    id: 'luon-song',
    label: 'Nét lượn sóng',
    group: 'Hình và nét tập vẽ',
    wide: true,
    path: 'M 6 50 Q 20 14, 34 50 T 62 50 T 94 50',
    start: [6, 50],
    arrowDir: [20, 32],
  },
  {
    id: 'xoan-oc',
    label: 'Nét xoắn (lò xo)',
    group: 'Hình và nét tập vẽ',
    wide: true,
    path: 'M 8 78 C 8 22, 36 22, 36 52 C 36 78, 18 78, 22 54 C 28 22, 62 22, 62 52 C 62 78, 44 78, 48 54 C 54 22, 88 22, 88 52 C 88 76, 76 78, 94 68',
    start: [8, 78],
    arrowDir: [16, 38],
  },
  {
    id: 'hinh-tron',
    label: 'Hình tròn',
    group: 'Hình và nét tập vẽ',
    path: 'M 50 12 A 38 38 0 1 0 49.9 12 Z',
    start: [50, 12],
    arrowDir: [26, 20],
  },
  {
    id: 'hinh-vuong',
    label: 'Hình vuông',
    group: 'Hình và nét tập vẽ',
    path: 'M 18 18 L 82 18 L 82 82 L 18 82 Z',
    start: [18, 18],
    arrowDir: [48, 18],
  },
  {
    id: 'tam-giac',
    label: 'Hình tam giác',
    group: 'Hình và nét tập vẽ',
    path: 'M 50 14 L 84 82 L 16 82 Z',
    start: [50, 14],
    arrowDir: [64, 42],
  },
  {
    id: 'chu-nhat',
    label: 'Hình chữ nhật',
    group: 'Hình và nét tập vẽ',
    wide: true,
    path: 'M 8 22 L 92 22 L 92 78 L 8 78 Z',
    start: [8, 22],
    arrowDir: [45, 22],
  },
];

export const DEFAULT_TAP_VIET: TapVietSettings = {
  mode: 'cau-tu',
  text: 'Nguyễn Minh Anh\nBé chăm học bài\nEm yêu trường em',
  fontId: 'hp001-4-normal',
  gridType: 'oly-4',
  cellSizeMm: 2,
  letterHeightCells: 2,
  traceStyle: 'to-mo',
  traceOpacity: 35,
  inkColor: '#1e293b',
  gridColor: '#2563eb',
  gridOpacity: 42,
  boldFirstSample: true,
  progressiveFade: true,
  repeatAcrossLine: true,
  linesPerSample: 2,
  blankLinesAfter: 1,
  showGuideLines: true,
  showRedMargin: false,
  showHeader: true,
  title: 'PHIẾU TẬP VIẾT CHỮ',
  footerText: 'CHỮ ĐẸP HOÀNG QUẾ • Phiếu tập viết cho giáo viên & học sinh',
  decoration: 'flowers',
  studentNamesText: '',
  useStudentNameAsContent: false,
  paperSize: 'A4',
  orientation: 'portrait',
  marginMm: 10,
  letterWidthMode: 'chuan',
  verticalBoldEvery: 4,
  snapVerticalMode: 'khong',
  hp001Join: true,
  wordSpacingCells: 1.5,
};

export const DEFAULT_GIAY_O_LY: GiayOLySettings = {
  paperStyle: 'oly-4',
  paperSize: 'A4',
  orientation: 'portrait',
  cellSizeMm: 2.5,
  lineColor: '#2563eb',
  lineOpacity: 45,
  boldInterval: 4,
  slantAngle: 20,
  showRedMargin: true,
  marginMm: 14,
  pageCount: 1,
  showHeader: true,
  title: 'GIẤY Ô LY LUYỆN VIẾT',
  footerText: 'CHỮ ĐẸP HOÀNG QUẾ',
  watermark: '',
};

export const DEFAULT_TAP_TO_NET: TapToNetSettings = {
  contentMode: 'chu-so',
  text: 'a\nă\nâ\nb\nc',
  selectedStrokes: [
    'thang-dung',
    'ngang',
    'xien-trai',
    'xien-phai',
    'cong-trai',
    'cong-phai',
    'cong-kin',
    'moc-xuoi',
    'moc-nguoc',
    'moc-hai-dau',
  ],
  paperType: 'o-ly',
  cellSizeMm: 5,
  strokeHeightCells: 2,
  traceStyle: 'net-dut',
  showArrows: 'first',
  boldFirstSample: true,
  showGuideLines: true,
  inkColor: '#1f2937',
  gridColor: '#2563eb',
  gridOpacity: 36,
  traceOpacity: 40,
  rowsPerStroke: 1,
  showHeader: true,
  title: 'PHIẾU TẬP TÔ',
  footerText: 'CHỮ ĐẸP HOÀNG QUẾ • Tập tô nét cơ bản',
  decoration: 'none',
  studentNamesText: '',
  paperSize: 'A4',
  marginMm: 10,
};

export const DEFAULT_LUYEN_CHU_DEP: LuyenChuDepSettings = {
  mode: 'chu-nghieng',
  text: 'Học sinh chăm chỉ\nViết chữ đẹp mỗi ngày',
  fontId: 'hp001-4-normal',
  gridType: 'oly-4',
  cellSizeMm: 5,
  slantAngle: 15,
  showSlantGuides: true,
  traceStyle: 'to-mo',
  traceOpacity: 30,
  inkColor: '#0f172a',
  gridColor: '#2f6fed',
  gridOpacity: 36,
  boldFirstSample: true,
  progressiveFade: false,
  linesPerSample: 2,
  showRedMargin: false,
  showHeader: true,
  title: 'PHIẾU LUYỆN CHỮ NGHIÊNG',
  footerText: 'LUYENCHUDEPHOANGQUE.COM • Luyện chữ đẹp',
  paperSize: 'A4',
  marginMm: 12,
  hp001Join: true,
  wordSpacingCells: 1.5,
};

export const DEFAULT_TIENG_ANH: TiengAnhSettings = {
  text: 'Hello! My name is Lan.\nGood morning, teacher!\ncat - dog - bird\nred - blue - green',
  fontId: 'andika',
  lineSpacingMm: 6,
  traceStyle: 'to-mo',
  traceOpacity: 36,
  inkColor: '#1e293b',
  boldFirstSample: true,
  progressiveFade: true,
  repeatAcrossLine: true,
  linesPerSample: 2,
  blankLinesAfter: 1,
  showHeader: true,
  title: 'ENGLISH HANDWRITING PRACTICE',
  footerText: 'CHỮ ĐẸP HOÀNG QUẾ • English 4-Line Handwriting',
  decoration: 'space',
  studentNamesText: '',
  paperSize: 'A4',
  marginMm: 14,
};
