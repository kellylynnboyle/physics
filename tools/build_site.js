// Generates README.md, PROGRESS-TRACKER.md, each unit's README.md, and the interactive quiz page
// from tools/content/*.js.   Usage: node tools/build_site.js [fragmentOutPath]
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const units = fs.readdirSync(path.join(__dirname, 'content')).filter(f => f.endsWith('.js')).sort()
  .map(f => require(path.join(__dirname, 'content', f)));
const plain = s => s.replace(/\*\*/g, '');
const docx = u => `Cornell-Notes-${u.title.replace(/'/g, '').replace(/[^A-Za-z]+/g, '-').replace(/-$/, '')}.docx`;
const slug = u => u.id.replace(/^\d+-/, '');

// ---------------------------------------------------------------- unit READMEs
for (const u of units) {
  const L = [];
  L.push(`# Unit ${u.num}: ${u.title}`, '', `**Pacing:** ${u.weeks} (adjust to your calendar)  `, `**Essential question:** ${u.eq}`, '');
  L.push('## Files in this unit', '', `- [${docx(u)}](${docx(u)}): Cornell notes (cover outline, cue/notes table, visual memory aids, study methods, IXL practice plan)`,
    `- [Interactive quiz](../../quizzes/index.html#${slug(u)}): the 10 most often missed questions, with instant feedback`, '');
  L.push('## Standards (CA NGSS)', '', ...u.ngss.map(n => `- **${n[0]}**: ${n[1]}`), '');
  L.push('## Key concepts to master', '', ...u.concepts.map(c => `- [ ] ${c}`), '');
  L.push('## Learning objectives and evidence', '', '| ID | Students can... | Standard / practice | Evidence of mastery |', '|---|---|---|---|',
    ...u.objectives.map(o => `| ${o[0]} | ${o[1]} | ${o[2]} | ${o[3]} |`), '',
    'Score each objective on the 4-point proficiency scale in the [main README](../../README.md#assessment-criteria). A unit is complete when every objective is at 3 or higher.', '');
  L.push('## Student checklist', '',
    '- [ ] Read the Cornell notes and fill in the Name/Period/Date line',
    '- [ ] Cover the Notes column and answer every cue aloud (goal: 80% or better on the first try)',
    '- [ ] Redraw the four Visual Memory Aids from memory',
    '- [ ] Finish the IXL Practice Plan (SmartScore 80+ on each skill)',
    '- [ ] Complete the practice problems below and check the answers',
    `- [ ] Complete the lab: ${u.lab}`,
    '- [ ] Score 8/10 or better on the interactive quiz, and read the explanation for every miss',
    '- [ ] Rate yourself on each objective in the progress tracker', '');
  L.push('## Cornell notes outline', '', ...u.sections.flatMap(s => [`**${s.h}**`, '', ...s.cues.map(c => `- ${c.q}`), '']));
  L.push('## Practice problems', '', 'Use g = 9.8 m/s². Show givens, equation, substitution, units, and a sense check.', '',
    ...u.practice.flatMap((p, i) => [`${i + 1}. ${p[0]}`, '', `   <details><summary>Answer</summary>${p[1]}</details>`, '']));
  L.push('## Most often missed questions', '', 'These are the ten questions in the interactive quiz. Each one targets a well-known misconception.', '',
    '| # | Question | Common mistake |', '|---|---|---|', ...u.quiz.map((q, i) => `| ${i + 1} | ${q.q} | ${q.trap} |`), '',
    '<details><summary>Answer key</summary>', '', ...u.quiz.map((q, i) => `${i + 1}. **${q.c[q.a]}** ${q.why}`), '', '</details>', '');
  L.push('## Learning resources', '', ...u.resources.map(r => `- [${r[0]}](${r[1]}): ${r[2]}`), '');
  L.push('## Real-world applications', '', ...u.apps.map(a => `- ${a}`), '');
  L.push('## Lab and engineering work', '', u.lab, '', 'Score lab reports and design projects with the rubrics in the [main README](../../README.md#rubrics).', '');
  fs.writeFileSync(path.join(ROOT, 'units', u.id, 'README.md'), L.join('\n'));
}

