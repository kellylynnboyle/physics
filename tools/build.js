// Builds every generated file in this project from tools/content/*.js.
//   node tools/build.js          (run python3 tools/diagrams.py first if diagrams changed)
// Outputs: README.md, docs/*.md, units/*/{README,cornell-notes,practice-problems,quiz}.md,
//          units/*/Cornell-Notes-*.docx, quizzes/index.html
const fs = require('fs');
const path = require('path');
const D = require('docx');

const ROOT = path.join(__dirname, '..');
const UNITS = ['kinematics', 'projectile', 'newton', 'momentum', 'energy'].map((n) => require('./content/' + n));
// Subscripts: content writes v_f, F_net, vᵢ, vₓ. tokens() splits them out so each output format can set them properly.
function tokens(text) {
  const out = []; let last = 0, m; const re = /([ᵢₓ])|(?<=[A-Za-z])_([A-Za-z]+)/g;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: text.slice(last, m.index) });
    out.push({ t: m[1] ? (m[1] === 'ᵢ' ? 'i' : 'x') : m[2], sub: true });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ t: text.slice(last) });
  return out;
}
const subHtml = (s) => tokens(s).map((k) => (k.sub ? `<sub>${k.t}</sub>` : k.t)).join('');
const write = (rel, text) => {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, rel.endsWith('.md') ? subHtml(text) : text);
};

// ---------------------------------------------------------------- IXL helpers
const CATALOG = Object.values(require('./content/ixl')); // listed in the order IXL shows them
const COURSE_ORDER = { 'Grade 8': 0, Physics: 1, Precalculus: 2 };
const code = (x) => (x.n == null ? `${x.c} ${x.s} (New)` : `${x.c} ${x.s}.${x.n}`);
function ranges(list) {
  // "Physics C.1, D.1–4; Grade 8 H.1–7"
  const by = new Map();
  for (const x of list) {
    if (!by.has(x.c)) by.set(x.c, new Map());
    const m = by.get(x.c);
    if (!m.has(x.s)) m.set(x.s, new Set());
    m.get(x.s).add(x.n);
  }
  const parts = [];
  for (const [c, m] of by) {
    const bits = [];
    for (const [s, set] of m) {
      const nums = [...set].filter((n) => n != null).sort((a, b) => a - b);
      let i = 0;
      while (i < nums.length) {
        let j = i;
        while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
        bits.push(i === j ? `${s}.${nums[i]}` : `${s}.${nums[i]}–${nums[j]}`);
        i = j + 1;
      }
      if (set.has(null)) bits.push(`${s} (New)`);
    }
    parts.push(`${c} ${bits.join(', ')}`);
  }
  return parts.join('; ');
}
function plan(u) {
  const seen = new Map();
  u.sections.forEach((s, i) => (s.ixl || []).forEach((x) => { if (!seen.has(code(x))) seen.set(code(x), { x, sec: i + 1 }); }));
  return [...seen.values()].sort((a, b) =>
    a.x.g - b.x.g || COURSE_ORDER[a.x.c] - COURSE_ORDER[b.x.c] || CATALOG.indexOf(a.x) - CATALOG.indexOf(b.x));
}
const STUDY = [
  'Cover the Notes column and answer each cue question aloud.',
  'Uncover, check, and mark every cue you missed.',
  'Redraw each Visual Memory Aid from memory, then compare it with the original.',
  'Repeat the next day and again a few days later. Recall spread over several days builds memory that rereading does not.',
  'Finish the IXL practice plan to SmartScore 80+ before the test.',
];
const SELF_TEST = 'Self-test tip: cover the Notes column, answer the cues aloud, and redo each worked example on blank paper before checking the answer.';
const LAST_OUTLINE = 'Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip';

