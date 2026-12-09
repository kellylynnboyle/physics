// Builds every generated file from content/*.js:
//   units/<slug>/README.md            unit overview, objectives, resources, practice, assessment
//   units/<slug>/cornell-notes.md     Cornell notes that render on GitHub
//   units/<slug>/Cornell-Notes-*.docx printable Cornell notes (Word)
//   quizzes/index.html                interactive most-missed quizzes, all units
// Run from the repo root:  python3 tools/figures.py && node tools/build.js
const fs = require("fs");
const path = require("path");
const D = require("docx");

const ROOT = path.join(__dirname, "..");
const UNITS = fs.readdirSync(path.join(ROOT, "content")).filter((f) => f.endsWith(".js")).sort().map((f) => require(path.join(ROOT, "content", f)));
const SUB = /([A-Za-zΔμ])_(\d[if]?|[a-z]+)/g;
const NAVY = "1F3864", PURPLE = "5B2C83", GRAY = "666666";

// ---------- text helpers
const md = (s) => s.replace(SUB, "$1<sub>$2</sub>");
const plain = (s) => s.replace(/\*\*/g, "");
function tokens(s) {
  const out = [];
  s.split("**").forEach((seg, i) => {
    const bold = i % 2 === 1;
    let last = 0, m;
    SUB.lastIndex = 0;
    while ((m = SUB.exec(seg))) {
      out.push({ t: seg.slice(last, m.index + 1), bold });
      out.push({ t: m[2], bold, sub: true });
      last = m.index + m[0].length;
    }
    if (last < seg.length) out.push({ t: seg.slice(last), bold });
  });
  return out.filter((x) => x.t);
}

// ---------- IXL helpers
const ixlKey = ([code]) => {
  const m = code.match(/^(Physics|Grade 8|Precalculus) ([A-Z]+)(?:\.(\d+))?/);
  const [, course, letter, num] = m;
  const group = (course === "Physics" && "AB".includes(letter)) || letter === "KK" ? 0 : (course === "Physics" && letter === "C") || course === "Precalculus" ? 1 : 2;
  const courseRank = { "Grade 8": 0, Precalculus: 1, Physics: 2 }[course];
  return [group, group === 1 ? -courseRank : courseRank, letter, num ? +num : 99];
};
const cmp = (a, b) => { const x = ixlKey(a), y = ixlKey(b); for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; };
function ixlPlan(u) {
  const map = new Map();
  u.sections.forEach((s, i) => s.ixl.forEach(([code, name]) => {
    const k = code + "|" + name;
    if (!map.has(k)) map.set(k, { code, name, secs: [] });
    map.get(k).secs.push(i + 1);
  }));
  return [...map.values()].sort((a, b) => cmp([a.code], [b.code]));
}
function ixlShort(list) { // "Physics D.1–2, Grade 8 H.1–5"
  const by = new Map();
  list.forEach(([code]) => {
    const m = code.match(/^(.*) ([A-Z]+)(?:\.(\d+)| \(New!\))$/);
    const k = m[1] + " " + m[2];
    if (!by.has(k)) by.set(k, []);
    by.get(k).push(m[3] ? +m[3] : null);
  });
  return [...by.entries()].map(([k, nums]) => {
    const ns = nums.filter((n) => n !== null).sort((a, b) => a - b), parts = [];
    for (let i = 0; i < ns.length; i++) { let j = i; while (ns[j + 1] === ns[j] + 1) j++; parts.push(j > i ? `${ns[i]}–${ns[j]}` : `${ns[i]}`); i = j; }
    if (nums.includes(null)) parts.push("New!");
    return `${k}.${parts.join(", ")}`.replace(".New!", " (New!)");
  }).join(", ");
}

