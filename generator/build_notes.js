// Builds one Cornell Notes .docx per unit from generator/units/*.js.
// Run: node generator/build_notes.js   (after python3 generator/figures.py)
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Footer, PageNumber,
  AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType, PageBreak, VerticalAlign,
} = require('docx');

const ROOT = path.join(__dirname, '..');
const UNITS = fs.readdirSync(path.join(__dirname, 'units')).sort().map((f) => require('./units/' + f));
const NAVY = '1F3864', PURPLE = '5B2C83', FONT = 'Calibri';
const BODY = 21; // 10.5pt
const W_CUE = 2700, W_NOTE = 6660, W_ALL = 9360;
const line = { style: BorderStyle.SINGLE, size: 4, color: '8EA9DB' };
const borders = { top: line, bottom: line, left: line, right: line };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const pad = { top: 70, bottom: 70, left: 110, right: 110 };

// "**bold** plain" -> TextRuns
function runs(text, opts = {}) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) => {
    const bold = part.startsWith('**');
    return new TextRun({ text: bold ? part.slice(2, -2) : part, bold: bold || opts.bold, font: FONT, size: opts.size || BODY, color: opts.color, italics: opts.italics });
  });
}
const p = (text, o = {}) => new Paragraph({
  children: runs(text, o), spacing: { before: o.before || 0, after: o.after === undefined ? 60 : o.after },
  alignment: o.align, keepNext: o.keepNext, indent: o.indent, border: o.border, shading: o.shading,
});
const bullet = (text, o = {}) => new Paragraph({ children: runs(text, o), numbering: { reference: 'bullets', level: 0 }, spacing: { after: 40 } });
const rule = (color) => ({ bottom: { style: BorderStyle.SINGLE, size: 12, color, space: 2 } });

function cell(children, width, o = {}) {
  return new TableCell({
    children, borders: o.borders || borders, margins: pad, columnSpan: o.span,
    width: { size: width, type: WidthType.DXA }, verticalAlign: o.valign,
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: 'auto' } : undefined,
  });
}
const fullRow = (children, fill) => new TableRow({ cantSplit: true, children: [cell(children, W_ALL, { span: 2, fill })] });

// "Physics C.1, C.2, C.3, Precalculus Y.1" -> "Physics C.1–3, Precalculus Y.1"
function compress(codes) {
  const groups = {};
  codes.forEach((c) => {
    const m = c.match(/^(.*) ([A-Z]+)\.(\w+)$/);
    const key = m[1] + ' ' + m[2];
    (groups[key] = groups[key] || []).push(m[3]);
  });
  return Object.entries(groups).map(([key, nums]) => {
    const ints = nums.filter((n) => /^\d+$/.test(n)).map(Number).sort((a, b) => a - b);
    const other = nums.filter((n) => !/^\d+$/.test(n));
    const parts = [];
    for (let i = 0; i < ints.length; i++) {
      let j = i;
      while (ints[j + 1] === ints[j] + 1) j++;
      parts.push(j > i ? `${ints[i]}–${ints[j]}` : `${ints[i]}`);
      i = j;
    }
    return `${key}.${parts.concat(other).join(', ')}`;
  }).join(', ');
}

function ixlPlan(u) {
  const order = { lab: 0, vector: 1, core: 2 };
  const seen = new Map();
  u.sections.map((s, i) => ({ s, i })).sort((a, b) => order[a.s.kind] - order[b.s.kind] || a.i - b.i)
    .forEach(({ s, i }) => s.ixl.forEach(([code, name]) => { if (!seen.has(code)) seen.set(code, [code, name, i + 1]); }));
  return [...seen.values()];
}

