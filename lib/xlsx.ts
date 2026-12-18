/**
 * Minimal, dependency-free .xlsx writer.
 *
 * Produces a valid OpenXML spreadsheet (a ZIP of XML parts, stored without
 * compression) with one or more sheets, a bold header row and plain
 * number/string cells. This avoids pulling in a third-party library while
 * still giving real .xlsx files that open in Excel, Google Sheets and
 * LibreOffice. For anything the writer can't express, use the CSV helper.
 */

export type CellValue = string | number | boolean | null | undefined;

export interface SheetData {
  name: string;
  /** First row is treated as the (bold) header. */
  rows: CellValue[][];
}

/* ------------------------------- CRC32 -------------------------------- */

let CRC_TABLE: Uint32Array | null = null;
function crcTable(): Uint32Array {
  if (CRC_TABLE) return CRC_TABLE;
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  CRC_TABLE = t;
  return t;
}

function crc32(bytes: Uint8Array): number {
  const t = crcTable();
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = (crc >>> 8) ^ t[(crc ^ bytes[i]) & 0xff];
  return (crc ^ 0xffffffff) >>> 0;
}

/* ------------------------------- Helpers ------------------------------ */

const enc = new TextEncoder();
function u8(str: string): Uint8Array {
  return enc.encode(str);
}