const STUDY = [
  "Cover the Notes column. Answer each cue question aloud from memory.",
  "Uncover, check, and mark every cue you missed.",
  "Redraw each Visual Memory Aid from memory, with its labels and its rule.",
  "Repeat tomorrow, and again a few days later. Recall spread over several days builds memory that rereading does not.",
  "Finish the IXL practice plan to SmartScore 80+ and score 8 out of 10 on the most-missed quiz before the unit test.",
];
const EVIDENCE = [
  ["Cornell notes self-test", "Answers at least 80% of the cue questions aloud with the Notes column covered."],
  ["Most-missed quiz", "Scores 8 out of 10 or better, and can explain why each missed answer was wrong."],
  ["Practice problems", "Solves at least 5 of the 6 unit problems with givens, equation, units, and a sense check shown."],
  ["IXL practice plan", "SmartScore 80 or higher on every skill in the unit's plan."],
  ["Lab report or design challenge", "Scores 3 or higher on each row of the lab rubric in docs/assessment.md."],
  ["Unit test", "Scores 3 (Proficient) or higher on each learning target, using the rubric in docs/assessment.md."],
];

// ---------- Markdown: Cornell notes
function notesMd(u) {
  const L = [];
  L.push(`# Cornell Notes: ${u.title}`, "", `*${u.subtitle}*`, "", "Name: ________________  Period: ______  Date: __________", "");
  L.push(`Printable version: [Cornell-Notes-${u.key}.docx](Cornell-Notes-${u.key}.docx) · Quiz: [most-missed questions](../../quizzes/index.html#${u.key}) · [Unit overview](README.md)`, "");
  L.push("## Learning Targets", "", ...u.targets.map((t) => `- ${md(t)}`), "", `**Essential Question:** ${u.essentialQuestion}`, "");
  L.push("> **How to use these notes:** the left column is your self-test. Cover the right column and answer each question aloud, then check.", "");
  u.sections.forEach((s, i) => {
    L.push(`## ${i + 1}. ${s.title}`, "", "| Cues / Questions | Notes |", "|---|---|");
    s.rows.forEach((r) => L.push(`| **${md(r.cue)}** | ${r.notes.map((n) => "• " + md(n)).join("<br>")} |`));
    L.push("", "**IXL practice (goal: SmartScore 80+)**", "");
    s.ixl.forEach(([c, n]) => L.push(`- **${c}** ${n}`));
    if (s.ixlNote) L.push(`- ${s.ixlNote}`);
    L.push("");
  });
  L.push("## Memory Tricks", "", "| Trick | When to use it |", "|---|---|", ...u.mnemonics.map(([t, w]) => `| **${md(t)}** | ${md(w)} |`), "");
  L.push("## Summary", "", md(u.summary), "");
  L.push("## Visual Memory Aids", "");
  u.visuals.forEach(([file, title, cap, rule]) => L.push(`### ${title}`, "", `<img src="figures/${file}" alt="${title}" width="420">`, "", `${md(cap)}  `, `**${md(rule)}**`, ""));
  L.push("## Study Method", "", ...STUDY.map((s, i) => `${i + 1}. ${s}`), "");
  L.push("## IXL Practice Plan", "", "Reach SmartScore 80+ on each skill before the unit test. Skill codes were checked against ixl.com on 2026-12-09; IXL renumbers skills from time to time, so match by skill name if a code has moved.", "");
  L.push("| Done | # | Skill | Skill name | Notes section |", "|---|---|---|---|---|");
  ixlPlan(u).forEach((p, i) => L.push(`| ☐ | ${i + 1} | ${p.code} | ${p.name} | ${p.secs.join(", ")} |`));
  const notes = u.sections.filter((s) => s.ixlNote).map((s) => s.ixlNote);
  if (notes.length) L.push("", notes.join(" "));
  L.push("", "*Self-test tip: cover the Notes column, answer the cues aloud, and redo each worked example on blank paper before checking.*", "");
  return L.join("\n");
}

