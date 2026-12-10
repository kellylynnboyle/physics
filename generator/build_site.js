// Builds the unit pages, progress tracker and quiz page from generator/units/*.js.
// Run: node generator/build_site.js [artifactOutPath]
const fs = require('fs');
const path = require('path');
const { UNITS, ixlPlan } = require('./build_notes.js');

const ROOT = path.join(__dirname, '..');
const slug = (u) => u.id.replace(/^\d+-/, '');
const docx = (u) => `Cornell-Notes-${u.short.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-')}.docx`;
const cellTxt = (t) => t.replace(/\|/g, '\\|');

function unitPage(u) {
  const L = [];
  L.push(`# Unit ${u.n}: ${u.title}`, '');
  L.push(`**Pacing:** ${u.weeks} of Semester 1  `);
  L.push(`**Standards:** ${u.ngss.join(' · ')}  `);
  L.push(`**Essential question:** ${u.essential}`, '');
  L.push(`> ${u.ngssNote}`, '');
  L.push('## Unit checklist', '');
  L.push(`- [ ] Read and fill in the [Cornell notes](${docx(u)}) (Word file; text version below)`);
  L.push('- [ ] Self-test: cover the Notes column and answer every cue aloud');
  L.push('- [ ] Redraw each Visual Memory Aid from memory');
  L.push(`- [ ] Score 8/10 or better on the [${u.title} quiz](../../quizzes/index.html#${slug(u)})`);
  L.push('- [ ] Finish the practice problems below and check the answers');
  L.push('- [ ] Reach IXL SmartScore 80+ on each skill in the practice plan');
  L.push('- [ ] Complete the lab and hand in the report', '');
  L.push('## Key concepts', '', ...u.concepts.map((c) => `- ${c}`), '');
  L.push('## Learning objectives and assessment evidence', '');
  L.push('| ID | Students can… | Evidence of mastery |', '|---|---|---|');
  u.objectives.forEach(([id, text, ev]) => L.push(`| ${id} | ${cellTxt(text)} | ${cellTxt(ev)} |`));
  L.push('', 'Each objective is scored on the 4-point scale in [Standards and assessment](../../docs/standards-and-assessment.md). A 3 (Proficient) on every objective is the goal for the unit.', '');
  L.push('## Cornell notes (text version)', '');
  L.push(`The formatted, printable notes with diagrams are in [${docx(u)}](${docx(u)}).`, '');
  u.sections.forEach((s, i) => {
    L.push(`### ${i + 1}. ${s.title}`, '', '| Cue / question | Notes |', '|---|---|');
    s.cues.forEach((c) => L.push(`| **${cellTxt(c.q)}** | ${c.n.map((n) => '• ' + cellTxt(n)).join('<br>')} |`));
    L.push('', `**IXL practice (goal: SmartScore 80+):** ${s.ixl.map(([c, n]) => `${c} ${n}`).join('; ')}`);
    if (s.ixlNote) L.push('', `*${s.ixlNote}*`);
    L.push('');
  });
  L.push('### Memory tricks', '', ...u.tricks.map((t) => `- **${t[0]}.** ${t[1]}`), '');
  L.push('### Summary', '', u.summary, '');
  L.push('### Visual memory aids', '', '| Diagram | What it shows | Rule |', '|---|---|---|');
  u.visuals.forEach((v) => L.push(`| <img src="../../generator/figures/${v.img}" width="260" alt="${v.says.replace(/"/g, '')}"> | ${cellTxt(v.says)} | **${cellTxt(v.rule)}** |`));
  L.push('', '## Most often missed questions', '');
  L.push(`Take these as an interactive quiz with instant feedback: [${u.title} quiz](../../quizzes/index.html#${slug(u)}). The same questions are listed here for printing.`, '');
  u.quiz.forEach((q, i) => {
    L.push(`${i + 1}. ${q.q}`);
    q.c.forEach((c, k) => L.push(`   - ${'ABCD'[k]}. ${c}`));
    L.push('', `   <details><summary>Answer</summary>`, '', `   **${'ABCD'[q.a]}.** ${q.why} *Common mistake: ${q.miss}*`, '', '   </details>', '');
  });
  L.push('## Practice problems', '', 'Use g = 9.8 m/s². Show givens, equation, substitution and units.', '');
  u.practice.forEach(([q, a], i) => L.push(`${i + 1}. ${q}`, '', `   <details><summary>Answer</summary>${a}</details>`, ''));
  L.push('## Real-world applications', '', ...u.applications.map((a) => `- ${a}`), '');
  L.push('## Learning resources', '', ...u.resources.map(([n, url, why]) => `- [${n}](${url}): ${why}`), '');
  L.push('## IXL practice plan', '', '| Done | Skill | Skill name | Notes section |', '|---|---|---|---|');
  ixlPlan(u).forEach(([code, name, sec]) => L.push(`| ☐ | ${code} | ${name} | ${sec} |`));
  L.push('', `**No IXL match:** ${u.noIxl}`, '');
  L.push('---', `[Back to the course outline](../../README.md)${u.n < UNITS.length ? ` · Next: [Unit ${u.n + 1}](../${UNITS[u.n].id}/README.md)` : ''}`, '');
  fs.writeFileSync(path.join(ROOT, 'units', u.id, 'README.md'), L.join('\n'));
}

function tracker() {
  const L = ['# Progress tracker', '', 'Name: ______________________  Period: ______', '',
    'Score each objective 1–4 using the scale in [Standards and assessment](standards-and-assessment.md). Students fill in the self-score before the unit test; the instructor fills in the final score after it.', ''];
  UNITS.forEach((u) => {
    L.push(`## Unit ${u.n}: ${u.title} (${u.weeks})`, '', '| ID | Objective | Self (1–4) | Instructor (1–4) | Date |', '|---|---|---|---|---|');
    u.objectives.forEach(([id, text]) => L.push(`| ${id} | ${cellTxt(text)} | | | |`));
    L.push('', '| Checkpoint | Goal | Result |', '|---|---|---|',
      '| Cornell notes self-test (cues answered aloud) | All cues, two sessions on different days | |',
      `| Misconception quiz | 8/10 or better | /10 |`,
      `| IXL practice plan (${ixlPlan(u).length} skills) | SmartScore 80+ on each | /${ixlPlan(u).length} |`,
      '| Practice problems | 4 of 5 correct with work shown | /5 |',
      '| Lab report or design report | 3 or better on the rubric | |',
      '| Unit test | 80% or better | % |', '');
  });
  fs.writeFileSync(path.join(ROOT, 'docs', 'progress-tracker.md'), L.join('\n'));
}

function quiz(artifactOut) {
  const data = UNITS.map((u) => ({ slug: slug(u), title: u.title, quiz: u.quiz }));
  const body = fs.readFileSync(path.join(__dirname, 'quiz_template.html'), 'utf8')
    .replace('/*DATA*/[]', JSON.stringify(data).replace(/</g, '\\u003c'));
  const [head, rest] = [body.slice(0, body.indexOf('<div class="wrap">')), body.slice(body.indexOf('<div class="wrap">'))];
  const full = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${head}</head>\n<body>\n${rest}</body>\n</html>\n`;
  fs.mkdirSync(path.join(ROOT, 'quizzes'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'quizzes', 'index.html'), full);
  if (artifactOut) fs.writeFileSync(artifactOut, body);
}

fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
UNITS.forEach(unitPage);
tracker();
quiz(process.argv[2]);
console.log('site built:', UNITS.length, 'unit pages, tracker, quiz with', UNITS.reduce((n, u) => n + u.quiz.length, 0), 'questions');