// ---------------------------------------------------------------- Markdown
const QUIZ_URL = (u) => `../../quizzes/index.html#${u.id}`;
function unitReadme(u) {
  const L = [];
  L.push(`# Unit ${u.num}: ${u.title}`, '', `*${u.subtitle}*`, '');
  L.push(`**Suggested pacing:** ${u.pacing}  `, `**NGSS:** ${u.ngss.join(', ')}  `, `**Essential question:** ${u.essentialQuestion}`, '');
  L.push('## In this folder', '');
  L.push(`- [Cornell notes (Word, print-ready)](Cornell-Notes-${u.title.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-')}.docx) and [Cornell notes (web view)](cornell-notes.md)`);
  L.push('- [Practice problems with worked answers](practice-problems.md)');
  L.push(`- [Most-missed quiz, printable](quiz.md) and the [interactive quiz](${QUIZ_URL(u)}) (open \`quizzes/index.html\` in a browser)`, '');
  L.push('## Unit checklist', '');
  ['Read the Cornell notes and highlight the bold terms', 'Self-test: cover the Notes column and answer every cue aloud', 'Redraw the Visual Memory Aids from memory',
    'Complete the practice problems (Foundational and Core at minimum)', 'Finish the IXL practice plan to SmartScore 80+', 'Score 80% or higher on the most-missed quiz',
    'Complete the lab and hand in the lab report', 'Pass the unit assessment'].forEach((t) => L.push(`- [ ] ${t}`));
  L.push('', '## Key concepts to master', '', '| Concept | What students need to know |', '|---|---|');
  u.concepts.forEach(([a, b]) => L.push(`| **${a}** | ${b} |`));
  L.push('', '## Learning targets', '');
  u.targets.forEach((t) => L.push(`- ${t}`));
  L.push('', '## Learning objectives and assessment criteria', '', '| ID | Objective | Evidence of mastery |', '|---|---|---|');
  u.objectives.forEach(([id, o, c]) => L.push(`| ${id} | ${o} | ${c} |`));
  L.push('', `**NGSS connection.** ${u.ngssNote}`, '');
  L.push('## Learning resources', '', '| Resource | How to use it |', '|---|---|');
  u.resources.forEach(([n, url, use]) => L.push(`| [${n}](${url}) | ${use} |`));
  L.push('', '## Real-world applications', '');
  u.applications.forEach((a) => L.push(`- ${a}`));
  L.push('', '## Lab', '');
  const lab = u.sections[u.sections.length - 1];
  lab.rows.forEach((r) => { L.push(`**${r.cue}**`, ''); r.notes.forEach((n) => L.push(`- ${n}`)); L.push(''); });
  L.push('---', `[Back to the project outline](../../README.md)`, '');
  return L.join('\n');
}
function notesMd(u) {
  const L = [];
  L.push(`# Cornell Notes: ${u.title}`, '', `*${u.subtitle}*`, '', 'Name: ____________________  Period: ______  Date: __________', '');
  L.push('> Print-ready version: the Word file in this folder. This page is the same content for reading on screen.', '');
  L.push('## Learning targets', '');
  u.targets.forEach((t) => L.push(`- ${t}`));
  L.push('', `**Essential question:** ${u.essentialQuestion}`, '');
  u.sections.forEach((s, i) => {
    L.push(`## ${i + 1}. ${s.title}`, '', '| Cues / Questions | Notes |', '|---|---|');
    s.rows.forEach((r) => L.push(`| **${r.cue}** | ${r.notes.map((n) => '• ' + n.replace(/\|/g, '\\|')).join('<br>')} |`));
    L.push('', '**IXL practice (goal: SmartScore 80+)**', '');
    (s.ixl || []).forEach((x) => L.push(`- **${code(x)}** ${x.name}`));
    if (s.ixlNote) L.push(`- *${s.ixlNote}*`);
    L.push('');
  });
  L.push('## Memory tricks', '', '| Trick | When to use it |', '|---|---|');
  u.mnemonics.forEach(([a, b]) => L.push(`| **${a}** | ${b} |`));
  L.push('', '## Summary', '', u.summary, '', '## Visual memory aids', '');
  u.visuals.forEach(([f, shows, rule]) => L.push(`![${shows.replace(/_/g, ' ')}](images/${f})`, '', `${shows}  `, `**${rule}**`, ''));
  L.push('## Study method', '');
  STUDY.forEach((s, i) => L.push(`${i + 1}. ${s}`));
  L.push('', '## IXL practice plan', '', 'Reach SmartScore 80+ on each skill before the test.', '', '| Done | # | Skill | Skill name | Notes section |', '|---|---|---|---|---|');
  plan(u).forEach((p, i) => L.push(`| ☐ | ${i + 1} | ${code(p.x)} | ${p.x.name} | ${p.sec} |`));
  L.push('', `**No IXL match:** ${u.noIxl}`, '', `*${SELF_TEST}*`, '');
  return L.join('\n');
}
function problemsMd(u) {
  const L = [`# Practice Problems: ${u.title}`, '', 'Use g = 9.8 m/s². Show the GUESS steps: Givens, Unknown, Equation, Substitute, Solve. Try each problem before opening its answer.', ''];
  ['Foundational', 'Core', 'Challenge'].forEach((lvl) => {
    L.push(`## ${lvl}`, '');
    u.problems.forEach(([l, q, a], i) => { if (l === lvl) L.push(`**${i + 1}.** ${q}`, '', '<details><summary>Answer</summary>', '', a, '', '</details>', ''); });
  });
  L.push('---', `[Back to Unit ${u.num}](README.md)`, '');
  return L.join('\n');
}
function quizMd(u) {
  const L = [`# Most-Missed Questions: ${u.title}`, '', `Ten questions built around the mistakes students make most often in this unit. The [interactive version](${QUIZ_URL(u)}) gives feedback after each answer.`, ''];
  u.quiz.forEach((q, i) => { L.push(`**${i + 1}.** ${q.q}`, ''); q.c.forEach((c, j) => L.push(`- ${'ABCD'[j]}. ${c}`)); L.push(''); });
  L.push('## Answer key', '', '| # | Answer | Why | Common mistake |', '|---|---|---|---|');
  u.quiz.forEach((q, i) => L.push(`| ${i + 1} | ${'ABCD'[q.a]} | ${q.why} | ${q.trap} |`));
  L.push('');
  return L.join('\n');
}

