// Builds every deliverable from tools/content/*.js:
//   units/<unit>/README.md, cornell-notes.md, Cornell-Notes-<Unit>.docx, quiz/index.html, README.md
// Usage: python3 tools/diagrams.py && node tools/build.js
const fs = require('fs');
const path = require('path');
const D = require('docx');
const ROOT = path.join(__dirname, '..');
const units = fs.readdirSync(path.join(__dirname, 'content')).filter(f => f.endsWith('.js')).sort().map(f => require('./content/' + f));

const QUIZ_ID = s => s.replace(/^\d+-/, '');
const EQN = { '01-kinematics': 'vf = vi + a·t', '02-projectile-motion': 'vx = v·cos θ   vy = v·sin θ', '03-newtons-laws': 'a = Fnet ÷ m', '04-momentum': 'F·t = m·Δv', '05-work-and-energy': 'KE + PE = constant' };
const docxName = u => 'Cornell-Notes-' + u.title.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-').replace(/-$/, '') + '.docx';
const allIxl = u => { // ordered: lab, vectors, core; deduped
  const seen = new Set(), out = [];
  for (const g of ['lab', 'vec', 'core']) u.sections.forEach((s, i) => { if (s.group === g) (s.ixl || []).forEach(([c, n]) => { const k = c + n; if (!seen.has(k)) { seen.add(k); out.push([c, n, i + 1]); } }); });
  return out;
};
const ixlRanges = list => { // "Physics D.1–D.4, Grade 8 H.1–H.5"
  const groups = {};
  list.forEach(([c]) => { const m = c.match(/^(.*) ([A-Z]+)\.(\d+)$/); const k = m ? m[1] + ' ' + m[2] : c; (groups[k] = groups[k] || []).push(m ? +m[3] : null); });
  return Object.entries(groups).map(([k, ns]) => {
    if (ns[0] === null) return k;
    ns.sort((a, b) => a - b); const parts = []; let s = ns[0], p = ns[0];
    for (let i = 1; i <= ns.length; i++) { if (ns[i] === p + 1) { p = ns[i]; continue; } parts.push(s === p ? `${s}` : `${s}–${p}`); s = p = ns[i]; }
    return `${k}.${parts.join(', ')}`;
  }).join('; ');
};

const RUBRIC = [
  ['Concepts and vocabulary', 'Explains ideas in own words, corrects misconceptions, and applies them to unfamiliar situations.', 'Explains key ideas accurately using correct vocabulary.', 'Recalls definitions but mixes up related ideas (for example speed and velocity).', 'Cannot yet state the key ideas without support.'],
  ['Problem solving', 'Solves multi-step problems, checks units and reasonableness, and can explain the method to a peer.', 'Sets up and solves standard problems with correct equations and units.', 'Chooses a correct equation but makes sign, unit, or algebra errors.', 'Needs help to identify knowns, unknowns, or an equation.'],
  ['Graphs, diagrams, and models', 'Creates and interprets graphs or diagrams and moves between representations (words, graph, equation).', 'Reads and draws standard graphs and diagrams correctly.', 'Reads values from a graph or diagram but misreads slope, area, or direction.', 'Cannot yet interpret the standard graphs or diagrams.'],
  ['Lab and engineering practice', 'Plans the investigation, analyzes error, and uses data as evidence for a claim (claim, evidence, reasoning).', 'Collects accurate data, graphs it, and draws a supported conclusion.', 'Follows the procedure but the analysis or conclusion is incomplete.', 'Data or analysis is missing or does not address the question.'],
];
const EVIDENCE = [
  ['Cornell notes self-test', 'Answers at least 80% of the cue questions aloud with the Notes column covered.'],
  ['Practice problems', 'All practice problems attempted and corrected against the answer key.'],
  ['Most-missed quiz', '80% or higher on the unit quiz.'],
  ['IXL practice plan', 'SmartScore 80 or higher on each listed skill.'],
  ['Lab or design task', 'Scored 3 or higher on the lab and engineering row of the rubric.'],
  ['Unit test', 'Scored 3 or higher on each learning objective.'],
];

