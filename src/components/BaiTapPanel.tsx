import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DecorationTheme, TapVietSettings, TraceStyle } from '../types';
import {
  LESSONS_157,
  LESSON_CATEGORY_LABELS,
  LessonCategory,
  LessonGrade,
  WritingLesson,
} from '../data/lessons157';
import { FONT_OPTIONS } from '../data/presets';
import { DECORATION_THEMES, ThemeCardIcon } from './Decorations';
import { ChuTronLiCard } from './ControlPanels';

interface Props {
  selectedLessonId: string;
  onSelectLesson: (lesson: WritingLesson) => void;
  settings: TapVietSettings;
  onChange: (next: TapVietSettings) => void;
}

const GRADES: LessonGrade[] = [1, 2, 3, 4, 5];

const TRACE_STYLES: { id: TraceStyle; label: string }[] = [
  { id: 'to-mo', label: 'Tô mờ' },
  { id: 'net-dut', label: 'Nét đứt' },
  { id: 'net-cham', label: 'Nét chấm' },
  { id: 'vien-rong', label: 'Viền rỗng' },
];

export const BaiTapControls: React.FC<Props> = ({
  selectedLessonId,
  onSelectLesson,
  settings,
  onChange,
}) => {
  const [grade, setGrade] = useState<LessonGrade>(1);
  const [category, setCategory] = useState<'all' | LessonCategory>('all');
  const [query, setQuery] = useState('');

  const set = <K extends keyof TapVietSettings>(k: K, v: TapVietSettings[K]) =>
    onChange({ ...settings, [k]: v });

  const gradeCounts = useMemo(() => {
    const counts: Record<LessonGrade, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    LESSONS_157.forEach((l) => {
      counts[l.grade]++;
    });
    return counts;
  }, []);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS_157.filter((l) => {
      if (q) {
        return (
          l.title.toLowerCase().includes(q) ||
          l.lines.some((line) => line.toLowerCase().includes(q)) ||
          `lớp ${l.grade}`.includes(q)
        );
      }
      if (l.grade !== grade) return false;
      if (category !== 'all' && l.category !== category) return false;
      return true;
    });
  }, [grade, category, query]);

  return (
    <>
      <div className="control-group">
        <div className="group-label">1. Kho 157 bài tập luyện viết (Lớp 1–5)</div>

        {/* Search box */}
        <div className="lesson-search-wrap">
          <Search size={14} className="lesson-search-icon" />
          <input
            type="text"
            className="text-input lesson-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài (VD: chữ hoa, cảnh khuya, dấu phẩy)..."
          />
        </div>

        {/* Grade tabs */}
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

            {/* Category filter */}
            <div className="preset-row">
              {(
                [
                  ['all', 'Tất cả'],
                  ['luyen-chu', 'Luyện chữ'],
                  ['ngu-phap', 'Ngữ pháp – chính tả'],
                  ['tap-chep', 'Tập chép'],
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

        {/* Scrollable lesson list */}
        <div className="lesson-list" role="listbox" aria-label="Danh sách bài tập luyện viết">
          {filteredLessons.length === 0 ? (
            <div className="lesson-empty">Không tìm thấy bài phù hợp.</div>
          ) : (
            filteredLessons.map((lesson, idx) => {
              const active = lesson.id === selectedLessonId;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`lesson-item ${active ? 'active' : ''}`}
                  onClick={() => onSelectLesson(lesson)}
                >
                  <div className="lesson-item-top">
                    <span className="lesson-item-title">
                      {idx + 1}. {lesson.title}
                    </span>
                    <span className={`lesson-cat-badge cat-${lesson.category}`}>
                      {query.trim() ? `Lớp ${lesson.grade} • ` : ''}
                      {LESSON_CATEGORY_LABELS[lesson.category]}
                    </span>
                  </div>
                  <div className="lesson-item-preview">{lesson.lines[0]}</div>
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">2. Sửa nhanh nội dung bài</div>
        <textarea
          className="textarea-input"
          value={settings.text}
          onChange={(e) => set('text', e.target.value)}
        />
      </div>

      <div className="control-group">
        <div className="group-label">3. Cỡ chữ, ô ly & kiểu nét</div>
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

        {settings.fontId.startsWith('hp001-') && (
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={settings.hp001Join}
              onChange={(e) => set('hp001Join', e.target.checked)}
            />
            Nối nét chữ theo chuẩn HP001 (ơ-i, o-n, y-ê…)
          </label>
        )}

        <div>
          <div className="field-label">
            <span>Khoảng cách chữ (ô ly)</span>
            <span className="field-val">
              {String(settings.wordSpacingCells).replace('.', ',')} ô ly
            </span>
          </div>
          <div className="pill-group">
            {[1, 1.5, 2, 2.5, 3, 4].map((sp) => (
              <button
                key={sp}
                type="button"
                className={`pill-btn ${settings.wordSpacingCells === sp ? 'active' : ''}`}
                onClick={() => set('wordSpacingCells', sp)}
              >
                {String(sp).replace('.', ',')} ô
              </button>
            ))}
          </div>
        </div>

        <div className="two-col">
          <div>
            <div className="field-label">Cỡ chữ (ly)</div>
            <div className="pill-group">
              {[1, 2].map((h) => (
                <button
                  key={h}
                  type="button"
                  className={`pill-btn ${settings.letterHeightCells === h ? 'active' : ''}`}
                  onClick={() => set('letterHeightCells', h)}
                >
                  {h} ly {h === 2 ? '(Nhỡ)' : '(Nhỏ)'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="field-label">Loại vở</div>
            <div className="pill-group">
              {(['oly-4', 'oly-5'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`pill-btn ${settings.gridType === g ? 'active' : ''}`}
                  onClick={() => set('gridType', g)}
                >
                  {g === 'oly-4' ? '4 ô ly' : '5 ô ly'}
                </button>
              ))}
            </div>
          </div>
        </div>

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

        <div className="two-col">
          <div>
            <div className="field-label">
              <span>Dòng tô / mẫu</span>
              <span className="field-val">{settings.linesPerSample}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={1}
              max={4}
              value={settings.linesPerSample}
              onChange={(e) => set('linesPerSample', Number(e.target.value))}
            />
          </div>
          <div>
            <div className="field-label">
              <span>Dòng trống</span>
              <span className="field-val">{settings.blankLinesAfter}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={0}
              max={3}
              value={settings.blankLinesAfter}
              onChange={(e) => set('blankLinesAfter', Number(e.target.value))}
            />
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.boldFirstSample}
            onChange={(e) => set('boldFirstSample', e.target.checked)}
          />
          Dòng mẫu đầu viết đậm
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.progressiveFade}
            onChange={(e) => set('progressiveFade', e.target.checked)}
          />
          Giảm dần độ đậm theo dòng
        </label>

        <ChuTronLiCard settings={settings} onChange={onChange} />
      </div>

      <div className="control-group">
        <div className="group-label">4. Tiêu đề, chân trang & chủ đề</div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showHeader}
            onChange={(e) => set('showHeader', e.target.checked)}
          />
          Hiện tiêu đề & dòng Họ tên / Lớp
        </label>
        {settings.showHeader && (
          <input
            type="text"
            className="text-input"
            value={settings.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Tiêu đề bài tập..."
          />
        )}
        <div>
          <div className="field-label">Chữ chân trang (xóa trống để ẩn)</div>
          <input
            type="text"
            className="text-input"
            value={settings.footerText}
            onChange={(e) => set('footerText', e.target.value)}
            placeholder="VD: Tên thầy cô / Tên trường hoặc để trống"
          />
        </div>
        <div>
          <div className="group-label" style={{ marginBottom: 4 }}>
            Trang trí cho bé — Chủ đề
          </div>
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
      </div>
    </>
  );
};
