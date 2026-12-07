import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Search } from 'lucide-react';
import {
  DecorationTheme,
  PAPER_SIZES,
  PaperSizeId,
  TiengAnhSettings,
  TraceStyle,
} from '../types';
import {
  ENGLISH_CATEGORY_LABELS,
  ENGLISH_LESSONS,
  EnglishCategory,
  EnglishGrade,
  EnglishLesson,
  buildEnglishLessonText,
} from '../data/englishLessons';
import { FONT_OPTIONS, GRID_COLORS, INK_COLORS, TIENG_ANH_PRESETS } from '../data/presets';
import { DECORATION_THEMES, ThemeCardIcon } from './Decorations';

interface Props {
  settings: TiengAnhSettings;
  onChange: (next: TiengAnhSettings) => void;
}

const GRADES: EnglishGrade[] = [1, 2, 3, 4, 5];

const TRACE_STYLES: { id: TraceStyle; label: string }[] = [
  { id: 'net-dut', label: 'Nét đứt' },
  { id: 'net-cham', label: 'Nét chấm' },
  { id: 'to-mo', label: 'Tô mờ' },
  { id: 'vien-rong', label: 'Viền rỗng' },
];

export const EnglishExerciseControls: React.FC<Props> = ({ settings, onChange }) => {
  const activeLesson = useMemo(
    () => ENGLISH_LESSONS.find((l) => l.id === settings.selectedLessonId) || ENGLISH_LESSONS[0],
    [settings.selectedLessonId]
  );

  const [grade, setGrade] = useState<EnglishGrade>(activeLesson?.grade || 1);
  const [category, setCategory] = useState<'all' | EnglishCategory>('all');
  const [query, setQuery] = useState('');
  const [showRefTable, setShowRefTable] = useState(false);

  const set = <K extends keyof TiengAnhSettings>(k: K, v: TiengAnhSettings[K]) =>
    onChange({ ...settings, [k]: v });

  const gradeCounts = useMemo(() => {
    const counts: Record<EnglishGrade, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ENGLISH_LESSONS.forEach((l) => {
      counts[l.grade]++;
    });
    return counts;
  }, []);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENGLISH_LESSONS.filter((l) => {
      if (q) {
        return (
          l.title.toLowerCase().includes(q) ||
          l.titleVi.toLowerCase().includes(q) ||
          `lớp ${l.grade}`.includes(q) ||
          (l.words || []).some(
            (w) => w.text.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q)
          ) ||
          (l.sentences || []).some(
            (s) => s.text.toLowerCase().includes(q) || s.meaning.toLowerCase().includes(q)
          ) ||
          (l.examples || []).some(
            (ex) => ex.text.toLowerCase().includes(q) || ex.meaning.toLowerCase().includes(q)
          )
        );
      }
      if (l.grade !== grade) return false;
      if (category !== 'all' && l.category !== category) return false;
      return true;
    });
  }, [grade, category, query]);

  const handleSelectLesson = (lesson: EnglishLesson) => {
    const nextTitle =
      lesson.category === 'unit'
        ? `TIẾNG ANH LỚP ${lesson.grade} — ${lesson.title.toUpperCase()}`
        : `TIẾNG ANH LỚP ${lesson.grade} — NGỮ PHÁP ${lesson.no}: ${lesson.title.toUpperCase()}`;

    onChange({
      ...settings,
      selectedLessonId: lesson.id,
      text: buildEnglishLessonText(lesson, true),
      title: nextTitle,
    });
  };

  return (
    <>
      {/* 1. GRADE 1-5 CURRICULUM PICKER */}
      <div className="control-group">
        <div className="group-label">1. Kho 161 bài tập Tiếng Anh (Lớp 1–5)</div>

        <div className="lesson-search-wrap">
          <Search size={14} className="lesson-search-icon" />
          <input
            type="text"
            className="text-input lesson-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm Unit, từ vựng, ngữ pháp (VD: playground, hobby, a / an)..."
          />
        </div>

        {!query.trim() && (
          <>
            <div className="pill-group">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`pill-btn ${grade === g ? 'active' : ''}`}
                  onClick={() => {
                    setGrade(g);
                    setCategory('all');
                  }}
                >
                  Lớp {g} ({gradeCounts[g]})
                </button>
              ))}
            </div>

            <div className="preset-row">
              {(
                [
                  ['all', 'Tất cả'],
                  ['unit', ENGLISH_CATEGORY_LABELS.unit],
                  ['grammar', ENGLISH_CATEGORY_LABELS.grammar],
                ] as const
              ).map(([cat, label]) => (
                <button
                  key={cat}
                  type="button"
                  className={`preset-chip ${category === cat ? 'active-chip' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {label}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="lesson-list" role="listbox" aria-label="Danh sách bài tập Tiếng Anh lớp 1 đến 5">
          {filteredLessons.length === 0 ? (
            <div className="lesson-empty">Không tìm thấy bài phù hợp.</div>
          ) : (
            filteredLessons.map((lesson) => {
              const active = lesson.id === settings.selectedLessonId;
              const previewText =
                lesson.category === 'unit'
                  ? (lesson.words || []).map((w) => w.text).join(', ')
                  : lesson.rules?.[0] || '';
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`lesson-item ${active ? 'active' : ''}`}
                  onClick={() => handleSelectLesson(lesson)}
                >
                  <div className="lesson-item-top">
                    <span className="lesson-item-title">
                      {lesson.category === 'grammar' ? `Ngữ pháp ${lesson.no}: ${lesson.title}` : lesson.title}
                    </span>
                    <span
                      className={`lesson-cat-badge ${
                        lesson.category === 'unit' ? 'cat-unit' : 'cat-ngu-phap'
                      }`}
                    >
                      {query.trim() ? `Lớp ${lesson.grade} • ` : ''}
                      {lesson.category === 'unit' ? 'Unit' : 'Ngữ pháp'}
                    </span>
                  </div>
                  <div className="lesson-item-preview">
                    {lesson.titleVi}
                    {previewText ? ` • ${previewText}` : ''}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Collapsible Vocabulary / Grammar Reference Box */}
        {activeLesson && settings.selectedLessonId === activeLesson.id && (
          <div className="en-ref-box">
            <button
              type="button"
              className="en-ref-toggle"
              onClick={() => setShowRefTable((v) => !v)}
            >
              <span className="en-ref-title">
                <BookOpen size={14} />
                Bảng từ vựng & phiên âm ({activeLesson.titleVi})
              </span>
              {showRefTable ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {showRefTable && (
              <div className="en-ref-body">
                {activeLesson.category === 'unit' ? (
                  <>
                    {(activeLesson.words || []).map((w, i) => (
                      <div key={`rw-${i}`} className="en-ref-row">
                        <strong>{w.text}</strong>
                        <span className="en-ref-ipa">{w.ipa}</span>
                        <span className="en-ref-vi">{w.meaning}</span>
                      </div>
                    ))}
                    {(activeLesson.sentences || []).map((s, i) => (
                      <div key={`rs-${i}`} className="en-ref-row en-ref-sent">
                        <strong>{s.text}</strong>
                        <span className="en-ref-ipa">{s.ipa}</span>
                        <span className="en-ref-vi">{s.meaning}</span>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    {(activeLesson.rules || []).map((r, i) => (
                      <div key={`rr-${i}`} className="en-ref-rule">
                        • {r}
                      </div>
                    ))}
                    {(activeLesson.concept || []).map((c, i) => (
                      <div key={`rc-${i}`} className="en-ref-concept">
                        {c}
                      </div>
                    ))}
                    {(activeLesson.examples || []).map((ex, i) => (
                      <div key={`re-${i}`} className="en-ref-row en-ref-sent">
                        <strong>{ex.text}</strong>
                        <span className="en-ref-ipa">{ex.ipa}</span>
                        <span className="en-ref-vi">{ex.meaning}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. EDITABLE CONTENT & QUICK PRESETS */}
      <div className="control-group">
        <div className="group-label">2. Nội dung luyện viết (chỉnh sửa tự do)</div>
        <textarea
          className="textarea-input"
          rows={5}
          value={settings.text}
          onChange={(e) => set('text', e.target.value)}
          placeholder="Nhập mỗi dòng: Từ vựng | /phiên âm/ | nghĩa tiếng Việt (hoặc chỉ gõ từ/câu)..."
        />
        <div className="field-hint">
          Mẹo: Ngăn cách <code>Từ | /IPA/ | Nghĩa</code> để hiện phiên âm, hoặc gõ thẳng từ Tiếng Anh.
        </div>
        <div className="preset-row">
          {TIENG_ANH_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="preset-chip"
              onClick={() =>
                onChange({
                  ...settings,
                  selectedLessonId: undefined,
                  text: p.text,
                  title: `ENGLISH PRACTICE — ${p.label.toUpperCase()}`,
                })
              }
            >
              + {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. PAPER GRID, FONT & TRACE STYLE */}
      <div className="control-group">
        <div className="group-label">3. Mẫu giấy, phông chữ & kiểu nét</div>

        <div>
          <div className="field-label">Kiểu dòng kẻ</div>
          <div className="pill-group">
            <button
              type="button"
              className={`pill-btn ${settings.paperStyle !== 'dong-ke-4' ? 'active' : ''}`}
              onClick={() => set('paperStyle', 'oly-4')}
            >
              4 ô ly (Tiểu học)
            </button>
            <button
              type="button"
              className={`pill-btn ${settings.paperStyle === 'dong-ke-4' ? 'active' : ''}`}
              onClick={() => set('paperStyle', 'dong-ke-4')}
            >
              4 dòng Tiếng Anh
            </button>
          </div>
        </div>

        {settings.paperStyle !== 'dong-ke-4' ? (
          <>
            <div>
              <div className="field-label">
                <span>Cỡ ô ly (thân chữ 1 ô, chữ cao 2 ô)</span>
                <span className="field-val">{settings.cellSizeMm} mm</span>
              </div>
              <div className="pill-group">
                {[2, 2.5, 3].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`pill-btn ${settings.cellSizeMm === sz ? 'active' : ''}`}
                    onClick={() => set('cellSizeMm', sz)}
                  >
                    {sz === 2.5 ? '2.5 mm (Chuẩn)' : `${sz} mm`}
                  </button>
                ))}
              </div>
            </div>

            <div className="two-col">
              <div>
                <div className="field-label">Màu ô ly</div>
                <div className="color-swatch-row">
                  {GRID_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`color-swatch ${settings.gridColor === c.hex ? 'active' : ''}`}
                      style={{ background: c.hex }}
                      onClick={() => set('gridColor', c.hex)}
                      title={c.label}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="field-label">
                  <span>Độ đậm kẻ</span>
                  <span className="field-val">{settings.gridOpacity}%</span>
                </div>
                <input
                  type="range"
                  className="range-input"
                  min={15}
                  max={85}
                  value={settings.gridOpacity}
                  onChange={(e) => set('gridOpacity', Number(e.target.value))}
                />
              </div>
            </div>
          </>
        ) : (
          <div>
            <div className="field-label">Khoảng cách 4 dòng</div>
            <div className="pill-group">
              {[5, 6, 7, 8].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  className={`pill-btn ${settings.lineSpacingMm === sp ? 'active' : ''}`}
                  onClick={() => set('lineSpacingMm', sp)}
                >
                  {sp} mm
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="field-label">Phông chữ</div>
          <select
            className="select-input"
            value={settings.fontId}
            onChange={(e) => set('fontId', e.target.value)}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="field-label">Kiểu chữ tập tô</div>
          <div className="pill-group">
            {TRACE_STYLES.map((st) => (
              <button
                key={st.id}
                type="button"
                className={`pill-btn ${settings.traceStyle === st.id ? 'active' : ''}`}
                onClick={() => set('traceStyle', st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="two-col">
          <div>
            <div className="field-label">
              <span>Độ đậm nét</span>
              <span className="field-val">{settings.traceOpacity}%</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={15}
              max={85}
              value={settings.traceOpacity}
              onChange={(e) => set('traceOpacity', Number(e.target.value))}
            />
          </div>
          <div>
            <div className="field-label">Màu mực</div>
            <div className="color-swatch-row">
              {INK_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`color-swatch ${settings.inkColor === c.hex ? 'active' : ''}`}
                  style={{ background: c.hex }}
                  onClick={() => set('inkColor', c.hex)}
                  title={c.label}
                />
              ))}
            </div>
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showPhonetics}
            onChange={(e) => set('showPhonetics', e.target.checked)}
          />
          Hiện phiên âm IPA & nghĩa tiếng Việt
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.boldFirstSample}
            onChange={(e) => set('boldFirstSample', e.target.checked)}
          />
          In đậm dòng mẫu đầu tiên
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.progressiveFade}
            onChange={(e) => set('progressiveFade', e.target.checked)}
          />
          Nhạt dần theo dòng (Đậm → Mờ 1 → Mờ 2)
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.repeatAcrossLine}
            onChange={(e) => set('repeatAcrossLine', e.target.checked)}
          />
          Lặp lại từ ngang hết dòng
        </label>

        <div className="two-col">
          <div>
            <div className="field-label">Số dòng tô / mục</div>
            <div className="pill-group">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`pill-btn ${settings.linesPerSample === n ? 'active' : ''}`}
                  onClick={() => set('linesPerSample', n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="field-label">Dòng trống thêm</div>
            <div className="pill-group">
              {[0, 1, 2].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`pill-btn ${settings.blankLinesAfter === n ? 'active' : ''}`}
                  onClick={() => set('blankLinesAfter', n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. HEADER, DECORATIONS & PAPER */}
      <div className="control-group">
        <div className="group-label">4. Tiêu đề, trang trí & khổ giấy</div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showHeader}
            onChange={(e) => set('showHeader', e.target.checked)}
          />
          In dòng Name / Class / Date
        </label>

        {settings.showHeader && (
          <input
            type="text"
            className="text-input"
            value={settings.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Tiêu đề phiếu..."
          />
        )}

        <input
          type="text"
          className="text-input"
          value={settings.footerText}
          onChange={(e) => set('footerText', e.target.value)}
          placeholder="Chữ chân trang..."
        />

        <div>
          <div className="field-label">Khung trang trí</div>
          <div className="theme-grid">
            {DECORATION_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-card ${settings.decoration === t.id ? 'active' : ''}`}
                onClick={() => set('decoration', t.id as DecorationTheme)}
              >
                <ThemeCardIcon theme={t.id} />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="field-label">Danh sách học sinh (1 tên / dòng)</div>
          <textarea
            className="textarea-input"
            rows={2}
            value={settings.studentNamesText}
            onChange={(e) => set('studentNamesText', e.target.value)}
            placeholder="Tạo hàng loạt cho cả lớp (mỗi học sinh 1 bộ phiếu)..."
          />
        </div>

        <div>
          <div className="field-label">Khổ giấy in</div>
          <div className="pill-group">
            {(Object.keys(PAPER_SIZES) as PaperSizeId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`pill-btn ${settings.paperSize === id ? 'active' : ''}`}
                onClick={() => set('paperSize', id)}
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
