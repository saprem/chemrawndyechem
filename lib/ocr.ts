/**
 * Best-effort bill scanning via OCR.
 *
 * Tesseract.js is loaded from a public CDN the first time the Scan tab is used,
 * so it adds ZERO weight to the normal site bundle and needs no npm install.
 * Requires an internet connection the first time (the engine + language data
 * are cached by the browser afterwards). This is intentionally a "beta helper":
 * it pre-fills what it can read, and you confirm/correct before saving.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';

let loader: Promise<any> | null = null;

function loadTesseract(): Promise<any> {
  if (typeof window === 'undefined') return Promise.reject(new Error('OCR only runs in the browser'));
  if ((window as any).Tesseract) return Promise.resolve((window as any).Tesseract);
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = CDN;
    script.async = true;
    script.onload = () => {
      const T = (window as any).Tesseract;
      if (T) resolve(T);
      else reject(new Error('Tesseract failed to initialise'));
    };
    script.onerror = () => reject(new Error('Could not load the OCR engine (check your internet connection)'));
    document.body.appendChild(script);
  });
  return loader;
}

export interface OcrResult {
  text: string;
  parsed: ParsedBill;
}

export interface ParsedBill {
  billNo?: string;
  date?: string; // ISO yyyy-mm-dd
  partyName?: string;
  gstin?: string;
  total?: number;
}

export async function scanBill(
  image: File | Blob | string,
  onProgress?: (pct: number) => void
): Promise<OcrResult> {
  const Tesseract = await loadTesseract();
  const { data } = await Tesseract.recognize(image, 'eng', {
    logger: (m: any) => {
      if (m.status === 'recognizing text' && onProgress) onProgress(Math.round((m.progress || 0) * 100));
    },
  });
  const text: string = data?.text || '';
  return { text, parsed: parseBillText(text) };
}

/** Heuristic extraction of common invoice fields from raw OCR text. */
export function parseBillText(text: string): ParsedBill {
  const result: ParsedBill = {};
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  // GSTIN (Indian 15-char format)
  const gstin = text.match(/\b(\d{2}[A-Z]{5}\d{4}[A-Z]\d[A-Z\d]Z[A-Z\d])\b/);
  if (gstin) result.gstin = gstin[1];

  // Invoice / bill number
  const billNo = text.match(/(?:invoice|bill|inv)\.?\s*(?:no\.?|number|#)?\s*[:\-]?\s*([A-Za-z0-9][A-Za-z0-9\-\/]{1,20})/i);
  if (billNo) result.billNo = billNo[1].replace(/[.,;]+$/, '');

  // Date — try dd/mm/yyyy, dd-mm-yyyy, yyyy-mm-dd
  const date = text.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/) || text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (date) {
    result.date = normaliseDate(date[0]);
  }

  // Total — prefer "grand total"; else the largest money-like figure
  const grand = text.match(/grand\s*total\s*[:\-]?\s*(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d{1,2})?)/i);
  if (grand) {
    result.total = toNumber(grand[1]);
  } else {
    const totals = [...text.matchAll(/(?:total|amount)\s*[:\-]?\s*(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d{1,2})?)/gi)]
      .map((m) => toNumber(m[1]))
      .filter((n) => n > 0);
    if (totals.length) result.total = Math.max(...totals);
  }

  // Party — look for a "M/s" line, a "To:" line, else the first plausible line
  const ms = lines.find((l) => /^m\/s[.:\s]/i.test(l));
  const to = lines.find((l) => /^(to|billed to|party)\s*[:\-]/i.test(l));
  if (ms) result.partyName = ms.replace(/^m\/s[.:\s]+/i, '').trim();
  else if (to) result.partyName = to.replace(/^(to|billed to|party)\s*[:\-]\s*/i, '').trim();

  return result;
}

function toNumber(s: string): number {
  const n = parseFloat(s.replace(/,/g, ''));
  return isNaN(n) ? 0 : n;
}

function normaliseDate(raw: string): string | undefined {
  const dmy = raw.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
  if (dmy) {
    let [, d, m, y] = dmy;
    if (y.length === 2) y = '20' + y;
    const dd = d.padStart(2, '0');
    const mm = m.padStart(2, '0');
    if (Number(mm) > 12) return undefined; // ambiguous / invalid
    return `${y}-${mm}-${dd}`;
  }
  const ymd = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (ymd) return raw;
  return undefined;
}