// ---------------- Markdown ----------------
function unitReadme(u) {
  const L = [];
  L.push(`# Unit ${u.num}: ${u.title}`, '', `**Suggested pacing:** ${u.pacing}  `, `**Essential question:** ${u.eq}`, '');
  L.push('| Material | Link |', '|---|---|', `| Cornell notes (Word, print-ready) | [${docxName(u)}](${docxName(u)}) |`, `| Cornell notes (read online) | [cornell-notes.md](cornell-notes.md) |`, `| Interactive quiz: most-missed questions | [quiz/index.html#${QUIZ_ID(u.slug)}](../../quiz/index.html#${QUIZ_ID(u.slug)}) |`, '');
  L.push('## Student checklist', '');
  ['Read the Cornell notes and highlight the key terms', 'Cover the Notes column and answer every cue question aloud', 'Redraw each Visual Memory Aid from memory', 'Complete the practice problems and check the answers', 'Take the most-missed quiz and score 80% or higher', 'Finish the IXL practice plan (SmartScore 80+ on each skill)', 'Complete the unit lab or design task', 'Rate yourself on each learning objective below'].forEach(x => L.push(`- [ ] ${x}`));
  L.push('', '## NGSS alignment (California, Physics in the Universe course model)', '');
  u.ngss.forEach(([c, t]) => L.push(`- **${c}:** ${t}`));
  L.push('', '## Learning objectives', '', 'Students can:', '', '| Code | Objective | Self-rating (1–4) |', '|---|---|---|');
  u.objectives.forEach(([c, t]) => L.push(`| ${c} | ${t} | |`));
  L.push('', '## Key concepts to master', '', '| Concept | What to know |', '|---|---|');
  u.concepts.forEach(([c, t]) => L.push(`| **${c}** | ${t} |`));
  L.push('', '## Most-missed ideas', '', 'These are the misconceptions the quiz targets.', '');
  u.quiz.forEach(q => L.push(`- **Trap:** ${q.trap} **Fix:** ${q.why}`));
  L.push('', '## Learning resources', '');
  u.resources.forEach(([n, url, why]) => L.push(`- [${n}](${url}): ${why}`));
  L.push('', '## Practice problems', '', 'Use g = 9.8 m/s². Work each problem before opening the answer.', '');
  u.practice.forEach(([q, a], i) => L.push(`${i + 1}. ${q}`, '   <details><summary>Answer</summary>', '', `   ${a}`, '', '   </details>'));
  L.push('', '## Real-world applications', '');
  u.realWorld.forEach(x => L.push(`- ${x}`));
  L.push('', '## IXL practice plan', '', 'Goal: SmartScore 80+ on each skill before the unit test.', '', '| Done | Skill | Skill name | Notes section |', '|---|---|---|---|');
  allIxl(u).forEach(([c, n, s]) => L.push(`| ☐ | ${c} | ${n} | ${s} |`));
  L.push('', `No IXL match (use The Physics Classroom Concept Builders): ${u.noIxl}`);
  L.push('', '## Assessment criteria', '', 'A student has mastered this unit when all of the following are met:', '', '| Evidence | Mastery target |', '|---|---|');
  EVIDENCE.forEach(([e, t]) => L.push(`| ${e} | ${t} |`));
  L.push('', 'Scores of 1–4 use the [course proficiency rubric](../../README.md#proficiency-rubric).', '');
  return L.join('\n');
}

function notesMd(u) {
  const L = [`# Cornell Notes: ${u.title}`, '', `*${u.subtitle}*`, '', `**Essential question:** ${u.eq}`, '', '**Learning targets**', ''];
  u.objectives.forEach(([, t]) => L.push(`- ${t}`));
  L.push('', 'How to use: cover the Notes column, answer each cue aloud, then check.', '');
  u.sections.forEach((s, i) => {
    L.push(`## ${i + 1}. ${s.title}`, '', '| Cues / Questions | Notes |', '|---|---|');
    s.rows.forEach(([cue, notes]) => L.push(`| **${cue}** | ${notes.map(n => '• ' + n).join('<br>')} |`));
    L.push('', '**IXL practice (goal: SmartScore 80+):** ' + (s.ixl ? s.ixl.map(([c, n]) => `**${c}** ${n}`).join('; ') : s.ixlNote), '');
  });
  L.push('## Memory tricks', '');
  u.tricks.forEach(([t, w]) => L.push(`- **${t}** Use it for: ${w}`));
  L.push('', '## Summary', '', u.summary, '', '## Visual memory aids', '');
  u.visuals.forEach(([f, cap, rule]) => L.push(`![${cap}](img/${f})`, '', `${cap} **${rule}**`, ''));
  L.push('## Study method', '', '1. Cover the Notes column and answer each cue aloud.', '2. Check your answer and mark the ones you missed.', '3. Redraw each Visual Memory Aid from memory.', '4. Repeat the next day and again a few days later. Recall spread over several days builds memory that rereading does not.', '5. Finish the IXL practice plan to SmartScore 80+ before the test.', '');
  return L.join('\n');
}

