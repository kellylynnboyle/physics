// Builds one Cornell-notes .docx per unit from tools/content/*.js
// Usage: node tools/build_notes.js   (run tools/diagrams.py first)
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  AlignmentType, LevelFormat, ImageRun, PageBreak, Footer, PageNumber, VerticalAlign,
} = require('docx');

const ROOT = path.join(__dirname, '..');
const NAVY = '1F3864', PURPLE = '5B2C83', FONT = 'Calibri';
const BODY = 21; // 10.5pt
const units = fs.readdirSync(path.join(__dirname, 'content')).filter(f => f.endsWith('.js')).sort()
  .map(f => require(path.join(__dirname, 'content', f)));

// **bold** markup -> runs
function runs(text, opts = {}) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(part => {
    const bold = part.startsWith('**');
    return new TextRun({ text: bold ? part.slice(2, -2) : part, bold: bold || opts.bold, font: FONT, size: opts.size || BODY, color: opts.color, italics: opts.italics });
  });
}
const P = (text, o = {}) => new Paragraph({
  children: runs(text, o), spacing: { before: o.before || 0, after: o.after === undefined ? 60 : o.after },
  alignment: o.align, keepNext: o.keepNext, indent: o.indent, border: o.border,
  numbering: o.bullet ? { reference: 'bul', level: 0 } : undefined,
});
const rule = color => ({ bottom: { style: BorderStyle.SINGLE, size: 12, color, space: 2 } });
const thin = { style: BorderStyle.SINGLE, size: 4, color: '8EA9DB' };
const borders = { top: thin, bottom: thin, left: thin, right: thin };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const cell = (children, width, o = {}) => new TableCell({
  children, width: { size: width, type: WidthType.DXA }, columnSpan: o.span, borders: o.borders || borders,
  shading: o.fill ? { type: ShadingType.CLEAR, fill: o.fill, color: 'auto' } : undefined,
  margins: { top: 70, bottom: 70, left: 110, right: 110 }, verticalAlign: o.valign,
});
const row = (cells, o = {}) => new TableRow({ children: cells, cantSplit: true, tableHeader: o.header });
const W1 = 2700, W2 = 6660, WT = 9360;

// compress codes like "Physics D.1, D.2, D.3" -> "Physics D.1–3"
function compress(pairs) {
  const groups = new Map();
  for (const [code] of pairs) {
    const m = code.match(/^(.*) ([A-Z]+)\.(\d+)$/);
    const key = m ? `${m[1]} ${m[2]}` : code;
    if (!groups.has(key)) groups.set(key, new Set());
    if (m) groups.get(key).add(+m[3]);
  }
  const bySubject = new Map();
  for (const [key, set] of groups) {
    const sp = key.lastIndexOf(' ');
    const m = key.match(/^(.*) ([A-Z]+)$/);
    let subject = m ? m[1] : key.slice(0, sp), letter = m ? m[2] : key.slice(sp + 1);
    if (!m && /\(New!\)/.test(key)) { const mm = key.match(/^(.*) ([A-Z]+ \(New!\))$/); subject = mm[1]; letter = mm[2]; }
    const nums = [...set].sort((a, b) => a - b); const parts = [];
    for (let i = 0; i < nums.length; i++) {
      let j = i; while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
      parts.push(j > i ? `${letter}.${nums[i]}–${nums[j]}` : `${letter}.${nums[i]}`); i = j;
    }
    if (!nums.length) parts.push(letter);
    if (!bySubject.has(subject)) bySubject.set(subject, []);
    bySubject.get(subject).push(...parts);
  }
  return [...bySubject].map(([s, p]) => `${s} ${p.join(', ')}`).join('; ');
}