// ---------------------------------------------------------------- Word (.docx)
const NAVY = '1F3864', PURPLE = '5B2C83', BLUE = 'D9E2F3', CUE = 'EEF3FA', LILAC = 'EDE4F5', GREEN = 'E2EFDA', YELLOW = 'FFF2CC';
const FONT = 'Calibri';
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType } = D;
function runs(text, o = {}) {
  const out = [];
  text.split('**').forEach((part, i) => tokens(part).forEach((k) => out.push(new TextRun({ text: k.t, subScript: k.sub, bold: i % 2 === 1 || o.bold, italics: o.italics, color: o.color, size: o.size || 21, font: FONT }))));
  return out;
}
const para = (text, o = {}) => new Paragraph({ children: runs(text, o), spacing: { before: o.before || 0, after: o.after ?? 40 }, keepNext: o.keepNext, alignment: o.align,
  indent: o.indent ? { left: o.indent } : undefined, border: o.rule ? { bottom: { style: BorderStyle.SINGLE, size: 8, color: o.rule, space: 2 } } : undefined,
  shading: o.fill ? { type: ShadingType.CLEAR, fill: o.fill, color: 'auto' } : undefined, pageBreakBefore: o.pageBreak });
const bullet = (text, o = {}) => new Paragraph({ children: runs(text, o), numbering: { reference: 'bul', level: 0 }, spacing: { after: 30 }, keepNext: o.keepNext });
const thin = { style: BorderStyle.SINGLE, size: 4, color: '8EA9C9' };
const borders = { top: thin, bottom: thin, left: thin, right: thin };
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const cell = (children, w, o = {}) => new TableCell({ children, width: { size: w, type: WidthType.DXA }, columnSpan: o.span, borders: o.borders || borders,
  shading: o.fill ? { type: ShadingType.CLEAR, fill: o.fill, color: 'auto' } : undefined, margins: { top: 60, bottom: 60, left: 100, right: 100 }, verticalAlign: o.valign });
const row = (cells, o = {}) => new TableRow({ children: cells, cantSplit: true, tableHeader: o.header });
const W1 = 2700, W2 = 6660, WT = 9360;
const full = (children, fill) => row([cell(children, WT, { span: 2, fill })]);
function pngSize(file) { const b = fs.readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }

