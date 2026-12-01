import { jsPDF } from 'jspdf';
import { Orientation, PAPER_SIZES, PaperSizeId } from '../types';
import { FONT_OPTIONS } from '../data/presets';

const fontDataUriCache = new Map<string, string>();

async function loadFontBase64Css(svgMarkup: string): Promise<string> {
  const needed = FONT_OPTIONS.filter(
    (f) => f.cssName && f.ttfUrl && svgMarkup.includes(f.cssName)
  );
  if (needed.length === 0) return '';

  const rules: string[] = [];
  for (const font of needed) {
    if (!font.ttfUrl || !font.cssName) continue;
    let dataUri = fontDataUriCache.get(font.ttfUrl);
    if (!dataUri) {
      const res = await fetch(font.ttfUrl);
      const buf = await res.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let binary = '';
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      dataUri = `data:font/truetype;base64,${btoa(binary)}`;
      fontDataUriCache.set(font.ttfUrl, dataUri);
    }
    rules.push(
      `@font-face { font-family: '${font.cssName}'; src: url('${dataUri}') format('truetype'); font-weight: 400; font-style: normal; }`
    );
  }
  return rules.join('\n');
}

/**
 * Renders one or more SVG DOM nodes to high-DPI PNG data URLs and packs them
 * into a crisp, exact-millimeter multi-page PDF file.
 */
async function svgElementToPng(
  svgEl: SVGSVGElement,
  widthMm: number,
  heightMm: number,
  dpi = 220
): Promise<string> {
  const pxPerMm = dpi / 25.4;
  const pxW = Math.round(widthMm * pxPerMm);
  const pxH = Math.round(heightMm * pxPerMm);

  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.querySelectorAll('.no-print').forEach((el) => el.remove());
  clone.setAttribute('width', `${pxW}`);
  clone.setAttribute('height', `${pxH}`);

  const serializer = new XMLSerializer();
  const initialMarkup = serializer.serializeToString(clone);
  const embeddedFontCss = await loadFontBase64Css(initialMarkup);
  if (embeddedFontCss) {
    const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    styleEl.textContent = embeddedFontCss;
    clone.insertBefore(styleEl, clone.firstChild);
  }

  const svgStr = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = pxW;
      canvas.height = pxH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas 2D context unavailable'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, pxW, pxH);
      ctx.drawImage(img, 0, 0, pxW, pxH);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png', 1.0));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export async function exportSvgsToPdf(opts: {
  svgElements: SVGSVGElement[];
  paperSize: PaperSizeId;
  orientation: Orientation;
  filename: string;
}) {
  const { svgElements, paperSize, orientation, filename } = opts;
  if (svgElements.length === 0) return;

  const base = PAPER_SIZES[paperSize];
  const widthMm = orientation === 'landscape' ? base.height : base.width;
  const heightMm = orientation === 'landscape' ? base.width : base.height;

  const pdf = new jsPDF({
    orientation: orientation === 'landscape' ? 'l' : 'p',
    unit: 'mm',
    format: [widthMm, heightMm],
    compress: true,
  });

  for (let i = 0; i < svgElements.length; i++) {
    if (i > 0) {
      pdf.addPage([widthMm, heightMm], orientation === 'landscape' ? 'l' : 'p');
    }
    const pngData = await svgElementToPng(svgElements[i], widthMm, heightMm);
    pdf.addImage(pngData, 'PNG', 0, 0, widthMm, heightMm, undefined, 'FAST');
  }

  pdf.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
}

export function triggerNativePrint(paperSize: PaperSizeId, orientation: Orientation) {
  const base = PAPER_SIZES[paperSize];
  const w = orientation === 'landscape' ? base.height : base.width;
  const h = orientation === 'landscape' ? base.width : base.height;

  let styleEl = document.getElementById('dynamic-page-size-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'dynamic-page-size-style';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `@page { size: ${w}mm ${h}mm; margin: 0; }`;
  window.print();
}