function rootReadme() {
  const L = [];
  L.push('# 11th Grade Physics: Semester 1 Learning Project', '',
    'This course provides lab experience, real-world connections, and a theoretical framework for many topics in physics. First semester covers kinematics, projectile motion, Newton\'s laws, momentum, and work and energy. Second semester covers electricity, magnetism, waves, light, plate tectonics, earthquakes, and nuclear physics.', '',
    'The learning goals are the [Next Generation Science Standards for California](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp), following the Physics in the Universe (physics and Earth science) course model.', '',
    '## What is in this project', '',
    'Each unit folder contains four things:', '',
    '1. **Unit guide** (`README.md`): key concepts, learning objectives, NGSS alignment, resources, practice problems with answers, real-world applications, and assessment criteria.',
    '2. **Cornell notes** (Word file for printing, plus a Markdown copy): cue questions on the left, notes and worked examples on the right, memory tricks, a summary, visual memory aids, and an IXL practice plan.',
    '3. **Interactive quiz**: ten of the most often missed questions for the unit, with the common trap and the correct reasoning shown after each answer.',
    '4. **Diagrams** (`img/`): the standard graphs and free-body diagrams used in the notes.', '',
    '## Project outline', '',
    '| Unit | Topic | Pacing | NGSS | Unit guide | Cornell notes | Quiz |', '|---|---|---|---|---|---|---|');
  units.forEach(u => L.push(`| ${u.num} | **${u.title}** | ${u.pacing} | ${u.ngss.filter(n => /^HS-/.test(n[0])).map(n => n[0].replace(/ \(.*/, '')).join(', ')} | [Guide](units/${u.slug}/README.md) | [Word](units/${u.slug}/${docxName(u)}) · [Online](units/${u.slug}/cornell-notes.md) | [Quiz](quiz/index.html#${QUIZ_ID(u.slug)}) |`));
  L.push('', 'Pacing is a suggested 18-week plan. Adjust it to the school calendar.', '',
    '### Opening the quizzes', '',
    'The quizzes are one self-contained web page, [`quiz/index.html`](quiz/index.html). GitHub shows HTML files as code, so use one of these:', '',
    '- Download the file and open it in any browser (no internet connection or login needed), or',
    '- Turn on GitHub Pages for this repository (Settings → Pages → deploy from the main branch), then share `https://<username>.github.io/physics/quiz/`.', '',
    '## Master checklist', '', 'Check off each item as the class (or an individual student) completes it.', '');
  units.forEach(u => {
    L.push(`### Unit ${u.num}: ${u.title} (${u.pacing})`, '');
    u.objectives.forEach(([c, t]) => L.push(`- [ ] **${c}** ${t}`));
    L.push('- [ ] Cornell notes self-test: 80% of cues answered from memory', '- [ ] Practice problems completed and corrected', '- [ ] Most-missed quiz: 80% or higher', '- [ ] IXL practice plan: SmartScore 80+ on each skill', '- [ ] Lab or design task completed', '- [ ] Unit test', '');
  });
  L.push('## Learning objectives by unit', '', '| Unit | Students can… |', '|---|---|');
  units.forEach(u => L.push(`| ${u.num}. ${u.title} | ${u.objectives.map(([c, t]) => `**${c}** ${t}`).join('<br>')} |`));
  L.push('', '## Assessment and progress tracking', '', '### Evidence of mastery (each unit)', '', '| Evidence | Mastery target |', '|---|---|');
  EVIDENCE.forEach(([e, t]) => L.push(`| ${e} | ${t} |`));
  L.push('', '### Proficiency rubric', '', 'Use this 4-point scale to score each learning objective on labs, tests, and self-ratings.', '', '| Criterion | 4 Advanced | 3 Proficient | 2 Developing | 1 Beginning |', '|---|---|---|---|---|');
  RUBRIC.forEach(r => L.push(`| **${r[0]}** | ${r[1]} | ${r[2]} | ${r[3]} | ${r[4]} |`));
  L.push('', '### Progress tracker', '', 'Copy this table for each student, or use it for the whole class. Record the date each target was met.', '', '| Unit | Notes self-test | Practice problems | Quiz ≥ 80% | IXL 80+ | Lab / design | Unit test | Objectives at 3+ |', '|---|---|---|---|---|---|---|---|');
  units.forEach(u => L.push(`| ${u.num}. ${u.title} | | | | | | | ___ of ${u.objectives.length} |`));
  L.push('', '## NGSS alignment', '', '| Unit | Standard | Connection |', '|---|---|---|');
  units.forEach(u => u.ngss.forEach(([c, t]) => L.push(`| ${u.num}. ${u.title} | ${c} | ${t} |`)));
  L.push('', 'Performance expectation wording is taken from the California Department of Education document [Grades 9–12 by Disciplinary Core Ideas: Physical Science](https://www.cde.ca.gov/pd/ca/sc/documents/ngsshsphyicalscidci.pdf).', '',
    '## Semester 2 roadmap (not yet built)', '',
    '| Topic | Likely NGSS standards |', '|---|---|',
    '| Electricity and magnetism | HS-PS2-4, HS-PS2-5, HS-PS3-5 |', '| Waves and light | HS-PS4-1, HS-PS4-3, HS-PS4-5 |', '| Plate tectonics and earthquakes | HS-ESS1-5, HS-ESS2-1, HS-ESS2-3 |', '| Nuclear physics | HS-PS1-8, HS-ESS1-1, HS-ESS1-3 |', '',
    'The Semester 2 standards above are a planning list and should be checked against the course model before the units are written.', '',
    '## Notes for instructors', '',
    '- **Quiz questions** target misconceptions that are well documented in physics teaching (for example, "an object needs a force to keep moving"). They are not based on this class\'s own results. Replace or add questions once real test data is available.',
    '- **Learning targets and essential questions** were written from the course description and NGSS. Check them against what is posted in class.',
    '- **IXL skill codes** were copied from the live IXL Physics, Precalculus, and Grade 8 science pages in December 2026. IXL renumbers skills from time to time; skills marked "(new)" had no number on the page yet.',
    '- **Projectile motion** goes beyond the one-dimensional assessment boundary of HS-PS2-1. It is included because it is in the course description.',
    '- **Notation** follows The Physics Classroom (vi, vf, d, Fnorm, Fgrav, Ffrict). Change it in `tools/content/` if the class uses different symbols.', '',
    '## Updating the materials', '',
    'All content lives in `tools/content/` (one file per unit). After editing, rebuild everything:', '',
    '```bash', 'npm install            # once, installs the docx library', 'pip install matplotlib # once', 'python3 tools/diagrams.py && node tools/build.js', '```', '',
    '## Sources', '',
    '- [NGSS for California Public Schools, K–12](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp) (California Department of Education)',
    '- [IXL Physics](https://www.ixl.com/science/physics), [IXL Precalculus](https://www.ixl.com/math/precalculus), [IXL Grade 8 science](https://www.ixl.com/science/grade-8)',
    '- [The Physics Classroom](https://www.physicsclassroom.com/), [PhET Interactive Simulations](https://phet.colorado.edu/), [Khan Academy](https://www.khanacademy.org/science/highschool-physics), [OpenStax Physics](https://openstax.org/details/books/physics)', '');
  return L.join('\n');
}