function xmlEscape(s: string): string {
  return s
    // strip characters not allowed in XML 1.0
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function colLetter(index: number): string {
  let n = index + 1;
  let s = '';
  while (n > 0) {
    const m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function sanitizeSheetName(name: string, fallback: string): string {
  const cleaned = (name || fallback).replace(/[\[\]:*?/\\]/g, ' ').trim().slice(0, 31);
  return cleaned || fallback;
}

/* ---------------------------- Sheet XML ------------------------------- */

function sheetXml(rows: CellValue[][]): string {
  const parts: string[] = [
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>',
  ];
  rows.forEach((row, r) => {
    const rowNum = r + 1;
    const styleIdx = r === 0 ? 1 : 0; // header row bold
    const cells: string[] = [];
    row.forEach((value, c) => {
      const ref = `${colLetter(c)}${rowNum}`;
      if (value === null || value === undefined || value === '') return;
      if (typeof value === 'number' && isFinite(value)) {
        cells.push(`<c r="${ref}" s="${styleIdx}"><v>${value}</v></c>`);
      } else {
        const text = typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value);
        cells.push(
          `<c r="${ref}" s="${styleIdx}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(
            text
          )}</t></is></c>`
        );
      }
    });
    parts.push(`<row r="${rowNum}">${cells.join('')}</row>`);
  });
  parts.push('</sheetData></worksheet>');
  return parts.join('');
}

const STYLES_XML =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
  '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>' +
  '<font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
  '<fills count="2"><fill><patternFill patternType="none"/></fill>' +
  '<fill><patternFill patternType="gray125"/></fill></fills>' +
  '<borders count="1"><border/></borders>' +
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
  '<cellXfs count="2">' +
  '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
  '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
  '</cellXfs></styleSheet>';

/* ------------------------------ ZIP ----------------------------------- */

interface ZipEntry {
  name: string;
  data: Uint8Array;
  crc: number;
  offset: number;
}

function concat(chunks: Uint8Array[]): Uint8Array<ArrayBuffer> {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let o = 0;
  for (const c of chunks) {
    out.set(c, o);
    o += c.length;
  }
  return out;
}

function le16(n: number): number[] {
  return [n & 0xff, (n >>> 8) & 0xff];
}
function le32(n: number): number[] {
  return [n & 0xff, (n >>> 8) & 0xff, (n >>> 16) & 0xff, (n >>> 24) & 0xff];
}

// Fixed DOS timestamp (2020-01-01 00:00:00) for reproducible files.
const DOS_TIME = 0;
const DOS_DATE = ((2020 - 1980) << 9) | (1 << 5) | 1;

function zip(files: { name: string; content: string }[]): Uint8Array<ArrayBuffer> {
  const entries: ZipEntry[] = [];
  const localChunks: Uint8Array[] = [];
  let offset = 0;

  for (const f of files) {
    const nameBytes = u8(f.name);
    const data = u8(f.content);
    const crc = crc32(data);
    const header = [
      ...le32(0x04034b50),
      ...le16(20),
      ...le16(0),
      ...le16(0),
      ...le16(DOS_TIME),
      ...le16(DOS_DATE),
      ...le32(crc),
      ...le32(data.length),
      ...le32(data.length),
      ...le16(nameBytes.length),
      ...le16(0),
    ];
    const headerBytes = Uint8Array.from(header);
    localChunks.push(headerBytes, nameBytes, data);
    entries.push({ name: f.name, data, crc, offset });
    offset += headerBytes.length + nameBytes.length + data.length;
  }

  const centralChunks: Uint8Array[] = [];
  let centralSize = 0;
  for (const e of entries) {
    const nameBytes = u8(e.name);
    const header = [
      ...le32(0x02014b50),
      ...le16(20),
      ...le16(20),
      ...le16(0),
      ...le16(0),
      ...le16(DOS_TIME),
      ...le16(DOS_DATE),
      ...le32(e.crc),
      ...le32(e.data.length),
      ...le32(e.data.length),
      ...le16(nameBytes.length),
      ...le16(0),
      ...le16(0),
      ...le16(0),
      ...le16(0),
      ...le32(0),
      ...le32(e.offset),
    ];
    const headerBytes = Uint8Array.from(header);
    centralChunks.push(headerBytes, nameBytes);
    centralSize += headerBytes.length + nameBytes.length;
  }

  const end = Uint8Array.from([
    ...le32(0x06054b50),
    ...le16(0),
    ...le16(0),
    ...le16(entries.length),
    ...le16(entries.length),
    ...le32(centralSize),
    ...le32(offset),
    ...le16(0),
  ]);

  return concat([...localChunks, ...centralChunks, end]);
}

/* --------------------------- Public API ------------------------------- */

/** Build the raw bytes of an .xlsx workbook. Pure — no DOM, usable in Node. */
export function buildXlsx(sheets: SheetData[]): Uint8Array<ArrayBuffer> {
  const used = new Set<string>();
  const safeSheets = sheets.map((s, i) => {
    let name = sanitizeSheetName(s.name, `Sheet${i + 1}`);
    let candidate = name;
    let k = 2;
    while (used.has(candidate.toLowerCase())) candidate = `${name.slice(0, 28)} ${k++}`;
    used.add(candidate.toLowerCase());
    return { name: candidate, rows: s.rows };
  });

  const files: { name: string; content: string }[] = [];

  const sheetRels = safeSheets.map((_, i) => `rId${i + 1}`);
  const stylesRid = `rId${safeSheets.length + 1}`;

  files.push({
    name: '[Content_Types].xml',
    content:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      safeSheets
        .map(
          (_, i) =>
            `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
        )
        .join('') +
      '</Types>',
  });

  files.push({
    name: '_rels/.rels',
    content:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>',
  });

  files.push({
    name: 'xl/workbook.xml',
    content:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
      safeSheets
        .map(
          (s, i) =>
            `<sheet name="${xmlEscape(s.name)}" sheetId="${i + 1}" r:id="${sheetRels[i]}"/>`
        )
        .join('') +
      '</sheets></workbook>',
  });

  files.push({
    name: 'xl/_rels/workbook.xml.rels',
    content:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      safeSheets
        .map(
          (_, i) =>
            `<Relationship Id="${sheetRels[i]}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`
        )
        .join('') +
      `<Relationship Id="${stylesRid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
      '</Relationships>',
  });

  files.push({ name: 'xl/styles.xml', content: STYLES_XML });

  safeSheets.forEach((s, i) => {
    files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, content: sheetXml(s.rows) });
  });

  return zip(files);
}

/** Trigger a browser download of an .xlsx workbook. */
export function downloadXlsx(filename: string, sheets: SheetData[]): void {
  const bytes = buildXlsx(sheets);
  const blob = new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  triggerDownload(blob, filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`);
}

/** Build a CSV string from rows (bulletproof fallback that opens in Excel). */
export function toCsv(rows: CellValue[][]): string {
  return rows
    .map((row) =>
      row
        .map((v) => {
          if (v === null || v === undefined) return '';
          const s = typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v);
          return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(',')
    )
    .join('\r\n');
}

/** Trigger a browser download of a CSV file. */
export function downloadCsv(filename: string, rows: CellValue[][]): void {
  // Prepend BOM so Excel reads UTF-8 (₹ etc.) correctly.
  const blob = new Blob(['﻿' + toCsv(rows)], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, filename.endsWith('.csv') ? filename : `${filename}.csv`);
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
