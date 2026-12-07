import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Feather,
  Grid,
  Home,
  Languages,
  MapPin,
  MessageCircle,
  Minus,
  PenTool,
  Phone,
  Plus,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  GiayOLySettings,
  LuyenChuDepSettings,
  Orientation,
  PaperSizeId,
  TapToNetSettings,
  TapVietSettings,
  TiengAnhSettings,
  ToolId,
} from './types';
import {
  DEFAULT_GIAY_O_LY,
  DEFAULT_LUYEN_CHU_DEP,
  DEFAULT_TAP_TO_NET,
  DEFAULT_TAP_VIET,
  DEFAULT_TIENG_ANH,
} from './data/presets';
import { joinHp001Text } from './utils/hp001Join';
import {
  GiayOLySvg,
  LuyenChuDepSvg,
  TapToNetPageData,
  TapToNetSvg,
  TapVietPageData,
  TapVietSvg,
  TiengAnhPageData,
  TiengAnhSvg,
  getPaperDims,
  paginateTapToNet,
  paginateTapViet,
  paginateTiengAnh,
} from './components/PaperSvg';
import {
  GiayOLyControls,
  LuyenChuDepControls,
  TapToNetControls,
  TapVietControls,
} from './components/ControlPanels';
import { BaiTapControls } from './components/BaiTapPanel';
import { EnglishExerciseControls } from './components/EnglishExercisePanel';
import { LESSONS_157, WritingLesson } from './data/lessons157';
import { exportSvgsToPdf, triggerNativePrint } from './utils/exportPdf';
import { trackAndLoadVisits, VisitStats } from './utils/visitCounter';

type GradeFilter = 'all' | 'mam-non' | 'tieu-hoc' | 'thcs' | 'tieng-anh';
type AppView = 'home' | 'lien-he' | ToolId;

interface ToolCardMeta {
  id: Exclude<AppView, 'home'>;
  title: string;
  shortTitle: string;
  grade: string;
  categories: GradeFilter[];
  featured?: boolean;
  desc: string;
  shadowColor: string;
  stripBg: string;
  iconBg: string;
  iconColor: string;
  icon: React.ReactNode;
}

const TOOLS: ToolCardMeta[] = [
  {
    id: 'tap-viet',
    title: 'Tập viết chữ & tên bé',
    shortTitle: 'Tập viết chữ',
    grade: 'Lớp 1 – 3',
    categories: ['all', 'tieu-hoc'],
    featured: true,
    desc: 'Tạo phiếu tập viết chữ cái, tên bé, câu ngắn, ca dao bằng font tiểu học HP001 chuẩn 2 ly / 1 ly. Hỗ trợ tô mờ, nét đứt và in hàng loạt cho cả lớp.',
    shadowColor: '#f59e0b',
    stripBg: '#fffbeb',
    iconBg: '#fef3c7',
    iconColor: '#b45309',
    icon: <PenTool size={20} />,
  },
  {
    id: 'bai-tap',
    title: 'Bài tập luyện viết (157 bài)',
    shortTitle: 'Bài tập luyện viết',
    grade: 'Lớp 1 – 5',
    categories: ['all', 'tieu-hoc'],
    featured: true,
    desc: 'Trọn bộ 157 bài tập luyện viết Tiếng Việt Lớp 1 đến Lớp 5: Luyện chữ, Ngữ pháp – chính tả và Tập chép. Chọn bài là có ngay phiếu HP001 chuẩn ô ly để in.',
    shadowColor: '#0d9488',
    stripBg: '#f0fdfa',
    iconBg: '#ccfbf1',
    iconColor: '#0f766e',
    icon: <BookMarked size={20} />,
  },
  {
    id: 'giay-o-ly',
    title: 'Giấy ô ly, dòng kẻ & chuyên dụng',
    shortTitle: 'Giấy ô ly',
    grade: 'Mọi cấp học',
    categories: ['all', 'tieu-hoc', 'thcs'],
    desc: 'In nhanh 12 loại giấy trắng: vở 4 ô ly, 5 ô ly, dòng kẻ ngang, chấm bi, kẻ nghiêng, điền tự cách chữ Hán, Cornell và khuông nhạc.',
    shadowColor: '#2563eb',
    stripBg: '#eff6ff',
    iconBg: '#dbeafe',
    iconColor: '#1d4ed8',
    icon: <Grid size={20} />,
  },
  {
    id: 'tap-to-net',
    title: 'Tập tô nét cơ bản & hình khối',
    shortTitle: 'Tập tô nét',
    grade: 'Tiền tiểu học – Lớp 1',
    categories: ['all', 'mam-non', 'tieu-hoc'],
    desc: 'Luyện nét thẳng, nét ngang, nét xiên, nét móc, nét cong, nét khuyết và hình khối có điểm đặt bút đánh số 1 cùng mũi tên chỉ hướng viết.',
    shadowColor: '#16a34a',
    stripBg: '#f0fdf4',
    iconBg: '#dcfce7',
    iconColor: '#15803d',
    icon: <Sparkles size={20} />,
  },
  {
    id: 'luyen-chu-dep',
    title: 'Luyện chữ đẹp & chữ nghiêng',
    shortTitle: 'Luyện chữ đẹp',
    grade: 'Lớp 2+ & THCS',
    categories: ['all', 'tieu-hoc', 'thcs'],
    featured: true,
    desc: 'Rèn chữ nghiêng 15°–25° chuẩn HP001 5 hàng với đường kẻ nghiêng căn thẳng hàng, chép đoạn văn và chế độ rèn tốc độ viết.',
    shadowColor: '#db2777',
    stripBg: '#fdf2f8',
    iconBg: '#fce7f3',
    iconColor: '#be185d',
    icon: <Feather size={20} />,
  },
  {
    id: 'tieng-anh',
    title: 'Bài tập Tiếng Anh (Lớp 1–5)',
    shortTitle: 'Bài tập Tiếng Anh',
    grade: 'Lớp 1 – 5',
    categories: ['all', 'tieu-hoc', 'thcs', 'tieng-anh'],
    featured: true,
    desc: 'Kho 92 Unit Global Success & 69 bài Ngữ pháp Tiếng Anh lớp 1–5 kèm phiên âm IPA Anh–Anh và nghĩa tiếng Việt trên giấy 4 ô ly / 4 dòng nét đứt.',
    shadowColor: '#7c3aed',
    stripBg: '#f5f3ff',
    iconBg: '#ede9fe',
    iconColor: '#6d28d9',
    icon: <Languages size={20} />,
  },
];

