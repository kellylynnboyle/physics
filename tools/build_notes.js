// Builds one Cornell-notes .docx per unit from tools/content/*.js.
// Usage: node tools/build_notes.js   (run tools/diagrams.py first so site/img exists)
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Footer, PageNumber, PageBreak,
  AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType, VerticalAlign,
} = require('docx');

const ROOT = path.join(__dirname, '..');
const units = require('./content');
const NAVY = '1F3864', PURPLE = '5B2C83', GRAY = '808080';
const FILL = { head: 'D9E2F3', cue: 'EEF3FA', ixl: 'EDE4F5', tricks: 'E2EFDA', summary: 'FFF2CC' };
const W_CUE = 2700, W_NOTES = 6660, W_ALL = 9360;
const FONT = 'Calibri';

// "**bold** text" -> TextRuns
function runs(text, base = {}) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) =>
    part.startsWith('**')
      ? new TextRun({ ...base, text: part.slice(2, -2), bold: true })
      : new TextRun({ ...base, text: part }));
}
const para = (text, opts = {}, run = {}) => new Paragraph({ spacing: { after: 60 }, ...opts, children: runs(text, run) });
const bullet = (text, run = {}) => new Paragraph({ numbering: { reference: 'bullets', level: 0 }, spacing: { after: 50 }, children: runs(text, run) });
const thin = { style: BorderStyle.SINGLE, size: 4, color: '8EA3C8' };
const borders = { top: thin, bottom: thin, left: thin, right: thin };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const margins = { top: 70, bottom: 70, left: 110, right: 110 };

function cell(children, width, fill, span) {
  return new TableCell({
    children, borders, margins, columnSpan: span, verticalAlign: VerticalAlign.TOP,
    width: { size: width, type: WidthType.DXA },
    shading: fill ? { fill, type: ShadingType.CLEAR, color: 'auto' } : undefined,
  });
}
const fullRow = (children, fill) => new TableRow({ cantSplit: true, children: [cell(children, W_ALL, fill, 2)] });

// ["Physics D.1","Physics D.2","Physics C.1"] -> "Physics C.1, D.1–2"
function compressCodes(codes) {
  const groups = new Map(); const extra = [];
  for (const c of [...new Set(codes)]) {
    const m = c.match(/^(Physics|Precalculus) ([A-Z]+)\.(\d+)$/);
    if (!m) { extra.push(c.replace(' (New!)', ' (new)')); continue; }
    const key = m[1] + '|' + m[2];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(+m[3]);
  }
  const bySubject = new Map();
  for (const [key, nums] of [...groups.entries()].sort()) {
    const [subj, letter] = key.split('|');
    nums.sort((a, b) => a - b);
    const parts = []; let s = nums[0], p = nums[0];
    for (let i = 1; i <= nums.length; i++) {
      if (nums[i] === p + 1) { p = nums[i]; continue; }
      parts.push(s === p ? `${s}` : `${s}–${p}`); s = p = nums[i];
    }
    if (!bySubject.has(subj)) bySubject.set(subj, []);
    bySubject.get(subj).push(`${letter}.${parts.join(', ')}`);
  }
  return [...bySubject.entries()].map(([s, l]) => `${s} ${l.join(', ')}`).concat(extra).join(', ');
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), data: b };
}

function heading(text, color, rule = true) {
  return new Paragraph({
    spacing: { before: 0, after: 140 }, keepNext: true,
    border: rule ? { bottom: { style: BorderStyle.SINGLE, size: 8, color, space: 3 } } : undefined,
    children: [new TextRun({ text, bold: true, size: 28, color })],
  });
}