function build(u) {
  const kids = [];
  // ---------- Cover ----------
  kids.push(new Paragraph({ children: [new TextRun({ text: `Cornell Notes: ${u.title}`, bold: true, size: 36, color: NAVY, font: FONT })], spacing: { after: 40 } }));
  kids.push(P(u.subtitle, { italics: true, size: 20, after: 100 }));
  kids.push(P('Name: ______________________________    Period: ________    Date: ______________', { size: 20, after: 120 }));
  kids.push(P('Learning Targets', { bold: true, color: NAVY, size: 22, after: 30 }));
  u.targets.forEach(t => kids.push(P(t, { bullet: true, size: 19, after: 10 })));
  kids.push(new Paragraph({ children: [new TextRun({ text: 'Essential Question: ', bold: true, color: NAVY, font: FONT, size: 20 }), new TextRun({ text: u.eq, italics: true, font: FONT, size: 20 })], spacing: { before: 100, after: 100 } }));
  kids.push(P('OUTLINE', { bold: true, color: NAVY, size: 24, border: rule(NAVY), after: 80 }));
  u.sections.forEach(s => {
    kids.push(P(s.h, { bold: true, color: NAVY, size: 20, after: 0, keepNext: true }));
    kids.push(P(s.cues.map(c => c.q).join(' • '), { size: 17, indent: { left: 280 }, after: 0, keepNext: s.ixl.length > 0 }));
    kids.push(P(s.ixl.length ? `IXL: ${compress(s.ixl)}` : 'IXL: no matching skill (see Concept Builders note)', { size: 17, color: PURPLE, indent: { left: 280 }, after: 50 }));
  });
  kids.push(P('Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip', { size: 17, bold: true, color: NAVY, before: 40 }));
  kids.push(new Paragraph({ children: [new PageBreak()] }));

  // ---------- Cornell table ----------
  const rows = [row([
    cell([P('CUES / QUESTIONS', { bold: true, color: NAVY, after: 0 })], W1, { fill: 'D9E2F3' }),
    cell([P('NOTES', { bold: true, color: NAVY, after: 0 })], W2, { fill: 'D9E2F3' }),
  ], { header: true })];
  u.sections.forEach(s => {
    rows.push(row([cell([P(s.h, { bold: true, color: NAVY, size: 24, after: 0, keepNext: true })], WT, { span: 2, fill: 'D9E2F3' })]));
    s.cues.forEach((c, ci) => {
      const last = ci === s.cues.length - 1; // keep the last cue row with the IXL box below it
      rows.push(row([
        cell([P(c.q, { bold: true, color: NAVY, after: 0, keepNext: last })], W1, { fill: 'EEF3FA' }),
        cell(c.n.map(line => P(line, { bullet: true, after: 30, keepNext: last })), W2),
      ]));
    });
    const ix = [new Paragraph({ children: [new TextRun({ text: 'IXL PRACTICE (goal: SmartScore 80+)', bold: true, color: PURPLE, font: FONT, size: BODY })], spacing: { after: 30 } })];
    s.ixl.forEach(([code, name]) => ix.push(P(`**${code}** ${name}`, { bullet: true, after: 20 })));
    if (s.noIxl) ix.push(P(s.noIxl, { italics: true, after: 0 }));
    rows.push(row([cell(ix, WT, { span: 2, fill: 'EDE4F5' })]));
  });
  rows.push(row([cell([P('MEMORY TRICKS', { bold: true, color: '375623', after: 30, keepNext: true }), ...u.tricks.map(t => P(t[0], { bullet: true, after: 20, keepNext: true }))], WT, { span: 2, fill: 'E2EFDA' })]));
  rows.push(row([cell([P('SUMMARY', { bold: true, color: '7F6000', after: 30 }), P(u.summary, { after: 0 })], WT, { span: 2, fill: 'FFF2CC' })]));
  kids.push(new Table({ width: { size: WT, type: WidthType.DXA }, columnWidths: [W1, W2], rows }));

  // ---------- Visual Memory Aids ----------
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(P('VISUAL MEMORY AIDS', { bold: true, color: NAVY, size: 28, border: rule(NAVY), after: 60 }));
  kids.push(P('Each panel shows a diagram, one sentence saying what it shows, and the matching rule. Redraw each one from memory.', { italics: true, size: 19, after: 120 }));
  const vrows = [];
  for (let i = 0; i < u.visuals.length; i += 2) {
    vrows.push(new TableRow({ cantSplit: true, children: [0, 1].map(k => {
      const v = u.visuals[i + k];
      if (!v) return cell([P('')], WT / 2, { borders: noBorders });
      const img = fs.readFileSync(path.join(ROOT, 'assets', 'diagrams', v.img + '.png'));
      return cell([
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new ImageRun({ type: 'png', data: img, transformation: { width: 290, height: 220 }, altText: { title: v.img, description: v.says, name: v.img } })] }),
        P(v.says, { size: 19, after: 30 }),
        P(v.rule, { bold: true, color: NAVY, size: 21, after: 160, align: AlignmentType.CENTER }),
      ], WT / 2, { borders: noBorders });
    }) }));
  }
  kids.push(new Table({ width: { size: WT, type: WidthType.DXA }, columnWidths: [WT / 2, WT / 2], rows: vrows }));

  // ---------- Memory Tricks & Study Methods ----------
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(new Paragraph({ children: [new TextRun({ text: 'MEMORY TRICKS & STUDY METHODS', bold: true, color: '375623', size: 28, font: FONT })], shading: { type: ShadingType.CLEAR, fill: 'E2EFDA', color: 'auto' }, spacing: { after: 140 } }));
  kids.push(P('Rules of thumb for this unit', { bold: true, color: NAVY, size: 24, after: 60 }));
  u.tricks.forEach(t => kids.push(P(`**${t[0]}** Use it for: ${t[1]}`, { bullet: true, after: 70 })));
  kids.push(P('How to study these notes', { bold: true, color: NAVY, size: 24, before: 200, after: 60 }));
  [
    '**Cover the Notes column** and answer each cue question aloud, from memory.',
    '**Check and mark misses.** Uncover the notes, compare, and put a dot next to any cue you missed.',
    '**Redraw each Visual Memory Aid** from memory, then check the labels and the rule.',
    '**Repeat the next day and again a few days later.** Recall spread over several days builds retention that rereading does not.',
    '**Finish the IXL plan** to SmartScore 80+ before the test, then take the unit quiz and review every explanation.',
  ].forEach((s, i) => kids.push(new Paragraph({ children: runs(s), numbering: { reference: 'num', level: 0, instance: u.num }, spacing: { after: 70 } })));

  // ---------- IXL Practice Plan ----------
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(P('IXL PRACTICE PLAN', { bold: true, color: PURPLE, size: 28, border: rule(PURPLE), after: 60 }));
  kids.push(P('Reach SmartScore 80+ on every skill before the test. Work top to bottom: lab and measurement basics first, then the core topics from easiest to hardest.', { size: 20, after: 120 }));
  const pw = [700, 500, 1900, 4860, 1400];
  const hc = (t, w) => cell([P(t, { bold: true, color: PURPLE, after: 0, size: 20 })], w, { fill: 'EDE4F5' });
  const prow = [new TableRow({ tableHeader: true, cantSplit: true, children: ['Done', '#', 'Skill', 'Skill name', 'Notes section'].map((t, i) => hc(t, pw[i])) })];
  u.plan.forEach(([code, name, sec], i) => prow.push(new TableRow({ cantSplit: true, children: [
    cell([P('☐', { after: 0, align: AlignmentType.CENTER })], pw[0]), cell([P(String(i + 1), { after: 0, size: 20 })], pw[1]),
    cell([P(code, { after: 0, bold: true, size: 20 })], pw[2]), cell([P(name, { after: 0, size: 20 })], pw[3]), cell([P(sec, { after: 0, size: 20 })], pw[4]),
  ] })));
  kids.push(new Table({ width: { size: WT, type: WidthType.DXA }, columnWidths: pw, rows: prow }));
  kids.push(P(u.noMatch, { size: 20, before: 160, after: 100 }));
  kids.push(P('IXL skill codes were copied from the live IXL Physics, Grade 8 science, and Precalculus pages on November 30, 2026 and rechecked against the live pages on December 3, 2026. IXL renumbers skills from time to time, so search by skill name if a code does not match.', { size: 18, color: '595959', after: 100 }));
  kids.push(P('Self-test tip: cover the Notes column, answer every cue aloud, and redo each worked example on blank paper before you look at the solution.', { italics: true, size: 20 }));

  const doc = new Document({
    creator: 'Physics course project', title: `Cornell Notes: ${u.title}`,
    styles: { default: { document: { run: { font: FONT, size: BODY } } } },
    numbering: { config: [
      { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] },
      { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 400, hanging: 300 } } } }] },
    ] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
        new TextRun({ text: `${u.title} Cornell Notes | Page `, size: 16, color: '808080', font: FONT }),
        new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '808080', font: FONT }),
      ] })] }) },
      children: kids,
    }],
  });
  const dir = path.join(ROOT, 'units', u.id);
  fs.mkdirSync(dir, { recursive: true });
  const out = path.join(dir, `Cornell-Notes-${u.title.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-').replace(/-$/, '')}.docx`);
  return Packer.toBuffer(doc).then(buf => { fs.writeFileSync(out, buf); console.log('wrote', path.relative(ROOT, out)); });
}

Promise.all(units.map(build)).catch(e => { console.error(e); process.exit(1); });