// ---------------------------------------------------------------- main README
{
  const L = [];
  L.push('# Physics: Semester 1 Learning Project (Grade 11)', '',
    'A shareable project outline for students and instructors. It covers the five first-semester mechanics units with Cornell notes, interactive quizzes on the most often missed questions, practice problems, resources, learning objectives, and assessment criteria.', '',
    'The learning goals follow the California Next Generation Science Standards (CA NGSS), using the high school three-course model in which this course is "Physics in the Universe" (physics with Earth and space science). The first semester maps mainly to the Forces and Motion and Energy segments: HS-PS2-1, HS-PS2-2, HS-PS2-3, HS-PS3-1, HS-PS3-2, HS-PS3-3, with the HS-ETS1 engineering design standards.', '',
    '## How to use this project', '',
    '**Students:** work through one unit folder at a time. Study the Cornell notes, do the IXL plan and practice problems, then take the interactive quiz until you score 8/10 or better. Track yourself in [PROGRESS-TRACKER.md](PROGRESS-TRACKER.md).', '',
    '**Instructors:** each unit README lists objectives with the evidence that shows mastery, plus the lab and the standards it serves. The rubrics and proficiency scale are at the bottom of this page.', '',
    '## Project structure', '', '```',
    'README.md                  this outline and checklist',
    'PROGRESS-TRACKER.md        student self-tracking sheet and instructor class tracker',
    'quizzes/index.html         interactive quizzes for all five units (open in any browser)',
    'units/',
    ...units.map(u => `  ${u.id}/`.padEnd(27) + `README.md + ${docx(u)}`),
    'assets/diagrams/           the diagrams used in the notes',
    'tools/                     scripts and content files that generate everything above',
    '```', '',
    '## Unit overview', '', '| # | Unit | Pacing | Core standards | Notes | Quiz |', '|---|---|---|---|---|---|',
    ...units.map(u => `| ${u.num} | [${u.title}](units/${u.id}/README.md) | ${u.weeks} | ${u.ngss.map(n => n[0]).join('; ')} | [Word doc](units/${u.id}/${docx(u)}) | [Quiz](quizzes/index.html#${slug(u)}) |`), '',
    'Pacing assumes an 18-week semester and is a suggestion only.', '');
  L.push('## Master checklist', '');
  for (const u of units) {
    L.push(`### Unit ${u.num}: ${u.title}`, '', `*${u.eq}*`, '', '**Key concepts**', '', ...u.concepts.map(c => `- [ ] ${c}`), '',
      '**Learning objectives**', '', ...u.objectives.map(o => `- [ ] **${o[0]}** ${o[1]} *(${o[2]})*`), '',
      '**Milestones**', '', '- [ ] Cornell notes studied and self-tested', '- [ ] IXL Practice Plan at SmartScore 80+', '- [ ] Practice problems complete',
      `- [ ] Lab complete: ${u.lab}`, '- [ ] Interactive quiz at 8/10 or better', '- [ ] Unit test', '');
  }
  L.push('## Assessment criteria', '',
    '### Proficiency scale (used for every learning objective)', '',
    '| Score | Level | What it looks like |', '|---|---|---|',
    '| 4 | Extending | Solves unfamiliar or multi-step problems, explains the reasoning, and can teach it to someone else |',
    '| 3 | Proficient | Solves standard problems correctly with units, method shown, and a sense check; explains the concept in their own words |',
    '| 2 | Developing | Solves problems with notes or a hint; makes sign, unit, or setup errors; explanation is partly correct |',
    '| 1 | Beginning | Recognizes the vocabulary but cannot yet start a problem or explain the idea |', '',
    '### Evidence that a unit is mastered', '',
    '| Evidence | Target | Tracks |', '|---|---|---|',
    '| Cornell cue self-test (answer aloud, notes covered) | 80% of cues correct | Concept recall |',
    '| IXL Practice Plan | SmartScore 80+ on every listed skill | Skill fluency |',
    '| Practice problems | All attempted; at least 5 of 6 correct with method shown | Problem solving |',
    '| Interactive quiz (most often missed questions) | 8/10 or better | Misconceptions |',
    '| Lab report or design project | 3 or higher on each rubric row | Science and engineering practices |',
    '| Unit test | 3 or higher on each objective | Summative mastery |', '',
    '### Suggested grade weights', '', 'Unit tests 40%, labs and design projects 30%, quizzes 15%, practice and notes 15%. Adjust to your department policy.', '',
    '## Rubrics', '',
    '### Lab report rubric', '', '| Row | 4 | 3 | 2 | 1 |', '|---|---|---|---|---|',
    '| Question and variables | Testable question; independent, dependent, and controlled variables all correct and justified | Question and all variables correct | One variable misidentified | Question or variables missing |',
    '| Data | Organized table, units, repeated trials, uncertainty discussed | Organized table with units and repeated trials | Table missing units or trials | Data incomplete |',
    '| Graph and analysis | Correct graph, best-fit line, slope or area interpreted with units and compared to theory | Correct graph and slope or area with units | Graph has errors or no interpretation | No graph |',
    '| Claim, evidence, reasoning | Claim supported by data and tied to the physics principle; sources of error evaluated | Claim supported by data and principle | Claim stated with weak evidence | No claim |', '',
    '### Engineering design rubric (HS-PS2-3, HS-PS3-3, HS-ETS1)', '', '| Row | 4 | 3 | 2 | 1 |', '|---|---|---|---|---|',
    '| Criteria and constraints | All stated, quantified, and prioritized | All stated | Some missing | Not stated |',
    '| Physics reasoning | Design choices justified with equations (F = Δp/Δt or energy accounting) and estimates | Design choices justified with the correct principle | Principle named but not applied | No physics reasoning |',
    '| Testing and data | Multiple tests with measurements that drive changes | Tested with measurements | Tested without measurements | Not tested |',
    '| Refinement | At least two documented revisions with before-and-after results | One documented revision with results | Changes made without documentation | No revision |', '',
    '## Standards reference', '',
    '- CA NGSS standards page (California Department of Education): https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp',
    '- Grades 9–12 Physical Science by Disciplinary Core Idea (PDF): https://www.cde.ca.gov/pd/ca/sc/documents/ngsshsphyicalscidci.pdf',
    '- Grades 9–12 Earth and Space Science by Disciplinary Core Idea (PDF): https://www.cde.ca.gov/pd/ca/sc/documents/cangsshsearthspsci-dci.pdf', '',
    '## Second semester (next phase)', '',
    'Electricity, magnetism, waves, light, plate tectonics, earthquakes, and nuclear physics will follow the same structure. To add a unit, copy a file in `tools/content/`, edit it, and rebuild.', '',
    '## Rebuilding', '', '```', 'python3 tools/diagrams.py      # diagrams (needs matplotlib)', 'node tools/build_notes.js      # Word notes (needs the docx npm package)', 'node tools/build_site.js       # READMEs, tracker, and quiz page', '```', '');
  fs.writeFileSync(path.join(ROOT, 'README.md'), L.join('\n'));
}