// ---------------- Quiz page ----------------
function quizPages() {
  const data = units.map(u => ({ id: QUIZ_ID(u.slug), num: u.num, title: u.title, eqn: EQN[u.slug], quiz: u.quiz }));
  const body = fs.readFileSync(path.join(__dirname, 'quiz-template.html'), 'utf8').replace('/*DATA*/', JSON.stringify(data).replace(/</g, '\\u003c'));
  fs.mkdirSync(path.join(ROOT, 'quiz'), { recursive: true });
  const head = body.slice(0, body.indexOf('<main')), rest = body.slice(body.indexOf('<main'));
  fs.writeFileSync(path.join(ROOT, 'quiz', 'index.html'), `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${head}</head>\n<body>\n${rest}</body>\n</html>\n`);
  if (process.env.ARTIFACT_OUT) fs.writeFileSync(process.env.ARTIFACT_OUT, body);
}

// ---------------- Word (.docx) ----------------
const NAVY = '1F3864', PURPLE = '5B2C83', FONT = 'Calibri', W = 9360, CUE = 2700, NOTE = 6660;
const run = (text, o = {}) => new D.TextRun({ text, font: FONT, size: 21, ...o });
const rich = (s, o = {}) => s.split('**').map((t, i) => t ? run(t, { ...o, bold: i % 2 === 1 || o.bold }) : null).filter(Boolean);
const para = (children, o = {}) => new D.Paragraph({ children: Array.isArray(children) ? children : [children], spacing: { before: 0, after: 60 }, ...o });
const bullet = (s, o = {}) => new D.Paragraph({ children: rich(s, o), numbering: { reference: 'bul', level: 0 }, spacing: { before: 0, after: 40 } });
const border = { style: D.BorderStyle.SINGLE, size: 4, color: '8EA9DB' };
const borders = { top: border, bottom: border, left: border, right: border };
const none = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const cell = (children, width, fill, o = {}) => new D.TableCell({ children, width: { size: width, type: D.WidthType.DXA }, borders, margins: { top: 70, bottom: 70, left: 110, right: 110 }, shading: fill ? { type: D.ShadingType.CLEAR, fill, color: 'auto' } : undefined, ...o });
const row = (cells, o = {}) => new D.TableRow({ children: cells, cantSplit: true, ...o });
const full = (children, fill) => row([cell(children, W, fill, { columnSpan: 2 })]);
const rule = color => ({ bottom: { style: D.BorderStyle.SINGLE, size: 12, color, space: 2 } });
const heading = (text, color, o = {}) => para(run(text, { bold: true, size: 28, color }), { border: rule(color), spacing: { before: 0, after: 160 }, keepNext: true, ...o });
const pageBreak = () => new D.Paragraph({ children: [new D.PageBreak()] });

