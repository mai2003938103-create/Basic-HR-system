import { buildXlsx } from './xlsx';

describe('buildXlsx', () => {
  it('writes styled, merged cells and embeds the image', () => {
    const bytes = buildXlsx({
      name: '2026-12',
      rows: [{ cells: ['ເງິນເດືອນ', { v: 5000000, s: { money: true, bold: true } }], height: 30 }, { cells: ['a & b', -1.5] }],
      merges: ['A1:B1'],
      widths: [30, 20],
      image: { data: new Uint8Array([0xff, 0xd8, 0xff]), ext: 'jpeg', col: 0, row: 0, width: 72, height: 72 },
    });
    expect([...bytes.slice(0, 4)]).toEqual([0x50, 0x4b, 0x03, 0x04]);
    const text = new TextDecoder().decode(bytes);
    for (const part of ['xl/workbook.xml', 'xl/styles.xml', 'xl/worksheets/sheet1.xml', 'xl/drawings/drawing1.xml', 'xl/media/image1.jpeg']) expect(text).toContain(part);
    expect(text).toContain('<row r="1" ht="30" customHeight="1"><c r="A1" t="inlineStr" s="0"><is><t xml:space="preserve">ເງິນເດືອນ</t></is></c><c r="B1" s="1"><v>5000000</v></c></row>');
    expect(text).toContain('<mergeCell ref="A1:B1"/>');
    expect(text).toContain('showGridLines="0"');
    expect(text).toContain('a &amp; b');
  });
});