function docx(u) {
  const body = [];
  // 1. Cover page
  body.push(para(`Cornell Notes: ${u.title}`, { size: 36, bold: true, color: NAVY, after: 20 }));
  body.push(para(u.subtitle, { italics: true, size: 20, after: 80 }));
  body.push(para('Name: ______________________________   Period: ________   Date: ______________', { size: 20, after: 100 }));
  body.push(para('Learning Targets', { bold: true, color: NAVY, size: 22, after: 20 }));
  u.targets.forEach((t) => body.push(bullet(t, { size: 19 })));
  body.push(para(`**Essential Question:** ${u.essentialQuestion}`, { size: 20, before: 60, after: 80 }));
  body.push(para('OUTLINE', { bold: true, color: NAVY, size: 22, rule: NAVY, after: 60 }));
  u.sections.forEach((s, i) => {
    body.push(para(`${i + 1}. ${s.title}`, { bold: true, color: NAVY, size: 20, after: 0, keepNext: true }));
    body.push(para(s.rows.map((r) => r.cue).join(' • '), { size: 17, indent: 280, after: 0, keepNext: true }));
    body.push(para(s.ixl && s.ixl.length ? `IXL: ${ranges(s.ixl)}` : 'IXL: no matching skill', { size: 17, color: PURPLE, indent: 280, after: 50 }));
  });
  body.push(para(LAST_OUTLINE, { size: 18, bold: true, color: NAVY, before: 40 }));

  // 2. Cornell table
  const rows = [row([cell([para('CUES / QUESTIONS', { bold: true, color: NAVY, size: 20, after: 0 })], W1, { fill: BLUE }), cell([para('NOTES', { bold: true, color: NAVY, size: 20, after: 0 })], W2, { fill: BLUE })], { header: true })];
  u.sections.forEach((s, i) => {
    rows.push(full([para(`${i + 1}. ${s.title}`, { bold: true, color: NAVY, size: 24, after: 0, keepNext: true })], BLUE));
    s.rows.forEach((r, k) => { const kn = k === s.rows.length - 1; rows.push(row([cell([para(r.cue, { bold: true, color: NAVY, after: 0, keepNext: kn })], W1, { fill: CUE }), cell(r.notes.map((n) => bullet(n, { keepNext: kn })), W2)])); });
    const ix = [para('IXL PRACTICE (goal: SmartScore 80+)', { bold: true, color: PURPLE, size: 19, after: 30 })];
    (s.ixl || []).forEach((x) => ix.push(bullet(`**${code(x)}** ${x.name}`, { size: 19 })));
    if (s.ixlNote) ix.push(para(s.ixlNote, { italics: true, size: 19, after: 0 }));
    rows.push(full(ix, LILAC));
  });
  rows.push(full([para('MEMORY TRICKS', { bold: true, color: '375623', size: 22, after: 30 }), ...u.mnemonics.map(([a]) => bullet(a))], GREEN));
  rows.push(full([para('SUMMARY', { bold: true, color: '7F6000', size: 22, after: 30 }), para(u.summary, { after: 0 })], YELLOW));
  const table = new Table({ width: { size: WT, type: WidthType.DXA }, columnWidths: [W1, W2], rows });

  // 6. Visual memory aids
  const vis = [para('VISUAL MEMORY AIDS', { bold: true, color: NAVY, size: 28, rule: NAVY, after: 120, pageBreak: true })];
  const panel = ([f, shows, rule]) => {
    const file = path.join(ROOT, 'units', u.dir, 'images', f);
    const [w, h] = pngSize(file);
    let pw = 280, ph = Math.round((280 * h) / w);
    if (ph > 215) { ph = 215; pw = Math.round((215 * w) / h); }
    return cell([
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, keepNext: true, children: [new D.ImageRun({ type: 'png', data: fs.readFileSync(file), transformation: { width: pw, height: ph }, altText: { title: f, description: shows, name: f } })] }),
      para(shows, { size: 19, after: 30, align: AlignmentType.CENTER, keepNext: true }),
      para(rule, { size: 20, bold: true, color: NAVY, align: AlignmentType.CENTER, after: 160 }),
    ], 4680, { borders: noBorders, valign: D.VerticalAlign.TOP });
  };
  const vrows = [];
  for (let i = 0; i < u.visuals.length; i += 2) vrows.push(row([panel(u.visuals[i]), u.visuals[i + 1] ? panel(u.visuals[i + 1]) : cell([para('')], 4680, { borders: noBorders })]));
  vis.push(new Table({ width: { size: WT, type: WidthType.DXA }, columnWidths: [4680, 4680], rows: vrows, borders: { ...noBorders, insideHorizontal: none, insideVertical: none } }));

  // 7. Memory tricks and study methods
  const mem = [para('MEMORY TRICKS & STUDY METHODS', { bold: true, color: '375623', size: 28, fill: GREEN, after: 140, pageBreak: true })];
  mem.push(para('Tricks and rules of thumb', { bold: true, color: NAVY, size: 23, after: 60 }));
  u.mnemonics.forEach(([a, b]) => mem.push(bullet(`**${a}.** Use it for: ${b}`)));
  mem.push(para('How to study these notes', { bold: true, color: NAVY, size: 23, before: 200, after: 60 }));
  STUDY.forEach((s, i) => mem.push(new Paragraph({ children: runs(s), numbering: { reference: 'num', level: 0 }, spacing: { after: 50 } })));

  // 8-10. IXL practice plan
  const PW = [700, 500, 1900, 4860, 1400];
  const pc = (t, w, o = {}) => cell([para(t, { size: 19, after: 0, bold: o.bold, color: o.color, align: o.align })], w, { fill: o.fill });
  const prow = [row(['Done', '#', 'Skill', 'Skill name', 'Notes section'].map((t, i) => pc(t, PW[i], { bold: true, color: PURPLE, fill: LILAC })), { header: true })];
  plan(u).forEach((p, i) => prow.push(row([pc('☐', PW[0], { align: AlignmentType.CENTER }), pc(String(i + 1), PW[1]), pc(code(p.x), PW[2], { bold: true }), pc(p.x.name, PW[3]), pc(String(p.sec), PW[4])])));
  const ixl = [para('IXL PRACTICE PLAN', { bold: true, color: PURPLE, size: 28, rule: PURPLE, after: 100, pageBreak: true }),
    para('Reach SmartScore 80+ on each skill before the test. Work down the list in order: lab and measurement basics first, then vectors, then the core skills.', { after: 120 }),
    new Table({ width: { size: WT, type: WidthType.DXA }, columnWidths: PW, rows: prow }),
    para(`**No IXL match:** ${u.noIxl}`, { before: 160, after: 100 }),
    para(SELF_TEST, { italics: true })];

  const doc = new D.Document({
    creator: 'Physics learning project', title: `Cornell Notes: ${u.title}`,
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    numbering: { config: [
      { reference: 'bul', levels: [{ level: 0, format: D.LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 260, hanging: 200 } } } }] },
      { reference: 'num', levels: [{ level: 0, format: D.LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 300 } } } }] },
    ] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new D.Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `${u.title} Cornell Notes | Page `, size: 16, color: '808080', font: FONT }), new TextRun({ children: [D.PageNumber.CURRENT], size: 16, color: '808080', font: FONT })] })] }) },
      children: [...body, new Paragraph({ children: [new D.PageBreak()] }), table, ...vis, ...mem, ...ixl],
    }],
  });
  return D.Packer.toBuffer(doc);
}