// ---------------------------------------------------------------- progress tracker
{
  const L = ['# Progress Tracker', '', 'Name: ______________________  Period: ______', '',
    'Rate each objective 1–4 using the proficiency scale in the [README](README.md#assessment-criteria). Re-rate after the unit test.', ''];
  for (const u of units) {
    L.push(`## Unit ${u.num}: ${u.title}`, '', '| Milestone | Target | Date done | Result |', '|---|---|---|---|',
      '| Cornell cue self-test | 80% of cues |  |  |', `| IXL Practice Plan (${u.plan.length} skills) | SmartScore 80+ each |  |  |`,
      '| Practice problems | 5 of 6 correct |  |  |', '| Lab / design project | 3+ on each rubric row |  |  |', '| Interactive quiz | 8/10 |  |  |', '| Unit test | 3+ on each objective |  |  |', '',
      '| Objective | Self-rating before test (1–4) | Teacher rating (1–4) | Next step if below 3 |', '|---|---|---|---|',
      ...u.objectives.map(o => `| **${o[0]}** ${o[1]} |  |  |  |`), '');
  }
  L.push('## Instructor class tracker', '', 'One row per student; enter the proficiency score (1–4) for each objective. Any column averaging below 3 is a reteach target.', '');
  for (const u of units) {
    const ids = u.objectives.map(o => o[0]);
    L.push(`**Unit ${u.num}: ${u.title}**`, '', `| Student | ${ids.join(' | ')} | Quiz /10 | IXL done |`, `|---|${ids.map(() => '---').join('|')}|---|---|`, `|  | ${ids.map(() => ' ').join(' | ')} |  |  |`, '');
  }
  fs.writeFileSync(path.join(ROOT, 'PROGRESS-TRACKER.md'), L.join('\n'));
}

// ---------------------------------------------------------------- quiz page
const data = units.map(u => ({ slug: slug(u), num: u.num, title: u.title, eq: u.eq, concepts: u.concepts,
  quiz: u.quiz.map(q => ({ q: q.q, c: q.c, a: q.a, why: q.why, trap: q.trap })) }));
const fragment = fs.readFileSync(path.join(__dirname, 'quiz-template.html'), 'utf8').replace('/*__DATA__*/[]', JSON.stringify(data));
fs.mkdirSync(path.join(ROOT, 'quizzes'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'quizzes', 'index.html'),
  '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>body{margin:0;font-family:system-ui,sans-serif;font-size:14px}[hidden]{display:none!important}</style>\n</head>\n<body>\n' + fragment + '\n</body>\n</html>\n');
if (process.argv[2]) fs.writeFileSync(process.argv[2], fragment);
console.log('site files written');