const MiniToolPreview: React.FC<{ id: Exclude<AppView, 'home'> }> = ({ id }) => {
  if (id === 'bai-tap') {
    return (
      <svg viewBox="0 0 280 86" fill="none" aria-hidden="true">
        <rect width="280" height="86" fill="#ffffff" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`bh-${i}`}
            x1="0"
            y1={i * 10 + 3}
            x2="280"
            y2={i * 10 + 3}
            stroke="#0d9488"
            strokeWidth={i === 5 ? 1.1 : 0.35}
            strokeOpacity={i === 5 ? 0.7 : 0.26}
          />
        ))}
        {Array.from({ length: 28 }).map((_, i) => (
          <line
            key={`bv-${i}`}
            x1={i * 10}
            y1="3"
            x2={i * 10}
            y2="83"
            stroke="#0d9488"
            strokeWidth="0.35"
            strokeOpacity="0.24"
          />
        ))}
        <rect x="12" y="10" width="96" height="19" rx="9.5" fill="#006b54" />
        <text x="60" y="23" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="700" fill="#ffffff">
          157 bài • Lớp 1–5
        </text>
        <text x="16" y="53" fontFamily="'HP001 4 Hang Normal', cursive" fontSize="34" fill="#1e293b">
          {joinHp001Text('a ă â  Bà ăn na.')}
        </text>
      </svg>
    );
  }

  if (id === 'tap-viet') {
    return (
      <svg viewBox="0 0 280 86" fill="none" aria-hidden="true">
        <rect width="280" height="86" fill="#ffffff" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 10 + 3}
            x2="280"
            y2={i * 10 + 3}
            stroke="#2563eb"
            strokeWidth={i === 5 ? 1.2 : i === 3 ? 0.7 : 0.35}
            strokeOpacity={i === 5 ? 0.8 : 0.32}
          />
        ))}
        {Array.from({ length: 28 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 10}
            y1="3"
            x2={i * 10}
            y2="83"
            stroke="#2563eb"
            strokeWidth="0.35"
            strokeOpacity="0.28"
          />
        ))}
        <line x1="20" y1="3" x2="20" y2="83" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.65" />
        <text
          x="24"
          y="53"
          fontFamily="'HP001 4 Hang Normal', cursive"
          fontSize="44"
          fill="#1e293b"
        >
          {joinHp001Text('Con yêu mẹ')}
        </text>
      </svg>
    );
  }

  if (id === 'giay-o-ly') {
    return (
      <svg viewBox="0 0 280 86" fill="none" aria-hidden="true">
        <rect width="280" height="86" fill="#ffffff" />
        {/* Left: 4 ô ly */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`gh-${i}`}
            x1="0"
            y1={i * 10 + 3}
            x2="132"
            y2={i * 10 + 3}
            stroke="#2563eb"
            strokeWidth={i % 4 === 0 ? 1 : 0.35}
            strokeOpacity={i % 4 === 0 ? 0.65 : 0.3}
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`gv-${i}`}
            x1={i * 10}
            y1="3"
            x2={i * 10}
            y2="83"
            stroke="#2563eb"
            strokeWidth={i % 4 === 0 ? 0.9 : 0.35}
            strokeOpacity={i % 4 === 0 ? 0.55 : 0.28}
          />
        ))}
        <line x1="20" y1="3" x2="20" y2="83" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.65" />
        {/* Divider */}
        <line x1="140" y1="6" x2="140" y2="80" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
        {/* Right: Hanzi Tianzige + Dot grid */}
        {[0, 1].map((r) =>
          [0, 1, 2].map((c) => {
            const x = 152 + c * 40;
            const y = 9 + r * 36;
            return (
              <g key={`tz-${r}-${c}`}>
                <rect x={x} y={y} width="32" height="32" stroke="#0d9488" strokeWidth="0.9" strokeOpacity="0.6" />
                <line x1={x} y1={y + 16} x2={x + 32} y2={y + 16} stroke="#0d9488" strokeWidth="0.5" strokeDasharray="2 2" strokeOpacity="0.5" />
                <line x1={x + 16} y1={y} x2={x + 16} y2={y + 32} stroke="#0d9488" strokeWidth="0.5" strokeDasharray="2 2" strokeOpacity="0.5" />
              </g>
            );
          })
        )}
      </svg>
    );
  }

  if (id === 'tap-to-net') {
    return (
      <svg viewBox="0 0 280 86" fill="none" aria-hidden="true">
        <rect width="280" height="86" fill="#ffffff" />
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`th-${i}`} x1="0" y1={i * 16 + 3} x2="280" y2={i * 16 + 3} stroke="#0d9488" strokeWidth="0.4" strokeOpacity="0.3" />
        ))}
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={`tv-${i}`} x1={i * 16} y1="3" x2={i * 16} y2="83" stroke="#0d9488" strokeWidth="0.4" strokeOpacity="0.28" />
        ))}
        {[24, 82, 140, 198].map((x, idx) => (
          <g key={x} transform={`translate(${x}, 14)`}>
            <path
              d="M 10 18 C 10 4, 34 4, 34 18 L 34 56"
              stroke="#1e293b"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeOpacity={idx === 0 ? 0.9 : 0.4}
              strokeDasharray={idx === 0 ? undefined : '5 4'}
            />
            {idx === 0 && (
              <>
                <circle cx="10" cy="18" r="5" fill="#ef4444" />
                <text x="10" y="21" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff">
                  1
                </text>
              </>
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'luyen-chu-dep') {
    return (
      <svg viewBox="0 0 280 86" fill="none" aria-hidden="true">
        <rect width="280" height="86" fill="#ffffff" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`lh-${i}`}
            x1="0"
            y1={i * 10 + 3}
            x2="280"
            y2={i * 10 + 3}
            stroke="#2563eb"
            strokeWidth={i === 6 ? 1.1 : 0.35}
            strokeOpacity={i === 6 ? 0.7 : 0.28}
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`ls-${i}`}
            x1={i * 24 + 28}
            y1="3"
            x2={i * 24}
            y2="83"
            stroke="#e11d48"
            strokeWidth="0.65"
            strokeDasharray="3 3"
            strokeOpacity="0.42"
          />
        ))}
        <text
          x="16"
          y="63"
          fontFamily="'HP001 5 Hang Normal', cursive"
          fontSize="31"
          fill="#1d4ed8"
          transform="translate(16, 63) skewX(-10) translate(-16, -63)"
        >
          {joinHp001Text('Nét chữ nết người')}
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 86" fill="none" aria-hidden="true">
      <rect width="280" height="86" fill="#ffffff" />
      <line x1="10" y1="14" x2="270" y2="14" stroke="#7c3aed" strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="10" y1="26" x2="270" y2="26" stroke="#7c3aed" strokeWidth="0.45" strokeDasharray="3 2.5" strokeOpacity="0.45" />
      <line x1="10" y1="38" x2="270" y2="38" stroke="#7c3aed" strokeWidth="1" strokeOpacity="0.65" />
      <line x1="10" y1="54" x2="270" y2="54" stroke="#7c3aed" strokeWidth="0.45" strokeDasharray="3 2.5" strokeOpacity="0.45" />
      <line x1="10" y1="68" x2="270" y2="68" stroke="#7c3aed" strokeWidth="1" strokeOpacity="0.65" />
      <text x="16" y="37" fontFamily="'Andika', sans-serif" fontSize="18" fill="#1e293b">
        1. ball
      </text>
      <text x="84" y="36" fontFamily="'Be Vietnam Pro', sans-serif" fontSize="11.5" fill="#6d28d9">
        /bɔːl/ – quả bóng
      </text>
      <text
        x="16"
        y="67"
        fontFamily="'Andika', sans-serif"
        fontSize="18"
        fill="none"
        stroke="#1e293b"
        strokeOpacity="0.48"
        strokeWidth="0.8"
        strokeDasharray="2.5 2"
      >
        ball
      </text>
      <text
        x="86"
        y="67"
        fontFamily="'Andika', sans-serif"
        fontSize="18"
        fill="none"
        stroke="#1e293b"
        strokeOpacity="0.28"
        strokeWidth="0.8"
        strokeDasharray="2.5 2"
      >
        ball
      </text>
      <text
        x="156"
        y="67"
        fontFamily="'Andika', sans-serif"
        fontSize="18"
        fill="none"
        stroke="#1e293b"
        strokeOpacity="0.18"
        strokeWidth="0.8"
        strokeDasharray="2.5 2"
      >
        ball
      </text>
    </svg>
  );
};