function buildUnit(u) {
  const out = [];
  // ---------- Cover ----------
  out.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `Cornell Notes: ${u.title}`, bold: true, size: 36, color: NAVY })] }));
  out.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: u.subtitle, italics: true })] }));
  out.push(para('Name: ______________________________    Period: ________    Date: ______________', { spacing: { after: 140 } }));
  out.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Learning Targets', bold: true, color: NAVY, size: 22 })] }));
  u.targets.forEach((t) => out.push(bullet(t)));
  out.push(new Paragraph({ spacing: { before: 100, after: 40 }, children: [new TextRun({ text: 'Essential Question', bold: true, color: NAVY, size: 22 })] }));
  out.push(para(u.essentialQuestion, { spacing: { after: 140 } }, { italics: true }));
  out.push(new Paragraph({
    spacing: { after: 80 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 3 } },
    children: [new TextRun({ text: 'OUTLINE', bold: true, color: NAVY, size: 24 })],
  }));
  for (const s of u.sections) {
    out.push(new Paragraph({ spacing: { before: 60, after: 10 }, keepNext: true, children: [new TextRun({ text: s.title, bold: true, color: NAVY, size: 20 })] }));
    out.push(new Paragraph({ indent: { left: 280 }, spacing: { after: 10 }, keepNext: true, children: [new TextRun({ text: s.rows.map((r) => r.cue).join(' • '), size: 17 })] }));
    out.push(new Paragraph({ indent: { left: 280 }, spacing: { after: 30 }, children: [new TextRun({ text: 'IXL: ' + compressCodes(s.ixl.map((i) => i[0])), size: 17, color: PURPLE })] }));
  }
  out.push(new Paragraph({ spacing: { before: 100 }, children: [new TextRun({ text: 'Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip', size: 17, bold: true, color: NAVY }), new PageBreak()] }));

  // ---------- Cornell table ----------
  const rows = [new TableRow({
    tableHeader: true, cantSplit: true,
    children: [
      cell([new Paragraph({ children: [new TextRun({ text: 'CUES / QUESTIONS', bold: true, color: NAVY })] })], W_CUE, FILL.head),
      cell([new Paragraph({ children: [new TextRun({ text: 'NOTES', bold: true, color: NAVY })] })], W_NOTES, FILL.head),
    ],
  })];
  for (const s of u.sections) {
    rows.push(fullRow([new Paragraph({ keepNext: true, children: [new TextRun({ text: s.title, bold: true, color: NAVY, size: 24 })] })], FILL.head));
    for (const r of s.rows) {
      rows.push(new TableRow({
        cantSplit: true,
        children: [
          cell([new Paragraph({ children: [new TextRun({ text: r.cue, bold: true, color: NAVY })] })], W_CUE, FILL.cue),
          cell(r.notes.map((n) => bullet(n)), W_NOTES),
        ],
      }));
    }
    rows.push(fullRow([
      new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'IXL PRACTICE (goal: SmartScore 80+)', bold: true, color: PURPLE })] }),
      ...s.ixl.map(([code, name]) => bullet(`**${code}** ${name}`)),
    ], FILL.ixl));
  }
  rows.push(fullRow([
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'MEMORY TRICKS', bold: true, color: '2E7D32' })] }),
    ...u.memoryTricks.map((t) => bullet(t)),
  ], FILL.tricks));
  rows.push(fullRow([
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'SUMMARY', bold: true, color: '7F6000' })] }),
    para(u.summary),
  ], FILL.summary));
  out.push(new Table({ width: { size: W_ALL, type: WidthType.DXA }, columnWidths: [W_CUE, W_NOTES], rows }));

  // ---------- Visual Memory Aids ----------
  out.push(new Paragraph({ children: [new PageBreak()] }));
  out.push(heading('VISUAL MEMORY AIDS', NAVY));
  out.push(para('Each panel shows a standard class diagram, one sentence on what it shows, and the matching rule. Redraw each one from memory.', { spacing: { after: 120 } }, { italics: true }));
  const vrows = [];
  for (let i = 0; i < u.visuals.length; i += 2) {
    vrows.push(new TableRow({
      cantSplit: true,
      children: [0, 1].map((k) => {
        const v = u.visuals[i + k];
        if (!v) return new TableCell({ children: [new Paragraph('')], borders: noBorders, width: { size: 4680, type: WidthType.DXA } });
        const img = pngSize(path.join(ROOT, 'site', 'img', v.img));
        const wPx = 288; // 3 in at 96 px/in
        return new TableCell({
          borders: noBorders, width: { size: 4680, type: WidthType.DXA }, margins: { top: 80, bottom: 160, left: 100, right: 100 },
          children: [
            new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, children: [new ImageRun({ type: 'png', data: img.data, transformation: { width: wPx, height: Math.round(wPx * img.h / img.w) }, altText: { title: v.caption, description: v.caption, name: v.img } })] }),
            para(v.caption, { spacing: { before: 60, after: 40 }, keepNext: true }),
            new Paragraph({ children: [new TextRun({ text: 'Rule: ', bold: true, color: NAVY }), new TextRun({ text: v.rule, bold: true })] }),
          ],
        });
      }),
    }));
  }
  out.push(new Table({ width: { size: W_ALL, type: WidthType.DXA }, columnWidths: [4680, 4680], rows: vrows }));

  // ---------- Memory Tricks & Study Methods ----------
  out.push(new Paragraph({ children: [new PageBreak()] }));
  out.push(new Paragraph({
    spacing: { after: 140 }, shading: { fill: FILL.tricks, type: ShadingType.CLEAR, color: 'auto' },
    children: [new TextRun({ text: 'MEMORY TRICKS & STUDY METHODS', bold: true, size: 28, color: '2E7D32' })],
  }));
  out.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'Rules of thumb for this unit', bold: true, color: NAVY, size: 22 })] }));
  u.mnemonicUse.forEach(([m, use]) => out.push(bullet(`**${m.replace(/\.$/, '')}.** ${use}`)));
  out.push(new Paragraph({ spacing: { before: 200, after: 60 }, children: [new TextRun({ text: 'How to study these notes', bold: true, color: NAVY, size: 22 })] }));
  [
    '**Cover the Notes column** and answer each cue question aloud.',
    '**Check** your answer against the notes and mark every cue you missed.',
    '**Redraw each Visual Memory Aid** from memory, with labels and the rule.',
    '**Repeat the next day and again a few days later.** Recall spread over several days builds retention that rereading does not.',
    '**Finish the IXL plan** to SmartScore 80+ and score 80% or higher on the unit quiz before the test.',
  ].forEach((t) => out.push(new Paragraph({ numbering: { reference: 'steps', level: 0 }, spacing: { after: 60 }, children: runs(t) })));

  // ---------- IXL Practice Plan ----------
  out.push(new Paragraph({ children: [new PageBreak()] }));
  out.push(heading('IXL PRACTICE PLAN', PURPLE));
  out.push(para('Reach a **SmartScore of 80 or higher** on every skill before the unit test. Work top to bottom.', { spacing: { after: 120 } }));
  const plan = new Map();
  u.sections.forEach((s, si) => s.ixl.forEach(([code, name]) => {
    if (!plan.has(code)) plan.set(code, { code, name, secs: [] });
    plan.get(code).secs.push(si + 1);
  }));
  const rank = (c) => (/^Physics [AB]\./.test(c) ? 0 : /^Physics C\.|^Precalculus/.test(c) ? 1 : 2);
  const ordered = [...plan.values()].sort((a, b) => rank(a.code) - rank(b.code) || a.secs[0] - b.secs[0]);
  const PW = [700, 500, 1900, 4860, 1400];
  const pcell = (t, i, o = {}) => new TableCell({
    borders, margins, width: { size: PW[i], type: WidthType.DXA },
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: 'auto' } : undefined,
    children: [new Paragraph({ alignment: i < 2 ? AlignmentType.CENTER : AlignmentType.LEFT, children: [new TextRun({ text: t, bold: !!o.bold, color: o.color })] })],
  });
  const prow = [new TableRow({ tableHeader: true, children: ['Done', '#', 'Skill', 'Skill name', 'Notes section'].map((t, i) => pcell(t, i, { bold: true, fill: FILL.ixl, color: PURPLE })) })];
  ordered.forEach((p, i) => prow.push(new TableRow({ cantSplit: true, children: [pcell('☐', 0), pcell(String(i + 1), 1), pcell(p.code, 2, { bold: true }), pcell(p.name, 3), pcell(p.secs.join(', '), 4)] })));
  out.push(new Table({ width: { size: W_ALL, type: WidthType.DXA }, columnWidths: PW, rows: prow }));
  out.push(para(`**No IXL match:** ${u.noIxl}`, { spacing: { before: 200, after: 120 } }));
  out.push(new Paragraph({ children: [new TextRun({ text: 'Self-test tip: cover the Notes column, answer every cue aloud, then redo each worked example on blank paper without looking. Any cue you miss twice goes on a flash card.', italics: true })] }));

  return new Document({
    creator: 'Physics course project', title: `Cornell Notes: ${u.title}`,
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    numbering: { config: [
      { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] },
      { reference: 'steps', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 420, hanging: 320 } } } }] },
    ] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `${u.title} Cornell Notes | Page `, size: 16, color: GRAY }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: GRAY })] })] }) },
      children: out,
    }],
  });
}

(async () => {
  for (const u of units) {
    const dir = path.join(ROOT, 'units', u.dir);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `cornell-notes-${u.dir.slice(3)}.docx`);
    fs.writeFileSync(file, await Packer.toBuffer(buildUnit(u)));
    console.log('wrote', path.relative(ROOT, file));
  }
})();