function cover(u) {
  const out = [
    new Paragraph({ children: [new TextRun({ text: `Cornell Notes: ${u.title}`, bold: true, size: 36, color: NAVY, font: FONT })], spacing: { after: 40 } }),
    p(u.subtitle, { italics: true, after: 120 }),
    p('Name: ______________________________   Period: ________   Date: ______________', { after: 140 }),
    p('**Learning Targets**', { color: NAVY, after: 40 }),
    ...u.targets.map((t) => bullet(t)),
    p(`**Essential Question:** ${u.essential}`, { before: 100, after: 60 }),
    p(`**Standards:** ${u.ngss.join(' • ')}`, { size: 18, after: 140 }),
    new Paragraph({ children: [new TextRun({ text: 'OUTLINE', bold: true, size: 24, color: NAVY, font: FONT })], border: rule(NAVY), spacing: { after: 100 } }),
  ];
  u.sections.forEach((s, i) => {
    out.push(p(`**${i + 1}. ${s.title}**`, { color: NAVY, size: 20, after: 10, keepNext: true }));
    out.push(p(s.cues.map((c) => c.q).join(' • '), { size: 17, indent: { left: 300 }, after: 10, keepNext: true }));
    out.push(p(`IXL: ${compress(s.ixl.map((x) => x[0]))}`, { size: 17, color: PURPLE, indent: { left: 300 }, after: 70 }));
  });
  out.push(p('Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip', { size: 18, italics: true, before: 60 }));
  out.push(new Paragraph({ children: [new PageBreak()] }));
  return out;
}

function cornell(u) {
  const rows = [new TableRow({ tableHeader: true, cantSplit: true, children: [
    cell([p('**CUES / QUESTIONS**', { color: NAVY, after: 0 })], W_CUE, { fill: 'D9E2F3' }),
    cell([p('**NOTES**', { color: NAVY, after: 0 })], W_NOTE, { fill: 'D9E2F3' }),
  ] })];
  u.sections.forEach((s, i) => {
    rows.push(fullRow([p(`**${i + 1}. ${s.title}**`, { color: NAVY, size: 24, after: 0, keepNext: true })], 'D9E2F3'));
    s.cues.forEach((c) => rows.push(new TableRow({ cantSplit: true, children: [
      cell([p(`**${c.q}**`, { color: NAVY, after: 0 })], W_CUE, { fill: 'EEF3FA' }),
      cell(c.n.map((n) => bullet(n)), W_NOTE),
    ] })));
    const ixl = [p('**IXL PRACTICE (goal: SmartScore 80+)**', { color: PURPLE, after: 40 }), ...s.ixl.map(([code, name]) => bullet(`**${code}** ${name}`))];
    if (s.ixlNote) ixl.push(p(s.ixlNote, { italics: true, size: 19, after: 0 }));
    rows.push(fullRow(ixl, 'EDE4F5'));
  });
  rows.push(fullRow([p('**MEMORY TRICKS**', { color: '375623', after: 40, keepNext: true }), ...u.tricks.map((t) => new Paragraph({ children: runs(t[0]), numbering: { reference: 'bullets', level: 0 }, spacing: { after: 40 }, keepNext: true }))], 'E2EFDA'));
  rows.push(fullRow([p('**SUMMARY**', { color: '7F6000', after: 40 }), p(u.summary, { after: 0 })], 'FFF2CC'));
  return new Table({ width: { size: W_ALL, type: WidthType.DXA }, columnWidths: [W_CUE, W_NOTE], rows });
}

function visuals(u) {
  const out = [
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ children: [new TextRun({ text: 'VISUAL MEMORY AIDS', bold: true, size: 28, color: NAVY, font: FONT })], border: rule(NAVY), spacing: { after: 80 } }),
    p('Each panel has a diagram, one sentence saying what it shows, and the matching rule. Redraw each one from memory when you study.', { italics: true, after: 120 }),
  ];
  const panel = (v) => {
    const buf = fs.readFileSync(path.join(__dirname, 'figures', v.img));
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    const dw = 285, dh = Math.round((285 * h) / w);
    return cell([
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, keepNext: true, children: [new ImageRun({ type: 'png', data: buf, transformation: { width: dw, height: dh }, altText: { title: v.rule, description: v.says, name: v.img } })] }),
      p(v.says, { size: 19, after: 40, keepNext: true }),
      p(`**${v.rule}**`, { color: NAVY, align: AlignmentType.CENTER, after: 160 }),
    ], W_ALL / 2, { borders: noBorders });
  };
  const rows = [];
  for (let i = 0; i < u.visuals.length; i += 2) {
    rows.push(new TableRow({ cantSplit: true, children: [panel(u.visuals[i]), u.visuals[i + 1] ? panel(u.visuals[i + 1]) : cell([p('')], W_ALL / 2, { borders: noBorders })] }));
  }
  out.push(new Table({ width: { size: W_ALL, type: WidthType.DXA }, columnWidths: [W_ALL / 2, W_ALL / 2], rows }));
  return out;
}