function parseStudentNames(raw: string): string[] {
  return raw
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 60);
}

function buildLessonSettings(lesson: WritingLesson, prev?: TapVietSettings): TapVietSettings {
  const base = prev || DEFAULT_TAP_VIET;
  return {
    ...base,
    mode: lesson.defaultMode,
    text: lesson.lines.join('\n'),
    gridType: lesson.defaultGrid,
    letterHeightCells: lesson.defaultLetterHeight,
    cellSizeMm: 2.5,
    repeatAcrossLine: false,
    linesPerSample: 2,
    blankLinesAfter: 0,
    boldFirstSample: true,
    progressiveFade: true,
    showRedMargin: false,
    showHeader: prev ? prev.showHeader : false,
    decoration: prev ? prev.decoration : 'none',
    fullNotebookGrid: true,
    title: `TIẾNG VIỆT LỚP ${lesson.grade} — ${lesson.title.toUpperCase()}`,
  };
}

const VIEW_TO_SLUG: Record<AppView, string> = {
  home: '',
  'tap-viet': 'tap-viet-chu',
  'bai-tap': 'bai-tap-luyen-viet',
  'giay-o-ly': 'giay-o-ly',
  'tap-to-net': 'tap-to-net',
  'luyen-chu-dep': 'luyen-chu-dep',
  'tieng-anh': 'tap-viet-tieng-anh',
  'lien-he': 'lien-he',
};

const SLUG_TO_VIEW: Record<string, AppView> = {
  '': 'home',
  'tap-viet-chu': 'tap-viet',
  'tap-viet': 'tap-viet',
  tapvietchu: 'tap-viet',
  tapvietcchu: 'tap-viet',
  'bai-tap-luyen-viet': 'bai-tap',
  'bai-tap': 'bai-tap',
  'giay-o-ly': 'giay-o-ly',
  'tap-to-net': 'tap-to-net',
  'luyen-chu-dep': 'luyen-chu-dep',
  'luyen-chu-dep-chu-nghieng': 'luyen-chu-dep',
  'tap-viet-tieng-anh': 'tieng-anh',
  'bai-tap-tieng-anh': 'tieng-anh',
  'tieng-anh': 'tieng-anh',
  'lien-he': 'lien-he',
};

const VIEW_TITLES: Record<AppView, string> = {
  home: 'CHỮ ĐẸP HOÀNG QUẾ — Tạo & In Phiếu Tập Viết, Giấy Ô Ly',
  'tap-viet': 'Tập viết chữ — CHỮ ĐẸP HOÀNG QUẾ',
  'bai-tap': 'Bài tập luyện viết (157 bài) — CHỮ ĐẸP HOÀNG QUẾ',
  'giay-o-ly': 'Giấy ô ly & chuyên dụng — CHỮ ĐẸP HOÀNG QUẾ',
  'tap-to-net': 'Tập tô nét cơ bản — CHỮ ĐẸP HOÀNG QUẾ',
  'luyen-chu-dep': 'Luyện chữ đẹp & chữ nghiêng — CHỮ ĐẸP HOÀNG QUẾ',
  'tieng-anh': 'Bài tập Tiếng Anh lớp 1–5 (92 Unit & Ngữ pháp) — CHỮ ĐẸP HOÀNG QUẾ',
  'lien-he': 'Liên hệ — CHỮ ĐẸP HOÀNG QUẾ',
};

