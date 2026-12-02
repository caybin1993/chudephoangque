import React from 'react';
import {
  BlankPaperStyle,
  DecorationTheme,
  GiayOLySettings,
  GridType,
  LuyenChuDepSettings,
  PaperSizeId,
  StrokeId,
  TapToNetSettings,
  TapVietSettings,
  TiengAnhSettings,
  TraceStyle,
} from '../types';
import {
  FONT_OPTIONS,
  GRID_COLORS,
  INK_COLORS,
  LUYEN_CHU_DEP_PRESETS,
  STROKE_DEFINITIONS,
  TAP_TO_NET_TEXT_PRESETS,
  TAP_VIET_PRESETS,
  TIENG_ANH_PRESETS,
} from '../data/presets';
import { DECORATION_THEMES, ThemeCardIcon } from './Decorations';

const ThemePickerGrid: React.FC<{
  value: DecorationTheme;
  onChange: (theme: DecorationTheme) => void;
}> = ({ value, onChange }) => (
  <div className="theme-grid" role="radiogroup" aria-label="Chủ đề trang trí cho bé">
    {DECORATION_THEMES.map((t) => (
      <button
        key={t.id}
        type="button"
        className={`theme-card ${value === t.id ? 'active' : ''}`}
        onClick={() => onChange(t.id)}
      >
        <ThemeCardIcon theme={t.id} />
        <span>{t.label}</span>
      </button>
    ))}
  </div>
);

const TRACE_STYLES: { id: TraceStyle; label: string }[] = [
  { id: 'to-mo', label: 'Tô mờ' },
  { id: 'net-dut', label: 'Nét đứt' },
  { id: 'net-cham', label: 'Nét chấm' },
  { id: 'vien-rong', label: 'Viền rỗng' },
];

const PAPER_SIZE_OPTIONS: PaperSizeId[] = ['A4', 'A5', 'B5', 'Letter'];

