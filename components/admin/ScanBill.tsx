'use client';

import { useRef, useState } from 'react';
import { Camera, Upload, ScanLine, Loader2, FileCheck2, RefreshCw, AlertCircle } from 'lucide-react';
import { scanBill, ParsedBill } from '@/lib/ocr';
import { formatCurrency } from '@/lib/format';
import { PrimaryButton, GhostButton, Field, inputCls, cx } from './ui';
import type { BillPrefill } from './Billbook';

type Phase = 'idle' | 'scanning' | 'done' | 'error';

export default function ScanBill({ onCreateBill }: { onCreateBill: (prefill: BillPrefill) => void }) {
  const [image, setImage] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedBill>({});
  const [rawText, setRawText] = useState('');
  const [showRaw, setShowRaw] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onPick = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const dataUrl = await downscale(await fileToDataUrl(file));
      setImage(dataUrl);
      setPhase('idle');
      setParsed({});
      setRawText('');
    } catch {
      setError('Could not read that image. Try another file.');
    }
  };

  const runScan = async () => {
    if (!image) return;
    setPhase('scanning');
    setProgress(0);
    setError(null);
    try {
      const { text, parsed } = await scanBill(image, setProgress);
      setRawText(text);
      setParsed(parsed);
      setPhase('done');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Scan failed');
      setPhase('error');
    }
  };

  const reset = () => {
    setImage(null);
    setPhase('idle');
    setParsed({});
    setRawText('');
    setError(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const createBill = () => {
    if (!image) return;
    onCreateBill({
      image,
      billNo: parsed.billNo,
      date: parsed.date,
      partyName: parsed.partyName,
      partyGstin: parsed.gstin,
      total: parsed.total,
    });
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          Scan a bill <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">Beta</span>
        </h2>
        <p className="text-sm text-gray-500">
          Take a photo or upload an image of a bill. We&apos;ll read what we can and pre-fill a new bill for you to verify.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: image + controls */}
        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => onPick(e.target.files?.[0])}
          />

          {!image ? (
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full aspect-[4/3] border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors"
            >
              <Camera className="w-12 h-12 mb-3" />
              <span className="font-medium">Tap to take a photo or upload</span>
              <span className="text-xs mt-1">JPG / PNG · a sharp, flat, well-lit photo scans best</span>
            </button>
          ) : (
            <div className="space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="Bill to scan" className="w-full rounded-2xl border border-gray-200 max-h-[380px] object-contain bg-gray-50" />
              <div className="flex gap-2">
                <GhostButton onClick={() => fileRef.current?.click()}>
                  <Upload className="w-4 h-4" /> Replace
                </GhostButton>
                <GhostButton onClick={reset} danger>
                  <RefreshCw className="w-4 h-4" /> Clear
                </GhostButton>
                {phase !== 'done' && (
                  <PrimaryButton onClick={runScan} disabled={phase === 'scanning'} className="ml-auto">
                    {phase === 'scanning' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Reading… {progress}%
                      </>
                    ) : (
                      <>
                        <ScanLine className="w-4 h-4" /> Scan image
                      </>
                    )}
                  </PrimaryButton>
                )}
              </div>
              {phase === 'scanning' && (
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary-600 to-accent-500 transition-all" style={{ width: `${progress}%` }} />
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="mt-3 flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <p className="mt-3 text-xs text-gray-400">
            The OCR engine loads once from a public CDN (needs internet the first time). Images are processed in your browser —
            nothing is uploaded to us.
          </p>
        </div>

        {/* Right: parsed results */}
        <div>
          {phase === 'done' ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4 text-success-600">
                <FileCheck2 className="w-5 h-5" />
                <span className="font-medium">Here&apos;s what we read — edit anything before creating the bill.</span>
              </div>
              <div className="space-y-3">
                <Field label="Bill / Invoice no.">
                  <input value={parsed.billNo || ''} onChange={(e) => setParsed((p) => ({ ...p, billNo: e.target.value }))} className={inputCls} />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Date">
                    <input type="date" value={parsed.date || ''} onChange={(e) => setParsed((p) => ({ ...p, date: e.target.value }))} className={inputCls} />
                  </Field>
                  <Field label="Total">
                    <input
                      inputMode="decimal"
                      value={parsed.total != null ? String(parsed.total) : ''}
                      onChange={(e) => setParsed((p) => ({ ...p, total: e.target.value ? Number(e.target.value) : undefined }))}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field label="Party name">
                  <input value={parsed.partyName || ''} onChange={(e) => setParsed((p) => ({ ...p, partyName: e.target.value }))} className={inputCls} />
                </Field>
                <Field label="GSTIN">
                  <input value={parsed.gstin || ''} onChange={(e) => setParsed((p) => ({ ...p, gstin: e.target.value }))} className={cx(inputCls, 'font-mono')} />
                </Field>
              </div>

              {parsed.total != null && (
                <div className="mt-4 flex items-center justify-between bg-primary-50 rounded-lg px-4 py-2.5">
                  <span className="text-sm text-gray-600">Detected total</span>
                  <span className="font-semibold text-primary-700">{formatCurrency(parsed.total)}</span>
                </div>
              )}

              <div className="mt-5">
                <PrimaryButton onClick={createBill} className="w-full">
                  <FileCheck2 className="w-4 h-4" /> Create bill from this scan
                </PrimaryButton>
              </div>

              <button onClick={() => setShowRaw((s) => !s)} className="mt-4 text-xs text-gray-400 hover:text-gray-600">
                {showRaw ? 'Hide' : 'Show'} raw scanned text
              </button>
              {showRaw && (
                <pre className="mt-2 text-[11px] text-gray-500 bg-gray-50 border border-gray-200 rounded-lg p-3 max-h-48 overflow-auto whitespace-pre-wrap">
                  {rawText || '(no text detected)'}
                </pre>
              )}
            </div>
          ) : (
            <div className="h-full min-h-[280px] border border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-center text-gray-400 p-6">
              <ScanLine className="w-10 h-10 mb-3" />
              <p className="text-sm max-w-xs">
                Scanned details will appear here. You can correct them, then create a bill in one tap — the photo is attached for your
                records.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('read failed'));
    reader.readAsDataURL(file);
  });
}

/** Shrink large photos so they fit comfortably in local storage. */
function downscale(dataUrl: string, maxDim = 1400, quality = 0.7): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      if (scale >= 1) {
        resolve(dataUrl);
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