function study(u) {
  const band = { fill: 'E2EFDA', type: ShadingType.CLEAR, color: 'auto' };
  return [
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ children: [new TextRun({ text: 'MEMORY TRICKS & STUDY METHODS', bold: true, size: 28, color: '375623', font: FONT })], shading: band, spacing: { after: 140 } }),
    p('**Memory tricks and rules of thumb**', { color: '375623', after: 60 }),
    ...u.tricks.flatMap((t) => [p(`**${t[0]}**`, { after: 10, keepNext: true }), p(`When to use it: ${t[1]}`, { indent: { left: 300 }, after: 90 })]),
    p('**Study method**', { color: '375623', before: 160, after: 60 }),
    ...[
      'Cover the Notes column and answer each cue question aloud.',
      'Uncover, check your answer and mark every cue you missed.',
      'Redraw each Visual Memory Aid from memory, with its rule.',
      'Repeat the next day and again a few days later. Recall spread over several days builds memory that rereading does not.',
      'Finish the IXL plan to SmartScore 80+ and retake the online quiz for this unit before the test.',
    ].map((t) => new Paragraph({ children: runs(t), numbering: { reference: `steps-${u.n}`, level: 0 }, spacing: { after: 60 } })),
  ];
}

function plan(u) {
  const widths = [700, 500, 1900, 4860, 1400];
  const head = ['Done', '#', 'Skill', 'Skill name', 'Notes section'];
  const row = (vals, fill, bold) => new TableRow({ cantSplit: true, tableHeader: bold, children: vals.map((v, i) => cell([p(bold ? `**${v}**` : String(v), { after: 0, size: 20, color: bold ? PURPLE : undefined, align: i < 2 ? AlignmentType.CENTER : undefined })], widths[i], { fill })) });
  const items = ixlPlan(u);
  return [
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ children: [new TextRun({ text: 'IXL PRACTICE PLAN', bold: true, size: 28, color: PURPLE, font: FONT })], border: rule(PURPLE), spacing: { after: 80 } }),
    p('Reach **SmartScore 80+** on each skill before the test. Work top to bottom: lab and measurement basics first, then the unit topics.', { after: 120 }),
    new Table({ width: { size: W_ALL, type: WidthType.DXA }, columnWidths: widths, rows: [row(head, 'EDE4F5', true), ...items.map(([code, name, sec], i) => row(['☐', i + 1, code, name, `Section ${sec}`]))] }),
    p(`**No IXL match:** ${u.noIxl}`, { before: 160, after: 100 }),
    p('**Self-test tip:** cover the Notes column, answer each cue aloud, then redo every worked example on blank paper without looking.', { italics: true }),
  ];
}

async function build(u) {
  const doc = new Document({
    creator: 'Physics course project', title: `Cornell Notes: ${u.title}`,
    styles: { default: { document: { run: { font: FONT, size: BODY } } } },
    numbering: { config: [
      { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] },
      { reference: `steps-${u.n}`, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 300 } } } }] },
    ] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
        new TextRun({ text: `${u.short} Cornell Notes | Page `, size: 16, color: '808080', font: FONT }),
        new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '808080', font: FONT }),
      ] })] }) },
      children: [...cover(u), cornell(u), ...visuals(u), ...study(u), ...plan(u)],
    }],
  });
  const dir = path.join(ROOT, 'units', u.id);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `Cornell-Notes-${u.short.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-')}.docx`);
  fs.writeFileSync(file, await Packer.toBuffer(doc));
  console.log('wrote', path.relative(ROOT, file));
}

module.exports = { UNITS, ixlPlan, compress };
if (require.main === module) (async () => { for (const u of UNITS) await build(u); })();