// ---------- Markdown: unit overview
function unitMd(u) {
  const L = [];
  L.push(`# Unit ${u.num}: ${u.title}`, "", `**Pacing:** ${u.weeks} (suggested) · **Essential question:** ${u.essentialQuestion}`, "");
  L.push(`**NGSS (California):** ${u.ngss.join(" · ")}. Details in [docs/ngss-alignment.md](../../docs/ngss-alignment.md).`, "");
  L.push("## Unit checklist", "",
    `- [ ] Read and self-test the [Cornell notes](cornell-notes.md) (printable: [Word file](Cornell-Notes-${u.key}.docx))`,
    `- [ ] Score 8/10 or better on the [most-missed quiz](../../quizzes/index.html#${u.key})`,
    "- [ ] Complete the practice problems below", "- [ ] Finish the IXL practice plan (in the Cornell notes) to SmartScore 80+",
    "- [ ] Complete the unit lab or design challenge", "- [ ] Rate yourself 1–4 on each learning objective", "");
  L.push("## Key concepts to master", "", "| Concept | What you need to know |", "|---|---|", ...u.concepts.map(([c, d]) => `| **${c}** | ${md(d)} |`), "");
  L.push("## Learning objectives", "", "Rate each one 1–4 using the [proficiency scale](../../docs/assessment.md) at the start, middle, and end of the unit.", "",
    "| # | Objective | Start | Mid | End |", "|---|---|---|---|---|", ...u.targets.map((t, i) => `| ${u.num}.${i + 1} | ${md(t)} | | | |`), "");
  L.push("## Assessment criteria", "", "| Evidence | Proficient looks like |", "|---|---|", ...EVIDENCE.map(([e, p]) => `| ${e} | ${p.replace("docs/assessment.md", "[docs/assessment.md](../../docs/assessment.md)")} |`), "");
  L.push("## Most-missed ideas", "", "These are the misconceptions behind the quiz questions. Check that you can explain why each one is wrong.", "", ...u.quiz.map((q) => `- ${md(q.trap)}`), "");
  L.push("## Learning resources", "", ...u.resources.map(([n, url, w]) => `- [${n}](${url}): ${w}`), "");
  L.push("## Labs and investigations", "", ...u.labs.map((l) => `- ${l}`), "");
  L.push("## Practice problems", "", "Use g = 9.8 m/s². Show givens, equation, substitution, units, and a sense check. Open the answer only after you have tried.", "");
  u.practice.forEach(([q, a], i) => L.push(`${i + 1}. ${md(q)}`, "   <details><summary>Answer</summary>", "", `   ${md(a)}`, "", "   </details>", ""));
  L.push("## Real-world applications", "", ...u.realworld.map((r) => `- ${r}`), "");
  return L.join("\n");
}

// ---------- DOCX
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType } = D;
const runs = (s, o = {}) => tokens(s).map((k) => new TextRun({ text: k.t, bold: o.bold || k.bold, subScript: !!k.sub, size: o.size, color: o.color, italics: o.italics }));
const P = (s, o = {}) => new Paragraph({ children: typeof s === "string" ? runs(s, o) : s, spacing: { before: o.before || 0, after: o.after == null ? 60 : o.after }, keepNext: o.keepNext, indent: o.indent, alignment: o.align, border: o.border, shading: o.shading, numbering: o.numbering });
const bullet = (s, o = {}) => P(s, { ...o, after: 40, numbering: { reference: "bul", level: 0 } });
const rule = (color) => ({ bottom: { style: BorderStyle.SINGLE, size: 8, color, space: 2 } });
const fill = (c) => ({ type: ShadingType.CLEAR, fill: c, color: "auto" });
const cell = (children, w, o = {}) => new TableCell({ children, width: { size: w, type: WidthType.DXA }, shading: o.fill ? fill(o.fill) : undefined, columnSpan: o.span, margins: { top: 70, bottom: 70, left: 110, right: 110 }, borders: o.borders });
const row = (cells, o = {}) => new TableRow({ children: cells, cantSplit: true, tableHeader: o.header });
const full = (children, color) => row([cell(children, 9360, { fill: color, span: 2 })]);
const pageBreak = () => new Paragraph({ children: [new D.PageBreak()] });
function pngSize(file) { const b = fs.readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)]; }