// ---------------------------------------------------------------- Project-level docs
const SEM2 = ['Electricity', 'Magnetism', 'Waves', 'Light', 'Plate tectonics', 'Earthquakes', 'Nuclear physics'];
function rootReadme() {
  const L = [];
  L.push('# Physics: Semester 1 Learning Project', '',
    'A complete, shareable study project for 11th grade Physics covering the five first-semester units: kinematics, projectile motion, Newton\'s laws, momentum, and work and energy. The learning goals follow the Next Generation Science Standards for California (high school Physics and Earth Science course model).', '',
    'This course provides lab experience, real-world connections and a theoretical framework for each topic. Every unit here has the same five parts: key concepts, Cornell notes, practice problems, a quiz on the most-missed questions, and objectives with assessment criteria.', '');
  L.push('## Start here', '', '| I am a... | Do this |', '|---|---|',
    '| **Student** | Open your unit below, print the Cornell notes (Word file), then work down the unit checklist. Track yourself with the [progress tracker](docs/PROGRESS-TRACKER.md). |',
    '| **Instructor** | Read [objectives and assessment criteria](docs/ASSESSMENT.md) and the [NGSS alignment](docs/NGSS-ALIGNMENT.md). Each unit folder has a printable quiz with an answer key that names the misconception behind each wrong answer. |', '');
  L.push('## Units', '', '| # | Unit | Pacing | NGSS | Notes | Practice | Quiz |', '|---|---|---|---|---|---|---|');
  UNITS.forEach((u) => L.push(`| ${u.num} | [${u.title}](units/${u.dir}/README.md) | ${u.pacing} | ${u.ngss.join(', ')} | [Word](units/${u.dir}/Cornell-Notes-${u.title.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-')}.docx) · [web](units/${u.dir}/cornell-notes.md) | [problems](units/${u.dir}/practice-problems.md) | [printable](units/${u.dir}/quiz.md) |`));
  L.push('', 'Total: 18 weeks. The **interactive quiz** for all five units is one file, [`quizzes/index.html`](quizzes/index.html). Download it and open it in any browser; it works offline and remembers each student\'s best score on their own device.', '');
  L.push('## Project outline and master checklist', '');
  UNITS.forEach((u) => {
    L.push(`### Unit ${u.num}: ${u.title} (${u.pacing})`, '', `*Essential question: ${u.essentialQuestion}*`, '', '**Key concepts**', '');
    u.concepts.forEach(([a]) => L.push(`- [ ] ${a}`));
    L.push('', '**Learning objectives**', '');
    u.objectives.forEach(([id, o]) => L.push(`- [ ] **${id}** ${o}`));
    L.push('', '**Work to complete**', '', '- [ ] Cornell notes read and self-tested', '- [ ] Practice problems (Foundational and Core)', '- [ ] IXL practice plan at SmartScore 80+', '- [ ] Most-missed quiz at 80% or higher',
      `- [ ] Lab: ${u.sections[u.sections.length - 1].rows[0].cue.replace(/\?$/, '')}`, '- [ ] Unit assessment', '');
    L.push(`**Real-world connections:** ${u.applications.slice(0, 3).map((a) => a.replace(/\.$/, '')).join('; ')}.`, '');
  });
  L.push('## Project structure', '', '```', 'README.md                     this outline and master checklist', 'docs/', '  ASSESSMENT.md               objectives, evidence of mastery, proficiency scale, grading',
    '  NGSS-ALIGNMENT.md           which standard each unit serves', '  PROGRESS-TRACKER.md         printable tracker for students and instructors', 'units/',
    ...UNITS.map((u) => `  ${u.dir}/`), '    README.md                 unit overview: concepts, objectives, resources, applications, lab', '    Cornell-Notes-*.docx      print-ready Cornell notes',
    '    cornell-notes.md          the same notes for reading on screen', '    practice-problems.md      tiered problems with worked answers', '    quiz.md                   printable most-missed quiz with answer key',
    '    images/                   diagrams used in the notes', 'quizzes/index.html            interactive quiz for all five units', 'tools/                        content source and build scripts', '```', '');
  L.push('## How progress is tracked', '', 'Each objective is scored on a 4-point proficiency scale (1 Beginning, 2 Developing, 3 Proficient, 4 Extending). A unit is complete when every objective is at 3 or higher, the most-missed quiz is at 80% or higher, and the IXL plan is at SmartScore 80+. Details and rubrics are in [docs/ASSESSMENT.md](docs/ASSESSMENT.md).', '');
  L.push('## Semester 2 (planned, not yet built)', '', SEM2.map((s) => `- [ ] ${s}`).join('\n'), '', 'These will follow the same five-part unit structure.', '');
  L.push('## Notes for instructors', '',
    '- **Learning targets and essential questions** were written from the unit content. Check them against the targets you post in class and edit `tools/content/*.js` to match.',
    '- **"Most-missed" questions** are built from well-documented student misconceptions in introductory mechanics (the kind probed by the Force Concept Inventory and The Physics Classroom\'s concept checks). They are not drawn from this class\'s own test data. Swap in your own item-analysis results as you collect them.',
    '- **IXL codes** were copied from the live IXL Physics, Precalculus and Grade 8 Science pages on 11 December 2026. IXL renumbers skills from time to time; skills IXL marks "New!" have no number yet and are listed as "(New)".',
    '- **Labs** are suggestions that use common equipment. Substitute the labs your department already runs.', '',
    '## Rebuilding', '', 'All Markdown, Word and quiz files are generated from `tools/content/`. After editing content:', '', '```', 'python3 tools/diagrams.py   # only if a diagram changed (needs matplotlib)', 'node tools/build.js         # needs the docx npm package', '```', '',
    '## Sources', '', '- [NGSS for California Public Schools, K-12](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp), California Department of Education', '- [IXL Physics](https://www.ixl.com/science/physics), [IXL Precalculus](https://www.ixl.com/math/precalculus), [IXL Grade 8 Science](https://www.ixl.com/science/grade-8)',
    '- [The Physics Classroom](https://www.physicsclassroom.com/), [PhET Interactive Simulations](https://phet.colorado.edu/), [OpenStax Physics](https://openstax.org/details/books/physics), [Khan Academy](https://www.khanacademy.org/science/highschool-physics)', '');
  return L.join('\n');
}
function assessmentMd() {
  const L = ['# Learning Objectives and Assessment Criteria', '', 'Use this page to decide whether a student has mastered each objective and to keep scoring consistent across the five units.', '',
    '## Proficiency scale', '', '| Level | Name | What it looks like |', '|---|---|---|',
    '| 4 | Extending | Solves unfamiliar or multi-step problems, explains the reasoning, and can teach it to a classmate. |',
    '| 3 | Proficient | Meets the "evidence of mastery" for the objective without help. **This is the target.** |',
    '| 2 | Developing | Gets there with notes, hints or a worked example alongside; makes sign, unit or setup errors. |',
    '| 1 | Beginning | Can recall some vocabulary or formulas but cannot yet apply them. |', '',
    '## Evidence used for each unit', '', '| Evidence | Mastery threshold | Suggested weight |', '|---|---|---|',
    '| Cornell notes self-test (cue column recited aloud to a partner or teacher) | 80% of cues correct | 10% |', '| Practice problems (Foundational and Core) | Complete, with GUESS steps shown and corrections made | 15% |',
    '| IXL practice plan | SmartScore 80+ on each listed skill | 10% |', '| Most-missed quiz | 8 of 10 correct (retakes allowed; record the best score) | 10% |',
    '| Lab report or design project | 3 or higher on the lab rubric below | 25% |', '| Unit assessment | 70% or higher, and no objective below level 2 | 30% |', '',
    'Weights are a starting point; adjust them to your gradebook.', '',
    '## Lab report rubric', '', '| Criterion | 4 | 3 | 2 | 1 |', '|---|---|---|---|---|',
    '| Question and variables | Testable question; independent, dependent and controlled variables all correct | Variables correct; question could be sharper | One variable misidentified | Variables missing |',
    '| Data | Organized table, units, repeated trials, sensible significant figures | Table with units; few trials | Units or labels missing | Data incomplete |',
    '| Graph and analysis | Correct graph, best-fit line, slope or area interpreted with units | Correct graph; interpretation mostly right | Graph has axis or scale errors | No graph or analysis |',
    '| Claim, evidence, reasoning | Claim answers the question, cites data, and ties to the physics principle | Claim and evidence present; reasoning thin | Claim without supporting data | No conclusion |',
    '| Error and improvement | Names specific sources of error and a realistic fix | Names sources of error | "Human error" only | Not addressed |', ''];
  UNITS.forEach((u) => {
    L.push(`## Unit ${u.num}: ${u.title}`, '', `NGSS: ${u.ngss.join(', ')}`, '', '| ID | Objective | Evidence of mastery (level 3) | Where it is assessed |', '|---|---|---|---|');
    u.objectives.forEach(([id, o, c]) => L.push(`| ${id} | ${o} | ${c} | ${/lab|design|device|model/i.test(o + c) ? 'Lab or project' : 'Quiz, practice problems, unit assessment'} |`));
    L.push('');
  });
  return L.join('\n');
}
function trackerMd() {
  const L = ['# Progress Tracker', '', 'Name: ____________________  Period: ______', '', 'Score each objective from 1 to 4 (see the [proficiency scale](ASSESSMENT.md)). A unit is complete when every objective is at 3 or higher and all four checkpoint boxes are ticked.', ''];
  UNITS.forEach((u) => {
    L.push(`## Unit ${u.num}: ${u.title}`, '', '| Objective | First check (1-4) | Date | Recheck (1-4) | Date | Teacher initials |', '|---|---|---|---|---|---|');
    u.objectives.forEach(([id, o]) => L.push(`| **${id}** ${o} | | | | | |`));
    L.push('', '| Checkpoint | Target | My result | Done |', '|---|---|---|---|', '| Cornell notes self-test | 80% of cues | | ☐ |', '| IXL practice plan | SmartScore 80+ on every skill | | ☐ |', '| Most-missed quiz | 8 of 10 | | ☐ |', '| Unit assessment | 70% or higher | | ☐ |', '',
      'One thing I still find hard in this unit: ________________________________________', '');
  });
  L.push('## Semester summary', '', '| Unit | Objectives at 3+ | Quiz best score | Unit assessment | Complete |', '|---|---|---|---|---|');
  UNITS.forEach((u) => L.push(`| ${u.num}. ${u.title} | ____ of ${u.objectives.length} | ____ / 10 | ____ % | ☐ |`));
  L.push('');
  return L.join('\n');
}
function ngssMd() {
  const PE = {
    'HS-PS2-1': "Analyze data to support the claim that Newton's second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration.",
    'HS-PS2-2': 'Use mathematical representations to support the claim that the total momentum of a system of objects is conserved when there is no net force on the system.',
    'HS-PS2-3': 'Apply science and engineering ideas to design, evaluate, and refine a device that minimizes the force on a macroscopic object during a collision.',
    'HS-PS2-4': "Use mathematical representations of Newton's Law of Gravitation and Coulomb's Law to describe and predict the gravitational and electrostatic forces between objects.",
    'HS-PS3-1': 'Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known.',
    'HS-PS3-2': 'Develop and use models to illustrate that energy at the macroscopic scale can be accounted for as a combination of energy associated with the motions of particles (objects) and energy associated with the relative positions of particles (objects).',
    'HS-PS3-3': 'Design, build, and refine a device that works within given constraints to convert one form of energy into another form of energy.',
    'HS-ETS1-2': 'Design a solution to a complex real-world problem by breaking it down into smaller, more manageable problems that can be solved through engineering.',
    'HS-ETS1-3': 'Evaluate a solution to a complex real-world problem based on prioritized criteria and trade-offs that account for a range of constraints, including cost, safety, reliability, and aesthetics, as well as possible social, cultural, and environmental impacts.',
  };
  const L = ['# NGSS Alignment (California)', '', 'The learning goals for this course are the Next Generation Science Standards for California Public Schools. First-semester mechanics draws on the high school Physical Science performance expectations below, within the three-course model that pairs Physics with Earth and Space Science ("Physics in the Universe" in the 2016 California Science Framework).', '',
    '- [NGSS for California Public Schools, K-12](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp)', '- [Grades 9-12 Physical Science standards by Disciplinary Core Idea (PDF)](https://www.cde.ca.gov/pd/ca/sc/documents/ngsshsphyicalscidci.pdf)',
    '- [Grades 9-12 Engineering Design standards (PDF)](https://www.cde.ca.gov/pd/ca/sc/documents/cangsshsengdesign-dci.pdf)', '- [2016 California Science Framework](https://www.cde.ca.gov/pd/ca/sc/cf/cascienceframework2016.asp)', '',
    '> The wording of each performance expectation below is given from the published NGSS. Check it against the CDE PDF before quoting it in a syllabus.', '',
    '## Performance expectations by unit', '', '| Unit | Performance expectation | How the unit addresses it |', '|---|---|---|'];
  UNITS.forEach((u) => u.ngss.forEach((n) => { const id = n.split(' ')[0]; const tag = n.includes('(') ? ' ' + n.slice(n.indexOf('(')) : ''; L.push(`| ${u.num}. ${u.title} | **${id}**${tag}: ${PE[id]} | ${u.objectives.filter(([, o, c]) => (o + c).includes(id)).map(([i]) => i).join(', ') || (id.startsWith('HS-ETS') ? u.objectives.filter(([, o]) => /design/i.test(o)).map(([i]) => i).join(', ') + ' (design project)' : 'Supports through ' + u.objectives.slice(0, 3).map(([i]) => i).join(', '))} |`); }));
  L.push('', '## Unit notes', '');
  UNITS.forEach((u) => L.push(`**${u.num}. ${u.title}.** ${u.ngssNote}`, ''));
  L.push('## Science and engineering practices', '', '| Practice | Where students use it |', '|---|---|',
    '| Analyzing and interpreting data | Motion graphs (Unit 1); acceleration vs. net force lab (Unit 3); collision data (Unit 4) |', '| Using mathematics and computational thinking | Kinematic equations, vector components, momentum and energy accounting (all units); spreadsheet energy model (Unit 5) |',
    '| Developing and using models | Free-body diagrams (Unit 3); before/after diagrams (Unit 4); energy bar charts (Unit 5) |', '| Planning and carrying out investigations | The lab in every unit |',
    '| Constructing explanations and designing solutions | Egg-drop or crumple-zone device (Unit 4); energy-conversion device (Unit 5) |', '| Engaging in argument from evidence | Claim, evidence, reasoning conclusions in every lab report |', '',
    '## Crosscutting concepts', '', '| Concept | Where it shows up |', '|---|---|', '| Cause and effect | Net force causes acceleration; impulse causes change in momentum |', '| Systems and system models | Choosing the system for momentum and energy conservation |',
    '| Energy and matter | Tracking energy transfers and transformations in Unit 5 |', '| Patterns | Linear and quadratic patterns in motion graphs; KE grows with v² |', '| Stability and change | Equilibrium and terminal velocity |', '',
    '## Semester 2 preview', '', 'Electricity and magnetism (HS-PS2-4, HS-PS2-5, HS-PS3-5), waves and light (HS-PS4-1 to HS-PS4-5), plate tectonics and earthquakes (HS-ESS1-5, HS-ESS2-1, HS-ESS2-3), and nuclear physics (HS-PS1-8, HS-ESS1-6) will be mapped when those units are built.', '');
  return L.join('\n');
}