export const ChuTronLiCard: React.FC<{
  settings: TapVietSettings;
  onChange: (next: TapVietSettings) => void;
}> = ({ settings, onChange }) => {
  const applyPreset = () => {
    const isFiveGrid = settings.gridType === 'oly-5';
    onChange({
      ...settings,
      fontId: settings.fontId.startsWith('hp001-')
        ? settings.fontId
        : isFiveGrid
        ? 'hp001-5-normal'
        : 'hp001-4-normal',
      gridType: isFiveGrid ? 'oly-5' : 'oly-4',
      letterHeightCells: 1,
      letterWidthMode: 'tron-li',
      verticalBoldEvery: isFiveGrid ? 5 : 4,
      snapVerticalMode: 'dau-mau',
    });
  };

  return (
    <div className="tron-li-card">
      <span className="tron-li-badge">MỚI</span>
      <div className="tron-li-title">CHỮ TRÒN LI (BÉ LỚP 1 HẠ CỠ)</div>

      <button type="button" className="tron-li-cta" onClick={applyPreset}>
        ✨ Dùng mẫu chữ tròn li lớp 1
      </button>

      <p className="tron-li-desc">
        Một chạm: cỡ 1 ly, chữ tròn, kẻ dọc đậm, mỗi mẫu bắt đầu tại đường dọc. Chỉ dùng với font
        HP001 trên vở 4 hoặc 5 ô ly.
      </p>

      <div className="tron-li-field">
        <div className="field-label">Độ rộng chữ</div>
        <div className="pill-group">
          <button
            type="button"
            className={`pill-btn pill-round ${settings.letterWidthMode === 'chuan' ? 'active' : ''}`}
            onClick={() => onChange({ ...settings, letterWidthMode: 'chuan' })}
          >
            Chuẩn
          </button>
          <button
            type="button"
            className={`pill-btn pill-round ${settings.letterWidthMode === 'tron-li' ? 'active' : ''}`}
            onClick={() => onChange({ ...settings, letterWidthMode: 'tron-li' })}
          >
            Tròn li
          </button>
        </div>
        <p className="tron-li-desc">
          Tròn li: chữ o rộng gần bằng cao (1 ô × 1 ô), dễ viết khi hạ cỡ.
        </p>
      </div>

      <div className="tron-li-field">
        <div className="field-label">Kẻ dọc đậm</div>
        <div className="pill-group">
          {(
            [
              [0, 'Không'],
              [4, 'Cứ 4 ô'],
              [5, 'Cứ 5 ô'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={`pill-btn pill-round ${settings.verticalBoldEvery === val ? 'active' : ''}`}
              onClick={() => onChange({ ...settings, verticalBoldEvery: val })}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="tron-li-field">
        <div className="field-label">Chữ bám đường dọc</div>
        <div className="pill-group">
          {(
            [
              ['khong', 'Không'],
              ['dau-mau', 'Đầu mẫu'],
              ['net-khuyet', 'Nét khuyết (thử nghiệm)'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={`pill-btn pill-round ${settings.snapVerticalMode === val ? 'active' : ''}`}
              onClick={() => onChange({ ...settings, snapVerticalMode: val })}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="tron-li-desc">
          Đầu mẫu: mỗi mẫu bắt đầu tại một đường dọc đậm. Nét khuyết: dịch mẫu để nét b, h, k, l
          hoặc g, y tựa vào đường dọc.
        </p>
      </div>
    </div>
  );
};

/* 1. TẬP VIẾT CHỮ PANEL */
export const TapVietControls: React.FC<{
  settings: TapVietSettings;
  onChange: (next: TapVietSettings) => void;
}> = ({ settings, onChange }) => {
  const set = <K extends keyof TapVietSettings>(k: K, v: TapVietSettings[K]) =>
    onChange({ ...settings, [k]: v });

  return (
    <>
      <div className="control-group">
        <div className="group-label">1. Nội dung tập viết</div>
        <div className="pill-group">
          {(
            [
              ['cau-tu', 'Câu / từ'],
              ['tho', 'Thơ'],
              ['doan-van', 'Đoạn văn'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pill-btn ${settings.mode === id ? 'active' : ''}`}
              onClick={() => set('mode', id)}
            >
              {label}
            </button>
          ))}
        </div>

        <textarea
          className="textarea-input"
          value={settings.text}
          onChange={(e) => set('text', e.target.value)}
          placeholder="Nhập chữ, tên bé hoặc câu (mỗi dòng một mẫu)..."
        />

        <div className="preset-row">
          {TAP_VIET_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="preset-chip"
              onClick={() => set('text', p.text)}
            >
              + {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">2. Nét chữ mẫu & kiểu tô</div>
        <div>
          <div className="field-label">Kiểu chữ</div>
          <select
            className="select-input"
            value={settings.fontId}
            onChange={(e) => set('fontId', e.target.value)}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label} — {f.note}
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
          <div className="pill-group" style={{ marginBottom: 6 }}>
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
          <input
            type="range"
            className="range-input"
            min={0.5}
            max={6}
            step={0.5}
            value={settings.wordSpacingCells}
            onChange={(e) => set('wordSpacingCells', Number(e.target.value))}
          />
        </div>

        <div>
          <div className="field-label">Kiểu nét tô</div>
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

        <div>
          <div className="field-label">
            <span>Độ đậm nét tô</span>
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
          <div className="field-label">Màu mực chữ</div>
          <div className="swatch-row">
            {INK_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                className={`swatch-btn ${settings.inkColor === c.hex ? 'active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => set('inkColor', c.hex)}
              />
            ))}
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.boldFirstSample}
            onChange={(e) => set('boldFirstSample', e.target.checked)}
          />
          Chữ mẫu đầu dòng viết đậm
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.progressiveFade}
            onChange={(e) => set('progressiveFade', e.target.checked)}
          />
          Giảm dần độ đậm để bé tự viết
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.repeatAcrossLine}
            onChange={(e) => set('repeatAcrossLine', e.target.checked)}
          />
          Lặp lại chữ cho đầy dòng
        </label>

        <div className="two-col">
          <div>
            <div className="field-label">
              <span>Số dòng mẫu</span>
              <span className="field-val">{settings.linesPerSample}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={1}
              max={6}
              value={settings.linesPerSample}
              onChange={(e) => set('linesPerSample', Number(e.target.value))}
            />
          </div>
          <div>
            <div className="field-label">
              <span>Dòng trống tự viết</span>
              <span className="field-val">{settings.blankLinesAfter}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={0}
              max={4}
              value={settings.blankLinesAfter}
              onChange={(e) => set('blankLinesAfter', Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">3. Ô ly & trang giấy</div>
        <div className="pill-group">
          {(
            [
              ['oly-4', '4 ô ly'],
              ['oly-5', '5 ô ly'],
              ['o-lon', 'Ô lớn'],
              ['dong-ke', 'Dòng kẻ'],
              ['trang', 'Trắng'],
            ] as [GridType, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pill-btn ${settings.gridType === id ? 'active' : ''}`}
              onClick={() => set('gridType', id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="two-col">
          <div>
            <div className="field-label">Cỡ ô ly (mm)</div>
            <div className="pill-group">
              {[2, 2.5, 3, 4].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`pill-btn ${settings.cellSizeMm === sz ? 'active' : ''}`}
                  onClick={() => set('cellSizeMm', sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="field-label">Cỡ chữ (ly)</div>
            <div className="pill-group">
              {[1, 2, 3, 4].map((h) => (
                <button
                  key={h}
                  type="button"
                  className={`pill-btn ${settings.letterHeightCells === h ? 'active' : ''}`}
                  onClick={() => set('letterHeightCells', h)}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="field-label">Màu đường kẻ ô ly</div>
          <div className="swatch-row">
            {GRID_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                className={`swatch-btn ${settings.gridColor === c.hex ? 'active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => set('gridColor', c.hex)}
              />
            ))}
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showGuideLines}
            onChange={(e) => set('showGuideLines', e.target.checked)}
          />
          Kẻ đường chân chữ & đường cao chữ
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showRedMargin}
            onChange={(e) => set('showRedMargin', e.target.checked)}
          />
          Kẻ lề đỏ bên trái như vở
        </label>

        <ChuTronLiCard settings={settings} onChange={onChange} />
      </div>

      <div className="control-group">
        <div className="group-label">4. Tiêu đề & in hàng loạt cho lớp</div>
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
            placeholder="Tiêu đề phiếu tập viết..."
          />
        )}

        <div>
          <div className="field-label">Chữ chân trang (xóa trống để ẩn)</div>
          <input
            type="text"
            className="text-input"
            value={settings.footerText}
            onChange={(e) => set('footerText', e.target.value)}
            placeholder="VD: Trường Tiểu học... hoặc để trống"
          />
        </div>

        <div>
          <div className="group-label" style={{ marginBottom: 4 }}>
            Trang trí cho bé — Chủ đề
          </div>
          <ThemePickerGrid value={settings.decoration} onChange={(t) => set('decoration', t)} />
        </div>

        <div>
          <div className="field-label">
            <span>Danh sách tên học sinh (tối đa 60 em)</span>
          </div>
          <textarea
            className="textarea-input"
            style={{ minHeight: 62 }}
            value={settings.studentNamesText}
            onChange={(e) => set('studentNamesText', e.target.value)}
            placeholder={'Mỗi dòng 1 tên để tạo phiếu riêng:\nNguyễn Minh Anh\nTrần Gia Bảo'}
          />
          <label className="checkbox-row" style={{ marginTop: 6 }}>
            <input
              type="checkbox"
              checked={settings.useStudentNameAsContent}
              onChange={(e) => set('useStudentNameAsContent', e.target.checked)}
            />
            Dùng chính tên từng học sinh làm chữ tập viết
          </label>
        </div>

        <div className="two-col">
          <div>
            <div className="field-label">Khổ giấy</div>
            <select
              className="select-input"
              value={settings.paperSize}
              onChange={(e) => set('paperSize', e.target.value as PaperSizeId)}
            >
              {PAPER_SIZE_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="field-label">Hướng giấy</div>
            <div className="pill-group">
              <button
                type="button"
                className={`pill-btn ${settings.orientation === 'portrait' ? 'active' : ''}`}
                onClick={() => set('orientation', 'portrait')}
              >
                Dọc
              </button>
              <button
                type="button"
                className={`pill-btn ${settings.orientation === 'landscape' ? 'active' : ''}`}
                onClick={() => set('orientation', 'landscape')}
              >
                Ngang
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

/* 2. GIẤY Ô LY PANEL */
const PAPER_STYLE_OPTIONS: { id: BlankPaperStyle; label: string }[] = [
  { id: 'oly-4', label: 'Vở 4 ô ly tiểu học' },
  { id: 'oly-5', label: 'Vở 5 ô ly tiểu học' },
  { id: 'lined', label: 'Dòng kẻ ngang (THCS/THPT)' },
  { id: 'grid', label: 'Ô vuông đơn (Grid / Toán)' },
  { id: 'dot', label: 'Giấy chấm bi (Dot Grid)' },
  { id: 'english-4', label: 'Kẻ ngang 4 dòng Tiếng Anh' },
  { id: 'calligraphy', label: 'Giấy kẻ nghiêng luyện chữ đẹp' },
  { id: 'hanzi-tian', label: 'Chữ Hán — Điền tự cách (田字格)' },
  { id: 'hanzi-mi', label: 'Chữ Hán — Mễ tự cách (米字格)' },
  { id: 'cornell', label: 'Giấy ghi chép Cornell' },
  { id: 'music', label: 'Giấy khuông nhạc (5 dòng)' },
  { id: 'blank', label: 'Giấy trắng đóng khung' },
];

export const GiayOLyControls: React.FC<{
  settings: GiayOLySettings;
  onChange: (next: GiayOLySettings) => void;
}> = ({ settings, onChange }) => {
  const set = <K extends keyof GiayOLySettings>(k: K, v: GiayOLySettings[K]) =>
    onChange({ ...settings, [k]: v });

  return (
    <>
      <div className="control-group">
        <div className="group-label">1. Loại giấy kẻ</div>
        <div className="pill-group">
          {(
            [
              ['oly-4', '4 ô ly'],
              ['oly-5', '5 ô ly'],
              ['lined', 'Kẻ ngang'],
              ['dot', 'Chấm bi'],
            ] as [BlankPaperStyle, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pill-btn ${settings.paperStyle === id ? 'active' : ''}`}
              onClick={() => set('paperStyle', id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div>
          <div className="field-label">Tất cả mẫu giấy (12 kiểu)</div>
          <select
            className="select-input"
            value={settings.paperStyle}
            onChange={(e) => set('paperStyle', e.target.value as BlankPaperStyle)}
          >
            {PAPER_STYLE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">2. Ô & nét kẻ</div>
        <div>
          <div className="field-label">
            <span>Cỡ ô / khoảng cách dòng</span>
            <span className="field-val">{settings.cellSizeMm} mm</span>
          </div>
          <div className="pill-group">
            {[2, 2.5, 3, 4, 5, 6, 8].map((sz) => (
              <button
                key={sz}
                type="button"
                className={`pill-btn ${settings.cellSizeMm === sz ? 'active' : ''}`}
                onClick={() => set('cellSizeMm', sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {settings.paperStyle === 'calligraphy' && (
          <div>
            <div className="field-label">Góc nghiêng đường dẫn</div>
            <div className="pill-group">
              {[15, 20, 25].map((ang) => (
                <button
                  key={ang}
                  type="button"
                  className={`pill-btn ${settings.slantAngle === ang ? 'active' : ''}`}
                  onClick={() => set('slantAngle', ang)}
                >
                  {ang}°
                </button>
              ))}
            </div>
          </div>
        )}

        {settings.paperStyle === 'grid' && (
          <div>
            <div className="field-label">Đường kẻ đậm cách nhịp</div>
            <div className="pill-group">
              {[0, 2, 4, 5, 10].map((iv) => (
                <button
                  key={iv}
                  type="button"
                  className={`pill-btn ${settings.boldInterval === iv ? 'active' : ''}`}
                  onClick={() => set('boldInterval', iv)}
                >
                  {iv === 0 ? 'Không' : `${iv} ô`}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="field-label">Màu nét kẻ</div>
          <div className="swatch-row">
            {GRID_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                className={`swatch-btn ${settings.lineColor === c.hex ? 'active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => set('lineColor', c.hex)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="field-label">
            <span>Độ đậm nét kẻ</span>
            <span className="field-val">{settings.lineOpacity}%</span>
          </div>
          <input
            type="range"
            className="range-input"
            min={15}
            max={95}
            value={settings.lineOpacity}
            onChange={(e) => set('lineOpacity', Number(e.target.value))}
          />
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showRedMargin}
            onChange={(e) => set('showRedMargin', e.target.checked)}
          />
          Kẻ lề đỏ bên trái như vở
        </label>
      </div>

      <div className="control-group">
        <div className="group-label">3. Khổ giấy, số trang & tiêu đề</div>
        <div className="two-col">
          <div>
            <div className="field-label">Khổ giấy</div>
            <select
              className="select-input"
              value={settings.paperSize}
              onChange={(e) => set('paperSize', e.target.value as PaperSizeId)}
            >
              {PAPER_SIZE_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="field-label">Hướng giấy</div>
            <div className="pill-group">
              <button
                type="button"
                className={`pill-btn ${settings.orientation === 'portrait' ? 'active' : ''}`}
                onClick={() => set('orientation', 'portrait')}
              >
                Dọc
              </button>
              <button
                type="button"
                className={`pill-btn ${settings.orientation === 'landscape' ? 'active' : ''}`}
                onClick={() => set('orientation', 'landscape')}
              >
                Ngang
              </button>
            </div>
          </div>
        </div>

        <div className="two-col">
          <div>
            <div className="field-label">
              <span>Lề giấy</span>
              <span className="field-val">{settings.marginMm} mm</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={6}
              max={24}
              value={settings.marginMm}
              onChange={(e) => set('marginMm', Number(e.target.value))}
            />
          </div>
          <div>
            <div className="field-label">
              <span>Số trang in</span>
              <span className="field-val">{settings.pageCount}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={1}
              max={20}
              value={settings.pageCount}
              onChange={(e) => set('pageCount', Number(e.target.value))}
            />
          </div>
        </div>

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
            placeholder="Tiêu đề trang giấy..."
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
          <div className="field-label">Chữ mờ nền (Watermark — tùy chọn)</div>
          <input
            type="text"
            className="text-input"
            value={settings.watermark}
            onChange={(e) => set('watermark', e.target.value)}
            placeholder="VD: Trường Tiểu học Hoa Sen"
          />
        </div>
      </div>
    </>
  );
};

/* 3. TẬP TÔ NÉT CƠ BẢN, CHỮ CÁI & CHỮ SỐ PANEL (hoclieu.app style) */
const TAP_TO_NET_COLORS = [
  { id: 'slate', label: 'Xám đen', hex: '#1f2937' },
  { id: 'blue', label: 'Xanh dương', hex: '#2f6fed' },
  { id: 'red', label: 'Đỏ', hex: '#e0453a' },
  { id: 'green', label: 'Xanh lá', hex: '#16a34a' },
];

export const TapToNetControls: React.FC<{
  settings: TapToNetSettings;
  onChange: (next: TapToNetSettings) => void;
}> = ({ settings, onChange }) => {
  const set = <K extends keyof TapToNetSettings>(k: K, v: TapToNetSettings[K]) =>
    onChange({ ...settings, [k]: v });

  const toggleStroke = (id: StrokeId) => {
    const exists = settings.selectedStrokes.includes(id);
    set(
      'selectedStrokes',
      exists
        ? settings.selectedStrokes.filter((s) => s !== id)
        : [...settings.selectedStrokes, id]
    );
  };

  const basicStrokes = STROKE_DEFINITIONS.filter((s) => s.group === 'Nét cơ bản');
  const shapeStrokes = STROKE_DEFINITIONS.filter((s) => s.group === 'Hình và nét tập vẽ');

  return (
    <>
      <div className="control-group">
        <div className="group-label">1. Nội dung — Tập tô gì?</div>
        <div className="pill-group">
          <button
            type="button"
            className={`pill-btn ${settings.contentMode === 'chu-so' ? 'active' : ''}`}
            onClick={() => set('contentMode', 'chu-so')}
          >
            Chữ cái và số
          </button>
          <button
            type="button"
            className={`pill-btn ${settings.contentMode === 'net-hinh' ? 'active' : ''}`}
            onClick={() => set('contentMode', 'net-hinh')}
          >
            Nét cơ bản, hình
          </button>
        </div>

        {settings.contentMode === 'chu-so' ? (
          <>
            <div className="preset-row">
              {TAP_TO_NET_TEXT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="preset-chip"
                  onClick={() => set('text', p.text)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div>
              <div className="field-label">Chữ hoặc số cần tô</div>
              <textarea
                className="textarea-input"
                value={settings.text}
                onChange={(e) => set('text', e.target.value)}
                placeholder={'Mỗi dòng là một mẫu.\nVD:\na\nă\nâ\nb\nc'}
              />
              <p className="tron-li-desc" style={{ marginTop: 4 }}>
                Mỗi dòng là một mẫu. Gõ nhiều chữ liền nhau (ví dụ ba, 12) thì tô cả cụm.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="preset-row">
              <button
                type="button"
                className="preset-chip"
                onClick={() =>
                  set(
                    'selectedStrokes',
                    STROKE_DEFINITIONS.map((s) => s.id)
                  )
                }
              >
                Chọn tất cả (17)
              </button>
              <button
                type="button"
                className="preset-chip"
                onClick={() => set('selectedStrokes', [])}
              >
                Bỏ chọn
              </button>
            </div>

            <div>
              <div className="field-label">Nét cơ bản ({basicStrokes.length} nét)</div>
              <div className="two-col" style={{ gap: 6 }}>
                {basicStrokes.map((st) => (
                  <label key={st.id} className="checkbox-row" style={{ fontSize: 12.5 }}>
                    <input
                      type="checkbox"
                      checked={settings.selectedStrokes.includes(st.id)}
                      onChange={() => toggleStroke(st.id)}
                    />
                    {st.label}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="field-label">Hình và nét tập vẽ ({shapeStrokes.length} mẫu)</div>
              <div className="two-col" style={{ gap: 6 }}>
                {shapeStrokes.map((st) => (
                  <label key={st.id} className="checkbox-row" style={{ fontSize: 12.5 }}>
                    <input
                      type="checkbox"
                      checked={settings.selectedStrokes.includes(st.id)}
                      onChange={() => toggleStroke(st.id)}
                    />
                    {st.label}
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        <div>
          <div className="field-label">Cỡ chữ (chiều cao chữ thường)</div>
          <div className="pill-group">
            {[1.5, 2, 3].map((h) => (
              <button
                key={h}
                type="button"
                className={`pill-btn ${settings.strokeHeightCells === h ? 'active' : ''}`}
                onClick={() => set('strokeHeightCells', h)}
              >
                {String(h).replace('.', ',')} ô
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">2. Nét tô & thứ tự nét</div>
        <div className="pill-group">
          {(
            [
              ['net-dut', 'Nét đứt'],
              ['net-cham', 'Nét chấm'],
              ['to-mo', 'Nét liền mờ'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`pill-btn ${settings.traceStyle === id ? 'active' : ''}`}
              onClick={() => set('traceStyle', id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div>
          <div className="field-label">
            <span>Độ mờ của nét</span>
            <span className="field-val">{settings.traceOpacity}%</span>
          </div>
          <input
            type="range"
            className="range-input"
            min={10}
            max={85}
            value={settings.traceOpacity}
            onChange={(e) => set('traceOpacity', Number(e.target.value))}
          />
        </div>

        <div>
          <div className="field-label">Màu nét</div>
          <div className="swatch-row">
            {TAP_TO_NET_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                className={`swatch-btn ${settings.inkColor === c.hex ? 'active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => set('inkColor', c.hex)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="field-label">Số thứ tự nét và mũi tên</div>
          <div className="pill-group">
            {(
              [
                ['first', 'Chữ đầu dòng'],
                ['all', 'Mọi chữ'],
                ['none', 'Không hiện'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`pill-btn ${settings.showArrows === id ? 'active' : ''}`}
                onClick={() => set('showArrows', id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.boldFirstSample}
            onChange={(e) => set('boldFirstSample', e.target.checked)}
          />
          Chữ mẫu đầu dòng vẽ liền nét
        </label>
      </div>

      <div className="control-group">
        <div className="group-label">3. Dòng và giấy</div>
        <div className="two-col">
          <div>
            <div className="field-label">
              <span>Số dòng / mẫu</span>
              <span className="field-val">{settings.rowsPerStroke}</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={1}
              max={6}
              value={settings.rowsPerStroke}
              onChange={(e) => set('rowsPerStroke', Number(e.target.value))}
            />
          </div>
          <div>
            <div className="field-label">Loại giấy</div>
            <div className="pill-group">
              {(
                [
                  ['o-ly', 'Ô ly'],
                  ['dong-ke', 'Dòng kẻ'],
                  ['giay-trang', 'Trắng'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`pill-btn ${settings.paperType === id ? 'active' : ''}`}
                  onClick={() => set('paperType', id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="field-label">Kích thước ô ly (mm)</div>
          <div className="pill-group">
            {[4, 5, 6, 8].map((sz) => (
              <button
                key={sz}
                type="button"
                className={`pill-btn ${settings.cellSizeMm === sz ? 'active' : ''}`}
                onClick={() => set('cellSizeMm', sz)}
              >
                {sz} mm
              </button>
            ))}
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showGuideLines}
            onChange={(e) => set('showGuideLines', e.target.checked)}
          />
          Kẻ đường chân chữ và đường cao chữ
        </label>
      </div>

      <div className="control-group">
        <div className="group-label">4. Tiêu đề, tên bé & trang trí</div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showHeader}
            onChange={(e) => set('showHeader', e.target.checked)}
          />
          Thêm dòng Họ và tên / Lớp
        </label>
        {settings.showHeader && (
          <input
            type="text"
            className="text-input"
            value={settings.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Tiêu đề phiếu (có thể để trống)..."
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
        <textarea
          className="textarea-input"
          style={{ minHeight: 58 }}
          value={settings.studentNamesText}
          onChange={(e) => set('studentNamesText', e.target.value)}
          placeholder="Danh sách tên học sinh (mỗi dòng 1 bé, tối đa 60 bé)..."
        />
        <div>
          <div className="group-label" style={{ marginBottom: 4 }}>
            Trang trí cho bé — Chủ đề
          </div>
          <ThemePickerGrid value={settings.decoration} onChange={(t) => set('decoration', t)} />
        </div>
      </div>
    </>
  );
};

/* 4. LUYỆN CHỮ ĐẸP & CHỮ NGHIÊNG PANEL */
export const LuyenChuDepControls: React.FC<{
  settings: LuyenChuDepSettings;
  onChange: (next: LuyenChuDepSettings) => void;
}> = ({ settings, onChange }) => {
  const set = <K extends keyof LuyenChuDepSettings>(k: K, v: LuyenChuDepSettings[K]) =>
    onChange({ ...settings, [k]: v });

  const DEFAULT_TEXTS: Record<LuyenChuDepSettings['mode'], string> = {
    'chu-nghieng': 'Học sinh chăm chỉ\nViết chữ đẹp mỗi ngày',
    'chep-doan':
      'Hôm nay em đi học. Trời nắng đẹp, mẹ dắt em đến trường. Em chào cô giáo và các bạn.',
    'ren-toc-do':
      'Hôm nay em đi học. Trời nắng đẹp, mẹ dắt em đến trường. Em chào cô giáo và các bạn. Buổi sáng, sân trường đầy tiếng cười.',
  };

  const DEFAULT_TITLES: Record<LuyenChuDepSettings['mode'], string> = {
    'chu-nghieng': 'PHIẾU LUYỆN CHỮ NGHIÊNG',
    'chep-doan': 'PHIẾU CHÉP ĐOẠN VĂN',
    'ren-toc-do': 'PHIẾU RÈN TỐC ĐỘ VIẾT',
  };

  const MODE_HINTS: Record<LuyenChuDepSettings['mode'], string> = {
    'chu-nghieng':
      'Mỗi dòng là một mẫu: một hàng chữ đậm, một hàng chữ mờ để bé tô theo và một hàng trống tự viết.',
    'chep-doan':
      'Gõ cả đoạn: có chữ mẫu, bên dưới là hàng trống để bé chép lại. Dòng đầu mỗi đoạn tự thụt vào.',
    'ren-toc-do':
      'Giống bài chép đoạn, thêm bảng theo dõi 5 lần viết để bé ghi thời gian và số chữ mỗi phút.',
  };

  const handleModeChange = (nextMode: LuyenChuDepSettings['mode']) => {
    const isUsingDefaultText = Object.values(DEFAULT_TEXTS).includes(settings.text.trim());
    const isUsingDefaultTitle = Object.values(DEFAULT_TITLES).includes(settings.title.trim());
    onChange({
      ...settings,
      mode: nextMode,
      text: isUsingDefaultText ? DEFAULT_TEXTS[nextMode] : settings.text,
      title: isUsingDefaultTitle ? DEFAULT_TITLES[nextMode] : settings.title,
    });
  };

  return (
    <>
      <div className="control-group">
        <div className="group-label">1. Nội dung</div>
        <div>
          <div className="field-label">Dạng bài</div>
          <div className="pill-group">
            {(
              [
                ['chu-nghieng', 'Chữ nghiêng'],
                ['chep-doan', 'Chép đoạn'],
                ['ren-toc-do', 'Rèn tốc độ'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`pill-btn ${settings.mode === id ? 'active' : ''}`}
                onClick={() => handleModeChange(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 6, lineHeight: 1.45 }}>
            {MODE_HINTS[settings.mode]}
          </div>
        </div>

        <div>
          <div className="field-label">
            {settings.mode === 'chu-nghieng' ? 'Chữ cần luyện' : 'Đoạn văn cần chép'}
          </div>
          <textarea
            className="textarea-input"
            rows={4}
            value={settings.text}
            onChange={(e) => set('text', e.target.value)}
            placeholder={
              settings.mode === 'chu-nghieng'
                ? 'Mỗi dòng là một mẫu...'
                : 'Nhập đoạn văn. Để 1 dòng trống để sang đoạn mới...'
            }
          />
        </div>

        <div className="preset-row">
          {LUYEN_CHU_DEP_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="preset-chip"
              onClick={() => set('text', p.text)}
            >
              + {p.label}
            </button>
          ))}
        </div>

        <div>
          <div className="field-label">Font chữ</div>
          <select
            className="select-input"
            value={settings.fontId}
            onChange={(e) => set('fontId', e.target.value)}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label} — {f.note}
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
          <div className="pill-group" style={{ marginBottom: 6 }}>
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
          <input
            type="range"
            className="range-input"
            min={0.5}
            max={6}
            step={0.5}
            value={settings.wordSpacingCells}
            onChange={(e) => set('wordSpacingCells', Number(e.target.value))}
          />
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">2. Độ nghiêng và giấy</div>
        <div>
          <div className="field-label">Góc nghiêng</div>
          <div className="pill-group">
            {[15, 20, 25, 0].map((ang) => (
              <button
                key={ang}
                type="button"
                className={`pill-btn ${settings.slantAngle === ang ? 'active' : ''}`}
                onClick={() => set('slantAngle', ang)}
              >
                {ang === 0 ? 'Thẳng' : `${ang}°`}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 5, lineHeight: 1.45 }}>
            Khoảng 15° đến 25° so với phương thẳng đứng giúp nét chữ mềm mại và đều nhau.
          </div>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showSlantGuides}
            onChange={(e) => set('showSlantGuides', e.target.checked)}
          />
          Hiện đường kẻ nghiêng để căn chữ
        </label>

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
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 5, lineHeight: 1.45 }}>
            Vở 4 ô ly: chữ thường cao 1 ô, đường đậm mỗi 4 ô. Vở 5 ô ly: chữ cao 2 ô, đường đậm mỗi
            5 ô.
          </div>
        </div>

        <div>
          <div className="field-label">Kích thước ô ly</div>
          <div className="pill-group">
            {[2, 3, 4, 5, 6, 8].map((sz) => (
              <button
                key={sz}
                type="button"
                className={`pill-btn ${settings.cellSizeMm === sz ? 'active' : ''}`}
                onClick={() => set('cellSizeMm', sz)}
              >
                {sz} mm
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="field-label">Màu mực chữ</div>
          <div className="swatch-row">
            {INK_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                className={`swatch-btn ${settings.inkColor === c.hex ? 'active' : ''}`}
                style={{ backgroundColor: c.hex }}
                onClick={() => set('inkColor', c.hex)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">3. Tiêu đề</div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showHeader}
            onChange={(e) => set('showHeader', e.target.checked)}
          />
          Thêm dòng Họ và tên / Lớp
        </label>
        {settings.showHeader && (
          <input
            type="text"
            className="text-input"
            value={settings.title}
            onChange={(e) => set('title', e.target.value)}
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
      </div>
    </>
  );
};

/* 5. TIẾNG ANH 4 DÒNG PANEL */
export const TiengAnhControls: React.FC<{
  settings: TiengAnhSettings;
  onChange: (next: TiengAnhSettings) => void;
}> = ({ settings, onChange }) => {
  const set = <K extends keyof TiengAnhSettings>(k: K, v: TiengAnhSettings[K]) =>
    onChange({ ...settings, [k]: v });

  return (
    <>
      <div className="control-group">
        <div className="group-label">1. Từ vựng / câu Tiếng Anh</div>
        <textarea
          className="textarea-input"
          value={settings.text}
          onChange={(e) => set('text', e.target.value)}
          placeholder="Nhập từ vựng hoặc câu Tiếng Anh..."
        />
        <div className="preset-row">
          {TIENG_ANH_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="preset-chip"
              onClick={() => set('text', p.text)}
            >
              + {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <div className="group-label">2. Cỡ dòng 4 đường & kiểu tô</div>
        <div>
          <div className="field-label">Khoảng cách đường kẻ (mm)</div>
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

        <div>
          <div className="field-label">Kiểu chữ</div>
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

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.boldFirstSample}
            onChange={(e) => set('boldFirstSample', e.target.checked)}
          />
          Từ mẫu đầu dòng viết đậm
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.progressiveFade}
            onChange={(e) => set('progressiveFade', e.target.checked)}
          />
          Giảm dần độ đậm theo dòng
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.repeatAcrossLine}
            onChange={(e) => set('repeatAcrossLine', e.target.checked)}
          />
          Lặp lại từ cho đầy dòng
        </label>
      </div>

      <div className="control-group">
        <div className="group-label">3. Tiêu đề & danh sách lớp</div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={settings.showHeader}
            onChange={(e) => set('showHeader', e.target.checked)}
          />
          Hiện tiêu đề & dòng Name / Class
        </label>
        {settings.showHeader && (
          <input
            type="text"
            className="text-input"
            value={settings.title}
            onChange={(e) => set('title', e.target.value)}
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
        <textarea
          className="textarea-input"
          style={{ minHeight: 58 }}
          value={settings.studentNamesText}
          onChange={(e) => set('studentNamesText', e.target.value)}
          placeholder="Danh sách tên học sinh (mỗi dòng 1 em)..."
        />
        <div>
          <div className="group-label" style={{ marginBottom: 4 }}>
            Trang trí cho bé — Chủ đề
          </div>
          <ThemePickerGrid value={settings.decoration} onChange={(t) => set('decoration', t)} />
        </div>
      </div>
    </>
  );
};