function notesDocx(u) {
  const kids = [];
  // 1. Cover page
  kids.push(P(`Cornell Notes: ${u.title}`, { size: 36, bold: true, color: NAVY, after: 40 }));
  kids.push(P(u.subtitle, { italics: true, after: 100 }));
  kids.push(P("Name: ______________________________   Period: ________   Date: ______________", { after: 120 }));
  kids.push(P("Learning Targets", { bold: true, color: NAVY, after: 40 }));
  u.targets.forEach((t) => kids.push(bullet(t, { size: 19 })));
  kids.push(P([...runs("Essential Question: ", { bold: true, color: NAVY }), ...runs(u.essentialQuestion)], { before: 80, after: 100 }));
  kids.push(P("OUTLINE", { bold: true, color: NAVY, size: 24, border: rule(NAVY), after: 80 }));
  u.sections.forEach((s, i) => {
    kids.push(P(`${i + 1}. ${s.title}`, { bold: true, color: NAVY, size: 20, after: 10, keepNext: true }));
    kids.push(P(s.rows.map((r) => r.cue).join(" • "), { size: 17, indent: { left: 280 }, after: 10, keepNext: true }));
    kids.push(P(s.ixl.length ? "IXL: " + ixlShort(s.ixl) : "IXL: no match (see notes)", { size: 17, color: PURPLE, indent: { left: 280 }, after: 50 }));
  });
  kids.push(P("Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip", { size: 17, bold: true, color: NAVY, before: 60 }));
  kids.push(pageBreak());

  // 2. Cornell table
  const rows = [row([cell([P("CUES / QUESTIONS", { bold: true, color: NAVY, after: 0 })], 2700, { fill: "D9E2F3" }), cell([P("NOTES", { bold: true, color: NAVY, after: 0 })], 6660, { fill: "D9E2F3" })], { header: true })];
  u.sections.forEach((s, i) => {
    rows.push(full([P(`${i + 1}. ${s.title}`, { bold: true, color: NAVY, size: 24, after: 0, keepNext: true })], "D9E2F3"));
    s.rows.forEach((r, k) => { // the last cue row stays on the same page as the section's IXL box
      const kn = k === s.rows.length - 1;
      rows.push(row([cell([P(r.cue, { bold: true, color: NAVY, keepNext: kn })], 2700, { fill: "EEF3FA" }), cell(r.notes.map((n) => bullet(n, { keepNext: kn })), 6660)]));
    });
    const ix = [P("IXL PRACTICE (goal: SmartScore 80+)", { bold: true, color: PURPLE, after: 40 })];
    s.ixl.forEach(([c, n]) => ix.push(bullet(`**${c}** ${n}`)));
    if (s.ixlNote) ix.push(bullet(s.ixlNote));
    rows.push(full(ix, "EDE4F5"));
  });
  rows.push(full([P("MEMORY TRICKS", { bold: true, color: "375623", after: 40 }), ...u.mnemonics.map(([t]) => bullet(`**${t}**`))], "E2EFDA"));
  rows.push(full([P("SUMMARY", { bold: true, color: "7F6000", after: 40 }), P(u.summary)], "FFF2CC"));
  kids.push(new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: [2700, 6660], rows }));

  // 6. Visual memory aids
  kids.push(pageBreak(), P("VISUAL MEMORY AIDS", { bold: true, color: NAVY, size: 28, border: rule(NAVY), after: 160 }));
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, nb = { top: none, bottom: none, left: none, right: none };
  const panel = ([file, title, cap, ruleText]) => {
    const f = path.join(ROOT, "units", u.slug, "figures", file), [w, h] = pngSize(f), W = 280, H = Math.round((W * h) / w);
    return cell([
      P(title, { bold: true, color: NAVY, after: 40, keepNext: true }),
      new Paragraph({ children: [new D.ImageRun({ type: "png", data: fs.readFileSync(f), transformation: { width: W, height: H }, altText: { title, description: plain(cap), name: file } })], keepNext: true, spacing: { after: 40 } }),
      P(cap, { size: 19, after: 30, keepNext: true }), P(ruleText, { bold: true, color: NAVY, after: 200 }),
    ], 4680, { borders: nb });
  };
  const vrows = [];
  for (let i = 0; i < u.visuals.length; i += 2) vrows.push(row([panel(u.visuals[i]), u.visuals[i + 1] ? panel(u.visuals[i + 1]) : cell([P("")], 4680, { borders: nb })]));
  kids.push(new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: [4680, 4680], rows: vrows, borders: { ...nb, insideHorizontal: none, insideVertical: none } }));

  // 7. Memory tricks and study methods
  kids.push(pageBreak(), P("MEMORY TRICKS & STUDY METHODS", { bold: true, color: "375623", size: 28, shading: fill("E2EFDA"), after: 160 }));
  kids.push(P("Memory tricks and rules of thumb", { bold: true, color: NAVY, after: 80 }));
  u.mnemonics.forEach(([t, w]) => { kids.push(P(t, { bold: true, after: 10, keepNext: true })); kids.push(P("Use it for: " + w, { indent: { left: 280 }, after: 110 })); });
  kids.push(P("Study method", { bold: true, color: NAVY, before: 160, after: 80 }));
  STUDY.forEach((s, i) => kids.push(P(`${i + 1}.  ${s}`, { indent: { left: 280, hanging: 280 }, after: 90 })));

  // 8. IXL practice plan
  kids.push(pageBreak(), P("IXL PRACTICE PLAN", { bold: true, color: PURPLE, size: 28, border: rule(PURPLE), after: 120 }));
  kids.push(P("Reach SmartScore 80+ on every skill before the unit test. Work from the top down. Codes were checked on ixl.com on December 9, 2026. If a code has moved, match by skill name.", { after: 120 }));
  const W5 = [700, 500, 1900, 4860, 1400], hdr = ["Done", "#", "Skill", "Skill name", "Notes section"];
  const prow = [new TableRow({ tableHeader: true, cantSplit: true, children: hdr.map((h, i) => cell([P(h, { bold: true, color: PURPLE, after: 0 })], W5[i], { fill: "EDE4F5" })) })];
  ixlPlan(u).forEach((p, i) => prow.push(new TableRow({ cantSplit: true, children: ["☐", String(i + 1), p.code, p.name, p.secs.join(", ")].map((t, k) => cell([P(t, { after: 0, bold: k === 2 })], W5[k])) })));
  kids.push(new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: W5, rows: prow }));
  const nomatch = u.sections.filter((s) => s.ixlNote).map((s) => s.ixlNote).join(" ");
  if (nomatch) kids.push(P(nomatch, { before: 160, color: PURPLE }));
  kids.push(P("Self-test tip: cover the Notes column, answer each cue aloud, and redo every worked example on blank paper before you check it.", { italics: true, before: 160 }));

  const doc = new D.Document({
    creator: "Physics learning project", title: `Cornell Notes: ${u.title}`,
    styles: { default: { document: { run: { font: "Calibri", size: 21 } } } },
    numbering: { config: [{ reference: "bul", levels: [{ level: 0, format: D.LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 260, hanging: 200 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      footers: { default: new D.Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `${u.title} Cornell Notes | Page `, size: 16, color: GRAY }), new TextRun({ children: [D.PageNumber.CURRENT], size: 16, color: GRAY })] })] }) },
      children: kids,
    }],
  });
  return D.Packer.toBuffer(doc);
}

