// Small .xlsx writer: one sheet with styled cells, merges, an optional image, no gridlines and A4 print setup.
// No dependency; the zip is stored (uncompressed).

export interface XlsxStyle {
  bold?: boolean;
  italic?: boolean;
  size?: number;
  /** Hex colour without '#', e.g. '046262'. */
  color?: string;
  fill?: string;
  border?: boolean;
  /** Only a bottom line, e.g. under a title. */
  underline?: string;
  align?: 'left' | 'center' | 'right';
  wrap?: boolean;
  /** Left indent in Excel steps (about 3 characters each), e.g. to clear an image. */
  indent?: number;
  /** Thousands separators for numbers. */
  money?: boolean;
  /** Any other Excel number format, e.g. '0.0"%"'. */
  numFmt?: string;
}
export type XlsxValue = string | number | null | undefined;
export type XlsxCell = XlsxValue | { v: XlsxValue; s?: XlsxStyle };
export interface XlsxRow { cells: XlsxCell[]; height?: number; style?: XlsxStyle }
export interface XlsxImage { data: Uint8Array; ext: 'png' | 'jpeg'; col: number; row: number; width: number; height: number }
export interface XlsxSheet {
  name: string;
  rows: XlsxRow[];
  /** Column widths in characters. */
  widths?: number[];
  /** Ranges such as 'A1:D1'. */
  merges?: string[];
  image?: XlsxImage;
  /** Defaults to Phetsarath OT, the usual Lao office font. */
  font?: string;
  landscape?: boolean;
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(data: Uint8Array) {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function zip(files: { name: string; data: string | Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // UTF-8 names
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    chunks.push(new Uint8Array(local.buffer), name, data);

    const dir = new DataView(new ArrayBuffer(46));
    dir.setUint32(0, 0x02014b50, true);
    dir.setUint16(4, 20, true);
    dir.setUint16(6, 20, true);
    dir.setUint16(8, 0x0800, true);
    dir.setUint32(16, crc, true);
    dir.setUint32(20, data.length, true);
    dir.setUint32(24, data.length, true);
    dir.setUint16(28, name.length, true);
    dir.setUint32(42, offset, true);
    central.push(new Uint8Array(dir.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const dirSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, dirSize, true);
  end.setUint32(16, offset, true);
  const parts = [...chunks, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const col = (i: number) => { let s = ''; for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s; return s; };

/** Collects distinct fonts, fills, borders and cell formats into styles.xml indexes. */
class Styles {
  fonts: string[] = [];
  fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'];
  borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>'];
  xfs: string[] = [];
  numFmts: string[] = [];
  private seen = new Map<string, number>();
  private font: string;
  constructor(font: string) { this.font = font; this.xf({}); }
  private idx(list: string[], v: string) { const i = list.indexOf(v); if (i >= 0) return i; list.push(v); return list.length - 1; }
  xf(s: XlsxStyle) {
    const key = JSON.stringify(s);
    const hit = this.seen.get(key);
    if (hit !== undefined) return hit;
    const font = this.idx(this.fonts, `<font>${s.bold ? '<b/>' : ''}${s.italic ? '<i/>' : ''}<sz val="${s.size ?? 11}"/>${s.color ? `<color rgb="FF${s.color}"/>` : ''}<name val="${esc(this.font)}"/></font>`);
    const fill = s.fill ? this.idx(this.fills, `<fill><patternFill patternType="solid"><fgColor rgb="FF${s.fill}"/><bgColor indexed="64"/></patternFill></fill>`) : 0;
    const line = '<color rgb="FFC9DCD9"/>';
    const border = s.border
      ? this.idx(this.borders, `<border><left style="thin">${line}</left><right style="thin">${line}</right><top style="thin">${line}</top><bottom style="thin">${line}</bottom><diagonal/></border>`)
      : s.underline ? this.idx(this.borders, `<border><left/><right/><top/><bottom style="medium"><color rgb="FF${s.underline}"/></bottom><diagonal/></border>`) : 0;
    const align = `<alignment vertical="center"${s.align ? ` horizontal="${s.align}"` : ''}${s.wrap ? ' wrapText="1"' : ''}${s.indent ? ` indent="${s.indent}"` : ''}/>`;
    const fmt = s.numFmt ? 164 + this.idx(this.numFmts, s.numFmt) : s.money ? 3 : 0;
    this.xfs.push(`<xf numFmtId="${fmt}" fontId="${font}" fillId="${fill}" borderId="${border}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"${fmt ? ' applyNumberFormat="1"' : ''}>${align}</xf>`);
    this.seen.set(key, this.xfs.length - 1);
    return this.xfs.length - 1;
  }
  xml() {
    const fmts = this.numFmts.length ? `<numFmts count="${this.numFmts.length}">${this.numFmts.map((f, i) => `<numFmt numFmtId="${164 + i}" formatCode="${esc(f)}"/>`).join('')}</numFmts>` : '';
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`
      + `${fmts}<fonts count="${this.fonts.length}">${this.fonts.join('')}</fonts><fills count="${this.fills.length}">${this.fills.join('')}</fills>`
      + `<borders count="${this.borders.length}">${this.borders.join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>`
      + `<cellXfs count="${this.xfs.length}">${this.xfs.join('')}</cellXfs></styleSheet>`;
  }
}

/** Builds the workbook bytes. */
export function buildXlsx(sheet: XlsxSheet): Uint8Array {
  const styles = new Styles(sheet.font ?? 'Phetsarath OT');
  const body = sheet.rows.map((r, ri) => {
    const cells = r.cells.map((cell, ci) => {
      const { v, s } = cell !== null && typeof cell === 'object' ? cell : { v: cell, s: undefined };
      const style = { ...r.style, ...s };
      const ref = `${col(ci)}${ri + 1}`;
      const sid = styles.xf(style);
      if (v === null || v === undefined || v === '') return sid ? `<c r="${ref}" s="${sid}"/>` : '';
      if (typeof v === 'number') return `<c r="${ref}" s="${sid}"><v>${v}</v></c>`;
      return `<c r="${ref}" t="inlineStr" s="${sid}"><is><t xml:space="preserve">${esc(v)}</t></is></c>`;
    }).join('');
    return `<row r="${ri + 1}"${r.height ? ` ht="${r.height}" customHeight="1"` : ''}>${cells}</row>`;
  }).join('');
  const cols = sheet.widths?.length ? `<cols>${sheet.widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>` : '';
  const merges = sheet.merges?.length ? `<mergeCells count="${sheet.merges.length}">${sheet.merges.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : '';
  const img = sheet.image;
  const ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const pkgRel = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const worksheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet ${ns} xmlns:r="${rel}">`
    + '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"/></sheetViews>'
    + `${cols}<sheetData>${body}</sheetData>${merges}`
    + '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>'
    + `<pageSetup paperSize="9" orientation="${sheet.landscape ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/>`
    + `${img ? '<drawing r:id="rId1"/>' : ''}</worksheet>`;

  const files: { name: string; data: string | Uint8Array }[] = [
    { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${img ? `<Default Extension="${img.ext}" ContentType="image/${img.ext}"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>` : ''}<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>` },
    { name: '_rels/.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${pkgRel}"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
    { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook ${ns} xmlns:r="${rel}"><sheets><sheet name="${esc(sheet.name.replace(/[\\/?*[\]:]/g, '-').slice(0, 31))}" sheetId="1" r:id="rId1"/></sheets></workbook>` },
    { name: 'xl/_rels/workbook.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${pkgRel}"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${rel}/styles" Target="styles.xml"/></Relationships>` },
    { name: 'xl/styles.xml', data: styles.xml() },
    { name: 'xl/worksheets/sheet1.xml', data: worksheet },
  ];
  if (img) {
    const emu = 9525; // per pixel
    files.push(
      { name: 'xl/worksheets/_rels/sheet1.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${pkgRel}"><Relationship Id="rId1" Type="${rel}/drawing" Target="../drawings/drawing1.xml"/></Relationships>` },
      { name: 'xl/drawings/_rels/drawing1.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${pkgRel}"><Relationship Id="rId1" Type="${rel}/image" Target="../media/image1.${img.ext}"/></Relationships>` },
      { name: 'xl/drawings/drawing1.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="${rel}"><xdr:oneCellAnchor><xdr:from><xdr:col>${img.col}</xdr:col><xdr:colOff>${6 * emu}</xdr:colOff><xdr:row>${img.row}</xdr:row><xdr:rowOff>${4 * emu}</xdr:rowOff></xdr:from><xdr:ext cx="${img.width * emu}" cy="${img.height * emu}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="2" name="Logo"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${img.width * emu}" cy="${img.height * emu}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>` },
      { name: `xl/media/image1.${img.ext}`, data: img.data },
    );
  }
  return zip(files);
}

/** Saves the workbook through the browser's download. */
export function downloadXlsx(filename: string, sheet: XlsxSheet) {
  const blob = new Blob([buildXlsx(sheet) as BlobPart], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Fetches an image from the app (e.g. the logo) for embedding; resolves undefined if it cannot be loaded. */
export async function loadImage(url: string): Promise<{ data: Uint8Array; ext: 'png' | 'jpeg' } | undefined> {
  try {
    const r = await fetch(url);
    if (!r.ok) return undefined;
    const data = new Uint8Array(await r.arrayBuffer());
    return { data, ext: data[0] === 0x89 ? 'png' : 'jpeg' };
  } catch {
    return undefined;
  }
}