// ---------------------------------------------------------------- Run
(async () => {
  for (const u of UNITS) {
    if (u.quiz.length !== 10) throw new Error(`${u.id}: expected 10 quiz questions`);
    write(`units/${u.dir}/README.md`, unitReadme(u));
    write(`units/${u.dir}/cornell-notes.md`, notesMd(u));
    write(`units/${u.dir}/practice-problems.md`, problemsMd(u));
    write(`units/${u.dir}/quiz.md`, quizMd(u));
    fs.writeFileSync(path.join(ROOT, 'units', u.dir, `Cornell-Notes-${u.title.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-')}.docx`), await docx(u));
  }
  write('README.md', rootReadme());
  write('docs/ASSESSMENT.md', assessmentMd());
  write('docs/PROGRESS-TRACKER.md', trackerMd());
  write('docs/NGSS-ALIGNMENT.md', ngssMd());
  const data = UNITS.map((u) => ({ id: u.id, num: u.num, title: u.title, question: u.essentialQuestion, quiz: u.quiz }));
  const tpl = fs.readFileSync(path.join(__dirname, 'quiz-template.html'), 'utf8');
  const filled = tpl.replace('/*__DATA__*/[]', () => JSON.stringify(data).replace(/</g, '\\u003c'));
  const [head, body] = filled.split('<!--BODY-->');
  // Standalone file for the repo (opens from disk or any web host).
  write('quizzes/index.html', `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>[hidden]{display:none!important}img{max-width:100%}</style>\n${head.trim()}\n</head>\n<body>\n${body.trim()}\n</body>\n</html>\n`);
  // Same page without the document skeleton, for publishing as a Claude artifact.
  if (process.env.QUIZ_FRAGMENT_OUT) fs.writeFileSync(process.env.QUIZ_FRAGMENT_OUT, filled.replace('<!--BODY-->', ''));
  console.log('built', UNITS.length, 'units');
})();