function buildDocx(u) {
  const kids = [];
  // 1. Cover
  kids.push(para(run(`Cornell Notes: ${u.title}`, { bold: true, size: 36, color: NAVY }), { spacing: { after: 40 } }));
  kids.push(para(run(u.subtitle, { italics: true, size: 20, color: '444444' }), { spacing: { after: 120 } }));
  kids.push(para(run('Name: ______________________________    Period: ________    Date: ______________', { size: 20 }), { spacing: { after: 140 } }));
  kids.push(para(run('Learning Targets', { bold: true, color: NAVY, size: 22 }), { spacing: { after: 40 } }));
  u.objectives.forEach(([, t]) => kids.push(new D.Paragraph({ children: [run(t, { size: 19 })], numbering: { reference: 'bul', level: 0 }, spacing: { before: 0, after: 10 } })));
  kids.push(para([run('Essential Question: ', { bold: true, color: NAVY, size: 20 }), run(u.eq, { size: 20 })], { spacing: { before: 100, after: 120 } }));
  kids.push(para(run('OUTLINE', { bold: true, size: 24, color: NAVY }), { border: rule(NAVY), spacing: { after: 80 } }));
  u.sections.forEach((s, i) => {
    kids.push(para(run(`${i + 1}. ${s.title}`, { bold: true, color: NAVY, size: 20 }), { spacing: { before: 50, after: 10 }, keepNext: true }));
    kids.push(para(run(s.rows.map(r => r[0]).join(' • '), { size: 17 }), { indent: { left: 280 }, spacing: { after: 10 }, keepNext: true }));
    kids.push(para(run(s.ixl ? 'IXL: ' + ixlRanges(s.ixl) : 'IXL: no match (Physics Classroom Concept Builders)', { size: 17, color: PURPLE }), { indent: { left: 280 }, spacing: { after: 10 } }));
  });
  kids.push(para(run('Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip', { size: 17, bold: true, color: NAVY }), { spacing: { before: 90 } }));
  kids.push(pageBreak());

  // 2. Cornell table
  const rows = [new D.TableRow({ tableHeader: true, cantSplit: true, children: [cell([para(run('CUES / QUESTIONS', { bold: true, color: NAVY }))], CUE, 'D9E2F3'), cell([para(run('NOTES', { bold: true, color: NAVY }))], NOTE, 'D9E2F3')] })];
  u.sections.forEach((s, i) => {
    rows.push(full([para(run(`${i + 1}. ${s.title}`, { bold: true, color: NAVY, size: 24 }), { keepNext: true })], 'D9E2F3'));
    s.rows.forEach(([cue, notes]) => rows.push(row([cell([para(run(cue, { bold: true, color: NAVY }), { keepNext: true })], CUE, 'EEF3FA'), cell(notes.map(n => bullet(n)), NOTE)])));
    const ix = [para(run('IXL PRACTICE (goal: SmartScore 80+)', { bold: true, color: PURPLE, size: 19 }), { spacing: { after: 40 } })];
    if (s.ixl) s.ixl.forEach(([c, n]) => ix.push(bullet(`**${c}** ${n}`, { size: 19 })));
    else ix.push(para(run(s.ixlNote, { size: 19 })));
    rows.push(full(ix, 'EDE4F5'));
  });
  rows.push(full([para(run('MEMORY TRICKS', { bold: true, color: NAVY, size: 24 }), { keepNext: true }), ...u.tricks.map(t => new D.Paragraph({ children: rich(t[0]), numbering: { reference: 'bul', level: 0 }, spacing: { before: 0, after: 40 }, keepNext: true }))], 'E2EFDA'));
  rows.push(full([para(run('SUMMARY', { bold: true, color: NAVY, size: 24 })), para(run(u.summary))], 'FFF2CC'));
  kids.push(new D.Table({ width: { size: W, type: D.WidthType.DXA }, columnWidths: [CUE, NOTE], rows }));

  // 6. Visual memory aids
  kids.push(pageBreak(), heading('VISUAL MEMORY AIDS', NAVY));
  kids.push(para(run('Each panel shows a standard diagram, what it shows, and the rule that goes with it. Redraw each one from memory.', { italics: true, size: 19 }), { spacing: { after: 120 } }));
  const vrows = [];
  for (let i = 0; i < u.visuals.length; i += 2) {
    vrows.push(new D.TableRow({ cantSplit: true, children: [0, 1].map(k => {
      const v = u.visuals[i + k];
      if (!v) return new D.TableCell({ children: [para(run(''))], width: { size: W / 2, type: D.WidthType.DXA }, borders: noBorders });
      const img = fs.readFileSync(path.join(ROOT, 'units', u.slug, 'img', v[0]));
      const wide = /map|third/.test(v[0]) ? [288, 165] : /traj|comp|angle|inel|recoil|bounce|hill/.test(v[0]) ? [288, 192] : [288, 206];
      return new D.TableCell({ width: { size: W / 2, type: D.WidthType.DXA }, borders: noBorders, margins: { top: 60, bottom: 160, left: 80, right: 80 }, children: [
        new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.ImageRun({ type: 'png', data: img, transformation: { width: wide[0], height: wide[1] }, altText: { title: v[1], description: v[1], name: v[0] } })] }),
        para(run(v[1], { size: 19 }), { spacing: { before: 40, after: 30 } }),
        para(run(v[2], { bold: true, color: NAVY, size: 20 })),
      ] });
    }) }));
  }
  kids.push(new D.Table({ width: { size: W, type: D.WidthType.DXA }, columnWidths: [W / 2, W / 2], rows: vrows }));

  // 7. Memory tricks & study methods
  kids.push(pageBreak());
  kids.push(para(run('MEMORY TRICKS & STUDY METHODS', { bold: true, size: 28, color: NAVY }), { shading: { type: D.ShadingType.CLEAR, fill: 'E2EFDA', color: 'auto' }, spacing: { after: 160 } }));
  kids.push(para(run('Rules of thumb for this unit', { bold: true, color: NAVY, size: 23 }), { spacing: { after: 80 } }));
  u.tricks.forEach(([t, w]) => { kids.push(bullet(`**${t}**`)); kids.push(para(run('When to use it: ' + w, { size: 19, color: '444444' }), { indent: { left: 720 }, spacing: { after: 90 } })); });
  kids.push(para(run('How to study from these notes', { bold: true, color: NAVY, size: 23 }), { spacing: { before: 200, after: 80 } }));
  ['Cover the Notes column and answer each cue question aloud.', 'Check your answer and mark the cues you missed.', 'Redraw each Visual Memory Aid from memory, then compare.', 'Repeat the next day and again a few days later. Recall spread over several days builds memory that rereading does not.', 'Finish the IXL practice plan to SmartScore 80+ before the test.'].forEach(s => kids.push(new D.Paragraph({ children: [run(s)], numbering: { reference: 'num', level: 0 }, spacing: { after: 70 } })));

  // 8. IXL plan
  kids.push(pageBreak(), heading('IXL PRACTICE PLAN', PURPLE));
  kids.push(para(run('Work each skill until your SmartScore is 80 or higher before the unit test. Check the box when you reach it.', { size: 20 }), { spacing: { after: 120 } }));
  const cw = [700, 500, 1900, 4860, 1400];
  const prow = (vals, head) => new D.TableRow({ cantSplit: true, tableHeader: !!head, children: vals.map((v, i) => new D.TableCell({ width: { size: cw[i], type: D.WidthType.DXA }, borders, margins: { top: 50, bottom: 50, left: 90, right: 90 }, shading: head ? { type: D.ShadingType.CLEAR, fill: 'EDE4F5', color: 'auto' } : undefined, children: [para(run(String(v), { bold: !!head, size: 19, color: head ? PURPLE : undefined }), { alignment: i < 2 ? D.AlignmentType.CENTER : D.AlignmentType.LEFT, spacing: { after: 0 } })] })) });
  kids.push(new D.Table({ width: { size: W, type: D.WidthType.DXA }, columnWidths: cw, rows: [prow(['Done', '#', 'Skill', 'Skill name', 'Notes section'], true), ...allIxl(u).map(([c, n, s], i) => prow(['☐', i + 1, c, n, s]))] }));
  kids.push(para([run('No IXL match: ', { bold: true, color: PURPLE, size: 20 }), run(u.noIxl + ' Practice these with The Physics Classroom Concept Builders (physicsclassroom.com).', { size: 20 })], { spacing: { before: 160, after: 120 } }));
  kids.push(para(run('Self-test tip: cover the Notes column, answer each cue aloud, and redo every worked example on blank paper without looking at the solution.', { italics: true, size: 20 })));

  const doc = new D.Document({
    creator: 'Physics course materials', title: `Cornell Notes: ${u.title}`,
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    numbering: { config: [
      { reference: 'bul', levels: [{ level: 0, format: D.LevelFormat.BULLET, text: '•', alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] },
      { reference: 'num', levels: [{ level: 0, format: D.LevelFormat.DECIMAL, text: '%1.', alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 320 } } } }] },
    ] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [run(`${u.title} Cornell Notes | Page `, { size: 16, color: '808080' }), new D.TextRun({ children: [D.PageNumber.CURRENT], font: FONT, size: 16, color: '808080' })] })] }) },
      children: kids,
    }],
  });
  return D.Packer.toBuffer(doc);
}

(async () => {
  for (const u of units) {
    const dir = path.join(ROOT, 'units', u.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'README.md'), unitReadme(u));
    fs.writeFileSync(path.join(dir, 'cornell-notes.md'), notesMd(u));
    fs.writeFileSync(path.join(dir, docxName(u)), await buildDocx(u));
  }
  quizPages();
  fs.writeFileSync(path.join(ROOT, 'README.md'), rootReadme());
  console.log('built', units.length, 'units');
})();
