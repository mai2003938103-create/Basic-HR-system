// One look for every report exported to Excel: logo and company, title, filters, a teal-headed table, totals, footnote.
import { downloadXlsx, loadImage, type XlsxRow, type XlsxSheet, type XlsxStyle, type XlsxValue } from './xlsx';

const TEAL = '046262';
const PRIMARY = '19827B';
const TINT = 'E3F2F0';
const MUTED = '4A605E';
const ZEBRA = 'F7FAF9';

export type ReportColumnKind = 'text' | 'int' | 'decimal' | 'money' | 'percent';
export interface ReportColumn { header: string; width: number; kind?: ReportColumnKind }
export interface ReportSpec {
  company: string;
  title: string;
  /** Period and filters, one line under the title. */
  subtitle?: string;
  columns: ReportColumn[];
  rows: XlsxValue[][];
  /** Same length as columns; null leaves a cell empty. */
  totals?: XlsxValue[];
  /** Small print under the table, e.g. "Exported 12/11/2026 14:30". */
  notes?: string[];
}

const FORMATS: Record<ReportColumnKind, XlsxStyle> = {
  text: { align: 'left', indent: 1 },
  int: { align: 'right', indent: 1, numFmt: '#,##0' },
  decimal: { align: 'right', indent: 1, numFmt: '#,##0.0' },
  money: { align: 'right', indent: 1, money: true },
  percent: { align: 'right', indent: 1, numFmt: '0.0"%"' },
};
const colName = (i: number) => { let s = ''; for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s; return s; };

export function reportSheet(spec: ReportSpec, logo?: { data: Uint8Array; ext: 'png' | 'jpeg' }): XlsxSheet {
  const n = spec.columns.length;
  const last = colName(n - 1);
  const rows: XlsxRow[] = [];
  const merges: string[] = [];
  const add = (row: XlsxRow) => { rows.push(row); return rows.length; };
  const across = (r: number) => merges.push(`A${r}:${last}${r}`);
  const blanks = (v: XlsxValue) => [v, ...Array<null>(n - 1).fill(null)];

  // Letterhead: the 72px logo spans the first rows; the company name starts just right of it.
  const head = { indent: logo ? 9 : 0, align: 'left' as const };
  across(add({ cells: blanks(spec.company), style: { ...head, bold: true, size: 14, color: TEAL }, height: 30 }));
  add({ cells: [], height: 30 });
  add({ cells: [], height: 10 });

  across(add({ cells: blanks(spec.title), style: { bold: true, size: 16, color: TEAL, align: 'center', underline: PRIMARY }, height: 32 }));
  if (spec.subtitle) across(add({ cells: blanks(spec.subtitle), style: { color: MUTED, align: 'center' }, height: 22 }));
  add({ cells: [], height: 10 });

  const border = { border: true };
  add({ cells: spec.columns.map((c) => c.header), style: { bold: true, color: 'FFFFFF', fill: PRIMARY, border: true, align: 'center', wrap: true }, height: 34 });
  spec.rows.forEach((r, i) => {
    add({
      cells: spec.columns.map((c, ci) => ({ v: r[ci], s: { ...border, ...FORMATS[c.kind ?? 'text'], ...(i % 2 ? { fill: ZEBRA } : {}) } })),
      height: 22,
    });
  });
  if (spec.totals) {
    add({
      cells: spec.columns.map((c, ci) => ({ v: spec.totals![ci], s: { ...border, ...FORMATS[c.kind ?? 'text'], bold: true, color: TEAL, fill: TINT } })),
      height: 24,
    });
  }
  if (spec.notes?.length) {
    add({ cells: [], height: 8 });
    for (const note of spec.notes) across(add({ cells: blanks(note), style: { italic: true, size: 9, color: MUTED, wrap: true }, height: 18 }));
  }

  const width = spec.columns.reduce((s, c) => s + c.width, 0);
  return {
    name: spec.title,
    rows,
    merges,
    widths: spec.columns.map((c) => c.width),
    image: logo && { ...logo, col: 0, row: 0, width: 72, height: 72 },
    landscape: width > 100,
  };
}

/** Builds the report with the company logo and downloads it. */
export async function exportReport(filename: string, spec: ReportSpec) {
  downloadXlsx(filename, reportSheet(spec, await loadImage('/systory-logo.jpg')));
}