// ---------- run
(async () => {
  for (const u of UNITS) {
    const dir = path.join(ROOT, "units", u.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "README.md"), unitMd(u));
    fs.writeFileSync(path.join(dir, "cornell-notes.md"), notesMd(u));
    fs.writeFileSync(path.join(dir, `Cornell-Notes-${u.key}.docx`), await notesDocx(u));
    if (u.quiz.some((q) => q.choices.length !== 4 || new Set(q.choices).size !== 4)) throw new Error("bad quiz choices in " + u.slug);
  }
  const data = UNITS.map((u) => ({ key: u.key, num: u.num, title: u.title, quiz: u.quiz }));
  const frag = fs.readFileSync(path.join(__dirname, "quiz-template.html"), "utf8").replace("/*DATA*/[]", () => JSON.stringify(data).replace(/</g, "\\u003c"));
  fs.mkdirSync(path.join(ROOT, "quizzes"), { recursive: true });
  const split = frag.indexOf('<div class="wrap">');
  fs.writeFileSync(path.join(ROOT, "quizzes", "index.html"),
    `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${frag.slice(0, split)}</head>\n<body>\n${frag.slice(split)}</body>\n</html>\n`);
  if (process.argv[2]) fs.writeFileSync(process.argv[2], frag); // optional: body-fragment copy for publishing as a web page
  console.log(`built ${UNITS.length} units, ${UNITS.reduce((n, u) => n + u.quiz.length, 0)} quiz questions`);
})();