function getBasePath(): string {
  if (typeof window === 'undefined') return '';
  const path = window.location.pathname;
  if (path === '/chudephoangque' || path.startsWith('/chudephoangque/')) {
    return '/chudephoangque';
  }
  return '';
}

function getViewFromLocation(): AppView {
  if (typeof window === 'undefined') return 'home';
  const base = getBasePath();
  let rel = window.location.pathname;
  if (base && rel.startsWith(base)) {
    rel = rel.slice(base.length);
  }
  const slug = rel.replace(/^\/+|\/+$/g, '').toLowerCase();
  return SLUG_TO_VIEW[slug] ?? 'home';
}

function getUrlForView(view: AppView): string {
  const base = getBasePath();
  const slug = VIEW_TO_SLUG[view];
  if (!slug) return base ? `${base}/` : '/';
  return `${base}/${slug}`;
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(() => getViewFromLocation());
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [zoom, setZoom] = useState(100);
  const [exporting, setExporting] = useState(false);
  const [visitStats, setVisitStats] = useState<VisitStats | null>(null);
  const [showVisitStats, setShowVisitStats] = useState(false);

  useEffect(() => {
    const canonical = getUrlForView(activeView);
    if (window.location.pathname !== canonical) {
      window.history.replaceState({ view: activeView }, '', canonical);
    }
    document.title = VIEW_TITLES[activeView];
  }, [activeView]);

  useEffect(() => {
    const onPopState = () => {
      setActiveView(getViewFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let active = true;
    trackAndLoadVisits().then((stats) => {
      if (active) setVisitStats(stats);
    });
    return () => {
      active = false;
    };
  }, []);

  const [tapViet, setTapViet] = useState<TapVietSettings>(DEFAULT_TAP_VIET);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS_157[0].id);
  const [baiTapSettings, setBaiTapSettings] = useState<TapVietSettings>(() =>
    buildLessonSettings(LESSONS_157[0])
  );
  const [giayOLy, setGiayOLy] = useState<GiayOLySettings>(DEFAULT_GIAY_O_LY);
  const [tapToNet, setTapToNet] = useState<TapToNetSettings>(DEFAULT_TAP_TO_NET);
  const [luyenChuDep, setLuyenChuDep] = useState<LuyenChuDepSettings>(DEFAULT_LUYEN_CHU_DEP);
  const [tiengAnh, setTiengAnh] = useState<TiengAnhSettings>(DEFAULT_TIENG_ANH);

  const handleSelectLesson = (lesson: WritingLesson) => {
    setSelectedLessonId(lesson.id);
    setBaiTapSettings((prev) => buildLessonSettings(lesson, prev));
  };

  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  const activeToolMeta = TOOLS.find((t) => t.id === activeView);
  const visibleTools = useMemo(
    () => TOOLS.filter((t) => t.categories.includes(gradeFilter)),
    [gradeFilter]
  );

  const { paperSize, orientation, pageItems } = useMemo(() => {
    let pSize: PaperSizeId = 'A4';
    let orient: Orientation = 'portrait';
    let items: {
      key: string;
      studentName?: string;
      pageNumber: number;
      tapVietPage?: TapVietPageData;
      tapToNetPage?: TapToNetPageData;
      tiengAnhPage?: TiengAnhPageData;
    }[] = [{ key: 'p-1', pageNumber: 1 }];

    if (activeView === 'tap-viet' || activeView === 'bai-tap') {
      const cfg = activeView === 'tap-viet' ? tapViet : baiTapSettings;
      pSize = cfg.paperSize;
      orient = cfg.orientation;
      const names = parseStudentNames(cfg.studentNamesText);
      const targets: (string | undefined)[] = names.length > 0 ? names : [undefined];
      const expanded: typeof items = [];
      targets.forEach((studentName, sIdx) => {
        const pages = paginateTapViet(cfg, studentName);
        pages.forEach((p) => {
          expanded.push({
            key: `${activeView}-${sIdx}-p${p.pageIndex}`,
            studentName,
            pageNumber: p.pageIndex + 1,
            tapVietPage: p,
          });
        });
      });
      items = expanded;
    } else if (activeView === 'giay-o-ly') {
      pSize = giayOLy.paperSize;
      orient = giayOLy.orientation;
      items = Array.from({ length: giayOLy.pageCount }, (_, i) => ({
        key: `gol-${i}`,
        pageNumber: i + 1,
      }));
    } else if (activeView === 'tap-to-net') {
      pSize = tapToNet.paperSize;
      const names = parseStudentNames(tapToNet.studentNamesText);
      const targets: (string | undefined)[] = names.length > 0 ? names : [undefined];
      const pages = paginateTapToNet(tapToNet);
      const expanded: typeof items = [];
      targets.forEach((studentName, sIdx) => {
        pages.forEach((p) => {
          expanded.push({
            key: `ttn-${sIdx}-p${p.pageIndex}`,
            studentName,
            pageNumber: p.pageIndex + 1,
            tapToNetPage: p,
          });
        });
      });
      items = expanded;
    } else if (activeView === 'luyen-chu-dep') {
      pSize = luyenChuDep.paperSize;
    } else if (activeView === 'tieng-anh') {
      pSize = tiengAnh.paperSize;
      const names = parseStudentNames(tiengAnh.studentNamesText);
      const targets: (string | undefined)[] = names.length > 0 ? names : [undefined];
      const pages = paginateTiengAnh(tiengAnh);
      const expanded: typeof items = [];
      targets.forEach((studentName, sIdx) => {
        pages.forEach((p) => {
          expanded.push({
            key: `en-${sIdx}-p${p.pageIndex}`,
            studentName,
            pageNumber: p.pageIndex + 1,
            tiengAnhPage: p,
          });
        });
      });
      items = expanded;
    }

    return { paperSize: pSize, orientation: orient, pageItems: items };
  }, [activeView, tapViet, baiTapSettings, giayOLy, tapToNet, luyenChuDep, tiengAnh]);

  const dims = getPaperDims(paperSize, orientation);
  const frameWidthPx = Math.round((dims.width / 210) * 860 * (zoom / 100));

  const switchView = (next: AppView) => {
    const nextUrl = getUrlForView(next);
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({ view: next }, '', nextUrl);
    }
    setActiveView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    if (activeView === 'tap-viet') setTapViet(DEFAULT_TAP_VIET);
    if (activeView === 'bai-tap') {
      setSelectedLessonId(LESSONS_157[0].id);
      setBaiTapSettings(buildLessonSettings(LESSONS_157[0]));
    }
    if (activeView === 'giay-o-ly') setGiayOLy(DEFAULT_GIAY_O_LY);
    if (activeView === 'tap-to-net') setTapToNet(DEFAULT_TAP_TO_NET);
    if (activeView === 'luyen-chu-dep') setLuyenChuDep(DEFAULT_LUYEN_CHU_DEP);
    if (activeView === 'tieng-anh') setTiengAnh(DEFAULT_TIENG_ANH);
  };

  const handleDownloadPdf = async () => {
    if (!previewContainerRef.current) return;
    const svgs = Array.from(previewContainerRef.current.querySelectorAll('.sheet-wrapper > svg'));
    if (svgs.length === 0) return;

    try {
      setExporting(true);
      await exportSvgsToPdf({
        svgElements: svgs as SVGSVGElement[],
        paperSize,
        orientation,
        filename: `${activeView}-${paperSize.toLowerCase()}.pdf`,
      });
    } catch (err) {
      console.error(err);
      alert('Không thể xuất PDF lúc này. Bạn có thể bấm "In ngay" rồi chọn Lưu dưới dạng PDF.');
    } finally {
      setExporting(false);
    }
  };

  const handlePrint = () => {
    triggerNativePrint(paperSize, orientation);
  };

  return (
    <div>
      {/* Sticky Top Header */}
      <header className="app-header no-print">
        <div className="header-inner">
          <button type="button" className="brand" onClick={() => switchView('home')}>
            <div className="brand-logo">
              <BookOpen size={20} />
            </div>
            <div>
              <div className="brand-title">CHỮ ĐẸP HOÀNG QUẾ</div>
              <div className="brand-sub">Tạo & in phiếu tập viết cho giáo viên và học sinh</div>
            </div>
          </button>

          <nav className="nav-tabs" aria-label="Công cụ">
            <button
              type="button"
              className={`nav-pill ${activeView === 'home' ? 'active' : ''}`}
              onClick={() => switchView('home')}
            >
              <Home size={14} />
              Trang chủ
            </button>
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className={`nav-pill ${activeView === tool.id ? 'active' : ''}`}
                onClick={() => switchView(tool.id)}
              >
                {tool.shortTitle}
              </button>
            ))}
            <button
              type="button"
              className={`nav-pill ${activeView === 'lien-he' ? 'active' : ''}`}
              onClick={() => switchView('lien-he')}
            >
              Liên hệ
            </button>
          </nav>
        </div>
      </header>

      {/* HOME VIEW */}
      {activeView === 'home' ? (
        <main key="home" className="home-container page-transition no-print">
          <section className="hero-banner">
            <div className="hero-grid">
              <div className="hero-content">
                <h1 className="hero-script">Bạn cần in giấy viết chữ gì hôm nay?</h1>
                <p className="hero-desc">
                  Thiết kế phiếu tập viết tên bé, giấy 4 ô ly – 5 ô ly, tập tô nét cơ bản và luyện
                  chữ đẹp cho giáo viên, phụ huynh và học sinh. Xem trước trực tiếp, căn chuẩn từng
                  ô ly và xuất PDF sắc nét chỉ trong vài giây.
                </p>

                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn-primary hero-cta-primary"
                    onClick={() => switchView('tap-viet')}
                  >
                    <PenTool size={16} />
                    Tạo phiếu tập viết ngay
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn-secondary hero-cta-secondary"
                    onClick={() => switchView('giay-o-ly')}
                  >
                    <Grid size={16} />
                    In giấy ô ly trắng
                  </button>
                </div>

                <div className="hero-stats">
                  <div className="hero-stat-item">
                    <strong>157</strong>
                    <span>Bài luyện viết Lớp 1–5</span>
                  </div>
                  <div className="hero-stat-divider" />
                  <div className="hero-stat-item">
                    <strong>6</strong>
                    <span>Bộ công cụ in phiếu</span>
                  </div>
                  <div className="hero-stat-divider" />
                  <div className="hero-stat-item">
                    <strong>A4 / A5</strong>
                    <span>Xuất PDF sắc nét</span>
                  </div>
                </div>
              </div>

              <div
                className="hero-visual"
                onClick={() => switchView('tap-viet')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') switchView('tap-viet');
                }}
                aria-label="Mở công cụ Tập viết chữ"
              >
                <div className="hero-paper-back" />
                <div className="hero-paper-card">
                  <div className="hero-paper-head">
                    <span className="hero-paper-title">PHIẾU TẬP VIẾT CHỮ</span>
                  </div>
                  <svg
                    viewBox="0 0 320 196"
                    className="hero-paper-svg"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect width="320" height="196" fill="#ffffff" />
                    {Array.from({ length: 14 }).map((_, i) => (
                      <line
                        key={`hh-${i}`}
                        x1="0"
                        y1={i * 14 + 6}
                        x2="320"
                        y2={i * 14 + 6}
                        stroke="#2563eb"
                        strokeWidth={i % 4 === 0 ? 1.05 : 0.38}
                        strokeOpacity={i % 4 === 0 ? 0.65 : 0.28}
                      />
                    ))}
                    {Array.from({ length: 23 }).map((_, i) => (
                      <line
                        key={`hv-${i}`}
                        x1={i * 14 + 6}
                        y1="6"
                        x2={i * 14 + 6}
                        y2="188"
                        stroke="#2563eb"
                        strokeWidth={i % 4 === 0 ? 0.85 : 0.35}
                        strokeOpacity={i % 4 === 0 ? 0.45 : 0.24}
                      />
                    ))}
                    <line
                      x1="20"
                      y1="6"
                      x2="20"
                      y2="188"
                      stroke="#ef4444"
                      strokeWidth="1.1"
                      strokeOpacity="0.65"
                    />
                    <text
                      x="28"
                      y="62"
                      fontFamily="'HP001 4 Hang Bold', cursive"
                      fontSize="54"
                      fill="#0f172a"
                    >
                      {joinHp001Text('Quê hương')}
                    </text>
                    <text
                      x="28"
                      y="118"
                      fontFamily="'HP001 4 Hang Normal', cursive"
                      fontSize="50"
                      fill="#0f172a"
                      fillOpacity="0.34"
                    >
                      {joinHp001Text('Quê hương')}
                    </text>
                    <text
                      x="28"
                      y="174"
                      fontFamily="'HP001 4 Hang Normal', cursive"
                      fontSize="44"
                      fill="#006b54"
                      fillOpacity="0.88"
                    >
                      {joinHp001Text('Con yêu mẹ')}
                    </text>
                  </svg>
                </div>
                <div className="hero-float-pill hero-float-top">
                  <Sparkles size={13} />
                  Nối nét chuẩn HP001
                </div>
                <div className="hero-float-pill hero-float-bottom">
                  ✓ In hàng loạt theo danh sách lớp
                </div>
              </div>
            </div>
          </section>

          <div className="section-header-row">
            <h2 className="section-heading">Chọn mẫu giấy luyện viết</h2>
            <div className="filter-pills" role="tablist" aria-label="Lọc theo cấp học">
              {(
                [
                  ['all', 'Tất cả'],
                  ['mam-non', 'Tiền tiểu học'],
                  ['tieu-hoc', 'Tiểu học'],
                  ['thcs', 'THCS'],
                  ['tieng-anh', 'Tiếng Anh'],
                ] as [GradeFilter, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`filter-pill ${gradeFilter === id ? 'active' : ''}`}
                  onClick={() => setGradeFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <section className="tool-grid" aria-label="Danh sách công cụ in giấy viết chữ">
            {visibleTools.map((tool, idx) => (
              <button
                key={tool.id}
                type="button"
                className="tool-card"
                style={{
                  animationDelay: `${idx * 45}ms`,
                }}
                onClick={() => switchView(tool.id)}
              >
                <div className="tool-preview-strip" style={{ backgroundColor: tool.stripBg }}>
                  <MiniToolPreview id={tool.id} />
                </div>
                <div className="tool-card-body">
                  <div className="tool-card-top">
                    <div
                      className="tool-icon-box"
                      style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                    >
                      {tool.icon}
                    </div>
                    <div className="tool-badges">
                      {tool.featured && <span className="tool-hot-tag">Phổ biến</span>}
                      <span className="tool-grade-tag">{tool.grade}</span>
                    </div>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <span className="tool-card-cta">
                    Mở công cụ <ArrowRight size={15} />
                  </span>
                </div>
              </button>
            ))}
          </section>

          <section className="value-grid">
            <div className="value-card">
              <div className="value-icon-pill">
                <Zap size={20} />
              </div>
              <h4>Nhanh gọn trong 10 giây</h4>
              <p>
                Chọn mẫu có sẵn hoặc dán nội dung bài học, danh sách học sinh. Mọi thay đổi cỡ ô,
                độ mờ, kiểu nét đều hiển thị trực tiếp ngay trên trang giấy.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon-pill">
                <ShieldCheck size={20} />
              </div>
              <h4>Tiện lợi ngay trên trình duyệt</h4>
              <p>
                Sử dụng trực tiếp trên máy tính hoặc điện thoại mà không cần cài đặt phần mềm. Hỗ
                trợ tạo nhanh phiếu cho từng học sinh hoặc cả lớp chỉ với vài thao tác.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon-pill">
                <Printer size={20} />
              </div>
              <h4>Chuẩn kích thước in A4 / A5 / B5</h4>
              <p>
                Đường kẻ ô ly, đường nghiêng 15°–25° và 4 dòng Tiếng Anh được dựng bằng đồ họa
                vector chính xác từng milimét, in ra sắc nét không bị mờ vỡ.
              </p>
            </div>
          </section>

          <footer className="home-footer">
            <div className="footer-main">
              <div className="footer-tagline">
                <button
                  type="button"
                  className="footer-brand footer-brand-btn"
                  onClick={() => setShowVisitStats((prev) => !prev)}
                  title="Bấm để xem / ẩn thống kê lượt truy cập"
                >
                  CHUDEPHOANGQUE.COM
                </button>{' '}
                - Đồng hành cùng giáo viên, phụ huynh và học sinh rèn nét chữ đẹp mỗi ngày.
              </div>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <MapPin size={15} className="footer-contact-icon" />
                  <span>
                    <strong>Địa chỉ:</strong> Khu phố Yên Dưỡng ( Vĩnh Thái cũ), phường Hoàng Quế,
                    TP.Quảng Ninh
                  </span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={15} className="footer-contact-icon" />
                  <span>
                    <strong>SĐT/ZALO:</strong>{' '}
                    <a href="tel:0971993498" className="footer-phone-link">
                      0971.993.498
                    </a>{' '}
                    (Cô Lụa)
                  </span>
                </div>
              </div>
            </div>
            <div className="footer-social">
              <a
                href="https://www.facebook.com/lua.lethi.1690/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-fb-link"
                aria-label="Facebook Cô Lụa - Luyện chữ đẹp Hoàng Quế"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path
                    d="M15.12 13.5L15.62 10.26H12.51V8.16C12.51 7.27 12.94 6.41 14.34 6.41H15.76V3.65C15.76 3.65 14.47 3.43 13.24 3.43C10.67 3.43 8.99 4.99 8.99 7.81V10.26H6.15V13.5H8.99V21.33C9.56 21.42 10.14 21.47 10.75 21.47C11.36 21.47 11.94 21.42 12.51 21.33V13.5H15.12Z"
                    fill="#ffffff"
                  />
                </svg>
                <span>Facebook Cô Lụa</span>
              </a>
              {showVisitStats && visitStats && (
                <div className="footer-visit-badge" title="Thống kê lượt truy cập website">
                  <span className="visit-stat-pill">
                    <Eye size={14} />
                    <span>Tổng truy cập:</span>
                    <strong>{visitStats.total.toLocaleString('vi-VN')}</strong>
                  </span>
                  <span className="visit-stat-sep" aria-hidden="true">•</span>
                  <span className="visit-stat-pill">
                    <BarChart3 size={14} />
                    <span>Hôm nay:</span>
                    <strong>{visitStats.today.toLocaleString('vi-VN')}</strong>
                  </span>
                </div>
              )}
            </div>
          </footer>
        </main>
      ) : activeView === 'lien-he' ? (
        /* CONTACT PAGE VIEW */
        <main key="lien-he" className="contact-container page-transition no-print">
          <section className="contact-hero">
            <div className="contact-hero-badge">
              <Award size={14} />
              CHUDEPHOANGQUE.COM
            </div>
            <h1 className="contact-title">Liên hệ — Chữ Đẹp Hoàng Quế</h1>
            <p className="contact-subtitle">
              Đồng hành cùng giáo viên, phụ huynh và học sinh rèn nét chữ đẹp mỗi ngày. Liên hệ
              trực tiếp Cô Lụa để được tư vấn lớp luyện chữ đẹp hoặc hỗ trợ tạo phiếu tập viết.
            </p>
          </section>

          <div className="contact-grid">
            {/* Left: Direct Contact Info Cards */}
            <div className="contact-cards-col">
              <div className="contact-info-card">
                <div className="contact-icon-wrap contact-icon-teal">
                  <Phone size={22} />
                </div>
                <div className="contact-info-body">
                  <div className="contact-info-label">Số điện thoại / Zalo</div>
                  <a href="tel:0971993498" className="contact-info-value">
                    0971.993.498 <span className="contact-person">(Cô Lụa)</span>
                  </a>
                  <p className="contact-info-note">
                    Tư vấn lịch học, rèn chữ tiền tiểu học – tiểu học và hỗ trợ thầy cô sử dụng web.
                  </p>
                  <div className="contact-btn-row">
                    <a href="tel:0971993498" className="contact-action-btn contact-btn-primary">
                      <Phone size={15} />
                      Gọi ngay
                    </a>
                    <a
                      href="https://zalo.me/0971993498"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-action-btn contact-btn-zalo"
                    >
                      <MessageCircle size={15} />
                      Nhắn Zalo
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon-wrap contact-icon-amber">
                  <MapPin size={22} />
                </div>
                <div className="contact-info-body">
                  <div className="contact-info-label">Địa chỉ lớp luyện chữ</div>
                  <div className="contact-info-value">
                    Khu phố Yên Dưỡng ( Vĩnh Thái cũ), phường Hoàng Quế, TP.Quảng Ninh
                  </div>
                  <p className="contact-info-note">
                    Không gian học tập thân thiện, chuẩn bàn ghế và ánh sáng cho các bé rèn tư thế
                    ngồi & cầm bút đúng ngay từ đầu.
                  </p>
                  <div className="contact-btn-row">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Ho%C3%A0ng+Qu%E1%BA%BF+Qu%E1%BA%A3ng+Ninh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-action-btn contact-btn-outline"
                    >
                      <MapPin size={15} />
                      Xem bản đồ
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon-wrap contact-icon-fb">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="12" fill="#1877F2" />
                    <path
                      d="M15.12 13.5L15.62 10.26H12.51V8.16C12.51 7.27 12.94 6.41 14.34 6.41H15.76V3.65C15.76 3.65 14.47 3.43 13.24 3.43C10.67 3.43 8.99 4.99 8.99 7.81V10.26H6.15V13.5H8.99V21.33C9.56 21.42 10.14 21.47 10.75 21.47C11.36 21.47 11.94 21.42 12.51 21.33V13.5H15.12Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>
                <div className="contact-info-body">
                  <div className="contact-info-label">Trang Facebook chính thức</div>
                  <div className="contact-info-value">Facebook Cô Lụa — Chữ Đẹp Hoàng Quế</div>
                  <p className="contact-info-note">
                    Cập nhật thường xuyên bài viết học sinh, mẫu chữ đẹp và tài liệu luyện viết miễn
                    phí cho phụ huynh.
                  </p>
                  <div className="contact-btn-row">
                    <a
                      href="https://www.facebook.com/lua.lethi.1690/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-action-btn contact-btn-fb"
                    >
                      Mở Facebook Cô Lụa
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Programs & Quick Launch */}
            <aside className="contact-side-card">
              <h3>Các lớp & hỗ trợ tại Chữ Đẹp Hoàng Quế</h3>
              <ul className="contact-program-list">
                <li>
                  <span className="program-dot" />
                  <div>
                    <strong>Tiền tiểu học (chuẩn bị vào Lớp 1)</strong>
                    <p>Rèn tư thế ngồi, cách cầm bút, làm quen nét cơ bản, chữ cái và số 0–9.</p>
                  </div>
                </li>
                <li>
                  <span className="program-dot" />
                  <div>
                    <strong>Rèn chữ đẹp Tiểu học (Lớp 1 – Lớp 5)</strong>
                    <p>Chuẩn cỡ nhỡ 2 ly, hạ cỡ 1 ly, chữ đứng nét đều và chữ nghiêng chuẩn HP001.</p>
                  </div>
                </li>
                <li>
                  <span className="program-dot" />
                  <div>
                    <strong>Luyện chữ sáng tạo & rèn tốc độ viết</strong>
                    <p>Phù hợp học sinh thi viết chữ đẹp và rèn trình bày vở sạch đẹp, viết nhanh.</p>
                  </div>
                </li>
                <li>
                  <span className="program-dot" />
                  <div>
                    <strong>Tạo phiếu tập viết trực tuyến</strong>
                    <p>Giáo viên & phụ huynh tự tạo và in phiếu miễn phí ngay trên website.</p>
                  </div>
                </li>
              </ul>

              <div className="contact-hours-box">
                <Clock size={16} />
                <span>Hỗ trợ tư vấn & tiếp nhận đăng ký học tất cả các ngày trong tuần.</span>
              </div>

              <button
                type="button"
                className="btn-primary contact-cta-btn"
                onClick={() => switchView('tap-viet')}
              >
                <PenTool size={16} />
                Quay lại tạo phiếu tập viết ngay
                <ArrowRight size={15} />
              </button>
            </aside>
          </div>
        </main>
      ) : (
        /* WORKSPACE VIEW */
        <main key={activeView} className="workspace page-transition">
          {/* Left Settings Sidebar */}
          <aside className="sidebar no-print">
            <div className="sidebar-header">
              <div className="sidebar-title">
                {activeToolMeta?.icon}
                <span>{activeToolMeta?.shortTitle}</span>
              </div>
              <button type="button" className="reset-btn" onClick={handleReset}>
                <RotateCcw size={13} />
                Về mặc định
              </button>
            </div>

            <div className="sidebar-body">
              {activeView === 'tap-viet' && (
                <TapVietControls settings={tapViet} onChange={setTapViet} />
              )}
              {activeView === 'bai-tap' && (
                <BaiTapControls
                  selectedLessonId={selectedLessonId}
                  onSelectLesson={handleSelectLesson}
                  settings={baiTapSettings}
                  onChange={setBaiTapSettings}
                />
              )}
              {activeView === 'giay-o-ly' && (
                <GiayOLyControls settings={giayOLy} onChange={setGiayOLy} />
              )}
              {activeView === 'tap-to-net' && (
                <TapToNetControls settings={tapToNet} onChange={setTapToNet} />
              )}
              {activeView === 'luyen-chu-dep' && (
                <LuyenChuDepControls settings={luyenChuDep} onChange={setLuyenChuDep} />
              )}
              {activeView === 'tieng-anh' && (
                <EnglishExerciseControls settings={tiengAnh} onChange={setTiengAnh} />
              )}
            </div>
          </aside>

          {/* Right Preview & Print Pane */}
          <section className="preview-pane">
            <div className="action-bar no-print">
              <div className="action-left">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleDownloadPdf}
                  disabled={exporting}
                >
                  <Download size={16} />
                  {exporting ? 'Đang tạo PDF...' : 'Tải PDF'}
                </button>
                <button type="button" className="btn-secondary" onClick={handlePrint}>
                  <Printer size={16} />
                  In ngay
                </button>
                <span className="meta-badge">
                  {pageItems.length} trang {paperSize} ({orientation === 'landscape' ? 'Ngang' : 'Dọc'})
                </span>
                {(activeView === 'tap-viet' || activeView === 'bai-tap') && (
                  <span className="edit-hint-badge">✏️ Bấm trực tiếp vào dòng trên giấy để sửa chữ</span>
                )}
              </div>

              <div className="zoom-controls" aria-label="Thu phóng xem trước">
                <button
                  type="button"
                  className="zoom-btn"
                  onClick={() => setZoom((z) => Math.max(60, z - 10))}
                  title="Thu nhỏ"
                >
                  <Minus size={14} />
                </button>
                <span className="zoom-label">{zoom}%</span>
                <button
                  type="button"
                  className="zoom-btn"
                  onClick={() => setZoom((z) => Math.min(140, z + 10))}
                  title="Phóng to"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="preview-canvas" ref={previewContainerRef}>
              {pageItems.length > 1 && (
                <div className="batch-notice no-print">
                  Đang tạo <strong>{pageItems.length} trang</strong> — bấm <strong>Tải PDF</strong>{' '}
                  hoặc <strong>In ngay</strong> để xuất toàn bộ {pageItems.length} trang cùng lúc.
                </div>
              )}

              {pageItems.map((item) => (
                <div
                  key={item.key}
                  className="paper-frame"
                  style={{
                    width: `${frameWidthPx}px`,
                    maxWidth: zoom <= 100 ? '100%' : undefined,
                    aspectRatio: `${dims.width} / ${dims.height}`,
                  }}
                >
                  <div className="sheet-wrapper" style={{ width: '100%', height: '100%' }}>
                    {activeView === 'tap-viet' && (
                      <TapVietSvg
                        settings={tapViet}
                        studentName={item.studentName}
                        pageData={item.tapVietPage}
                        onUpdateText={(nextText) => setTapViet((prev) => ({ ...prev, text: nextText }))}
                        svgId={`sheet-${item.key}`}
                      />
                    )}
                    {activeView === 'bai-tap' && (
                      <TapVietSvg
                        settings={baiTapSettings}
                        studentName={item.studentName}
                        pageData={item.tapVietPage}
                        onUpdateText={(nextText) =>
                          setBaiTapSettings((prev) => ({ ...prev, text: nextText }))
                        }
                        svgId={`sheet-${item.key}`}
                      />
                    )}
                    {activeView === 'giay-o-ly' && (
                      <GiayOLySvg
                        settings={giayOLy}
                        pageNumber={item.pageNumber}
                        svgId={`sheet-${item.key}`}
                      />
                    )}
                    {activeView === 'tap-to-net' && (
                      <TapToNetSvg
                        settings={tapToNet}
                        studentName={item.studentName}
                        pageData={item.tapToNetPage}
                        svgId={`sheet-${item.key}`}
                      />
                    )}
                    {activeView === 'luyen-chu-dep' && (
                      <LuyenChuDepSvg
                        settings={luyenChuDep}
                        svgId={`sheet-${item.key}`}
                      />
                    )}
                    {activeView === 'tieng-anh' && (
                      <TiengAnhSvg
                        settings={tiengAnh}
                        studentName={item.studentName}
                        pageData={item.tiengAnhPage}
                        svgId={`sheet-${item.key}`}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* Floating Zalo Logo Button (fixed to viewport on Home Page) */}
      {activeView === 'home' && (
        <a
          href="https://zalo.me/0971993498"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-zalo-btn no-print"
          aria-label="Nhắn Zalo Cô Lụa (0971.993.498)"
          title="Nhắn Zalo Cô Lụa: 0971.993.498"
        >
          <span className="floating-zalo-pulse" aria-hidden="true" />
          <span className="floating-zalo-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="24" fill="#0068FF" />
              <text
                x="24"
                y="29.5"
                textAnchor="middle"
                fontFamily="'Inter', 'Be Vietnam Pro', sans-serif"
                fontSize="16"
                fontWeight="800"
                fill="#ffffff"
                letterSpacing="-0.5"
              >
                Zalo
              </text>
            </svg>
          </span>
        </a>
      )}
    </div>
  );
}
