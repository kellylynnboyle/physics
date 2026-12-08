// Build the Cornell notes .docx for every unit in content/*.json.
// Usage: NODE_PATH=$(npm root -g) node tools/make_notes.js
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Footer,
  AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType, PageNumber, PageBreak,
  VerticalAlign,
} = require("docx");

const ROOT = path.join(__dirname, "..");
const NAVY = "1F3864", PURPLE = "5B2C83", GRAY = "7F7F7F";
const FILL = { head: "D9E2F3", cue: "EEF3FA", ixl: "EDE4F5", green: "E2EFDA", gold: "FFF2CC" };
const W = { cue: 2700, notes: 6660, total: 9360 };
const FONT = "Calibri";

const line = { style: BorderStyle.SINGLE, size: 4, color: "8EA9DB" };
const borders = { top: line, bottom: line, left: line, right: line };
const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: none, bottom: none, left: none, right: none };
const margins = { top: 70, bottom: 70, left: 110, right: 110 };

// "**bold** text" -> TextRuns
function runs(text, base = {}) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) => {
    const bold = part.startsWith("**");
    return new TextRun({ text: bold ? part.slice(2, -2) : part, bold: bold || base.bold, font: FONT, size: base.size || 21, color: base.color, italics: base.italics });
  });
}
const para = (text, o = {}) => new Paragraph({
  children: runs(text, o), spacing: { before: o.before ?? 0, after: o.after ?? 60 },
  alignment: o.align, indent: o.indent, keepNext: o.keepNext, border: o.border,
  numbering: o.bullet ? { reference: "bullets", level: 0 } : undefined,
});
const rule = (color) => ({ bottom: { style: BorderStyle.SINGLE, size: 8, color, space: 2 } });

function cell(children, width, fill, span) {
  return new TableCell({
    children, borders, margins, columnSpan: span, verticalAlign: VerticalAlign.TOP,
    width: { size: width, type: WidthType.DXA },
    shading: fill ? { fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
  });
}
const fullRow = (children, fill) => new TableRow({ cantSplit: true, children: [cell(children, W.total, fill, 2)] });

// IXL code helpers -------------------------------------------------------
function parseCode(code) {
  const m = code.match(/^(.*) ([A-Z]+)(?:\.(\d+)| \(New!\))$/);
  return m ? { course: m[1], sec: m[2], num: m[3] ? +m[3] : null } : { course: code, sec: "", num: null };
}
function compress(codes) {
  const by = new Map();
  for (const c of codes) {
    const p = parseCode(c);
    if (!by.has(p.course)) by.set(p.course, new Map());
    const s = by.get(p.course);
    if (!s.has(p.sec)) s.set(p.sec, new Set());
    s.get(p.sec).add(p.num);
  }
  const out = [];
  for (const [course, secs] of by) {
    const parts = [];
    for (const [sec, set] of secs) {
      const nums = [...set].filter((n) => n !== null).sort((a, b) => a - b);
      const rs = [];
      for (let i = 0; i < nums.length; i++) {
        let j = i;
        while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
        rs.push(i === j ? `${nums[i]}` : `${nums[i]}–${nums[j]}`);
        i = j;
      }
      if (rs.length) parts.push(`${sec}.${rs.join(", ")}`);
      if (set.has(null)) parts.push(`${sec} (New!)`);
    }
    out.push(`${course} ${parts.join(", ")}`);
  }
  return out.join("; ");
}
function ixlPlan(unit) {
  const seen = new Set(), rows = [];
  const isLab = (s) => /Labs and Measurement/.test(s.t);
  const isVec = (c) => /^Physics C\.|^Precalculus/.test(c);
  const push = (filter) => unit.sections.forEach((s) => {
    const n = s.t.split(".")[0];
    s.ixl.forEach(([code, name]) => {
      if (!filter(s, code) || seen.has(code)) return;
      seen.add(code);
      rows.push([code, name.replace(/ \(.*\)$/, ""), n]);
    });
  });
  push((s) => isLab(s));
  push((s, c) => isVec(c));
  push(() => true);
  return rows;
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

function build(unit) {
  const kids = [];
  // ---- cover ----
  kids.push(para(`Cornell Notes: ${unit.title}`, { size: 36, bold: true, color: NAVY, after: 40 }));
  kids.push(para(unit.subtitle, { italics: true, size: 20, color: "404040", after: 100 }));
  kids.push(para("Name: ______________________________   Period: ______   Date: ______________", { size: 20, after: 120 }));
  kids.push(para("Learning Targets", { bold: true, color: NAVY, size: 22, after: 30 }));
  unit.targets.forEach((t) => kids.push(para(t, { bullet: true, size: 19, after: 10 })));
  kids.push(para(`**Essential Question:** ${unit.essential}`, { size: 20, before: 80, after: 100 }));
  kids.push(para("OUTLINE", { bold: true, color: NAVY, size: 24, after: 60, border: rule(NAVY) }));
  unit.sections.forEach((s) => {
    kids.push(para(s.t, { bold: true, color: NAVY, size: 20, after: 0, keepNext: true }));
    kids.push(para(s.rows.map((r) => r[2] || r[0]).join(" • "), { size: 17, indent: { left: 280 }, after: 0 }));
    kids.push(para(`IXL: ${compress(s.ixl.map((i) => i[0]))}`, { size: 17, color: PURPLE, indent: { left: 280 }, after: 50 }));
  });
  kids.push(para("Memory Tricks • Summary • Visual Memory Aids • Memory Tricks & Study Methods • IXL Practice Plan • Self-Test Tip", { size: 18, bold: true, color: NAVY, before: 40 }));
  kids.push(new Paragraph({ children: [new PageBreak()] }));

  // ---- Cornell table ----
  const rows = [new TableRow({
    tableHeader: true, cantSplit: true,
    children: [
      cell([para("CUES / QUESTIONS", { bold: true, color: NAVY, size: 20, after: 0 })], W.cue, FILL.head),
      cell([para("NOTES", { bold: true, color: NAVY, size: 20, after: 0 })], W.notes, FILL.head),
    ],
  })];
  unit.sections.forEach((s) => {
    rows.push(fullRow([para(s.t, { bold: true, color: NAVY, size: 24, after: 0, keepNext: true })], FILL.head));
    s.rows.forEach(([cue, notes], i) => {
      // only the last cue row is tied to the IXL box below it, so the box is never orphaned
      const keepNext = i === s.rows.length - 1;
      rows.push(new TableRow({
        cantSplit: true,
        children: [
          cell([para(cue, { bold: true, color: NAVY, size: 20, after: 0, keepNext })], W.cue, FILL.cue),
          cell(notes.map((n) => para(n, { bullet: true, after: 40, keepNext })), W.notes),
        ],
      }));
    });
    const ix = [para("IXL PRACTICE (goal: SmartScore 80+)", { bold: true, color: PURPLE, size: 20, after: 30 })];
    s.ixl.forEach(([code, name]) => ix.push(para(`**${code}** ${name}`, { bullet: true, size: 20, after: 10 })));
    if (s.ixlNote) ix.push(para(s.ixlNote, { italics: true, size: 19, after: 0, before: 30 }));
    rows.push(fullRow(ix, FILL.ixl));
  });
  rows.push(fullRow([
    para("MEMORY TRICKS", { bold: true, color: "375623", size: 22, after: 30, keepNext: true }),
    ...unit.mnemonics.map((m) => para(`**${m[0]}**`, { bullet: true, after: 20, keepNext: true })),
  ], FILL.green));
  rows.push(fullRow([
    para("SUMMARY", { bold: true, color: "7F6000", size: 22, after: 30 }),
    para(unit.summary, { after: 0 }),
  ], FILL.gold));
  kids.push(new Table({ width: { size: W.total, type: WidthType.DXA }, columnWidths: [W.cue, W.notes], rows }));

  // ---- visual memory aids ----
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(para("VISUAL MEMORY AIDS", { bold: true, color: NAVY, size: 28, after: 60, border: rule(NAVY) }));
  kids.push(para("Each panel has a diagram, one sentence saying what it shows, and the rule that goes with it. Redraw each one from memory.", { italics: true, size: 19, after: 120 }));
  const vrows = [];
  for (let i = 0; i < unit.visuals.length; i += 2) {
    vrows.push(new TableRow({
      cantSplit: true,
      children: [0, 1].map((k) => {
        const v = unit.visuals[i + k];
        if (!v) return new TableCell({ children: [new Paragraph("")], borders: noBorders, width: { size: 4680, type: WidthType.DXA } });
        const file = path.join(__dirname, "figures", v.fig + ".png");
        const { w, h } = pngSize(file);
        const width = 285, height = Math.min(Math.round((285 * h) / w), 250);
        return new TableCell({
          borders: noBorders, width: { size: 4680, type: WidthType.DXA },
          margins: { top: 80, bottom: 160, left: 100, right: 100 },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER, spacing: { after: 60 },
              children: [new ImageRun({ type: "png", data: fs.readFileSync(file), transformation: { width: Math.round((height * w) / h), height }, altText: { title: v.fig, description: v.caption, name: v.fig } })],
            }),
            para(v.caption, { size: 19, after: 30 }),
            para(`**${v.rule}**`, { size: 20, color: NAVY, after: 0 }),
          ],
        });
      }),
    }));
  }
  kids.push(new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: [4680, 4680], rows: vrows }));

  // ---- memory tricks & study methods ----
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(new Table({
    width: { size: 9360, type: WidthType.DXA }, columnWidths: [9360],
    rows: [new TableRow({ children: [new TableCell({
      borders: noBorders, margins, width: { size: 9360, type: WidthType.DXA },
      shading: { fill: FILL.green, type: ShadingType.CLEAR, color: "auto" },
      children: [para("MEMORY TRICKS & STUDY METHODS", { bold: true, color: "375623", size: 28, after: 0 })],
    })] })],
  }));
  kids.push(para("Memory tricks for this unit", { bold: true, color: NAVY, size: 22, before: 140, after: 50 }));
  unit.mnemonics.forEach((m) => {
    kids.push(para(`**${m[0]}**`, { bullet: true, after: 0 }));
    kids.push(para(`Use it for: ${m[1]}`, { size: 19, color: "404040", indent: { left: 720 }, after: 70 }));
  });
  kids.push(para("How to study from these notes", { bold: true, color: NAVY, size: 22, before: 140, after: 50 }));
  [
    "**Cover the Notes column** and answer each cue question aloud.",
    "**Check and mark misses.** Put a small dot next to every cue you could not answer.",
    "**Redraw each Visual Memory Aid** from memory, including its rule.",
    "**Repeat the next day and again a few days later.** Recall spread over several days builds retention that rereading does not.",
    "**Finish the IXL plan** to SmartScore 80+ before the test, then take the unit quiz in the quiz folder.",
  ].forEach((t, i) => kids.push(para(`${i + 1}.  ${t}`, { after: 60, indent: { left: 360, hanging: 360 } })));

  // ---- IXL practice plan ----
  kids.push(new Paragraph({ children: [new PageBreak()] }));
  kids.push(para("IXL PRACTICE PLAN", { bold: true, color: PURPLE, size: 28, after: 60, border: rule(PURPLE) }));
  kids.push(para("Work each skill to a SmartScore of 80 or higher before the unit test. Check the box when it is done.", { size: 20, after: 120 }));
  const cw = [700, 500, 1900, 4860, 1400];
  const hdr = ["Done", "#", "Skill", "Skill name", "Notes section"];
  const pc = (t, i, o = {}) => new TableCell({
    borders, margins: { top: 50, bottom: 50, left: 90, right: 90 }, width: { size: cw[i], type: WidthType.DXA },
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
    children: [para(t, { size: 20, bold: o.bold, color: o.color, after: 0, align: i < 2 || i === 4 ? AlignmentType.CENTER : undefined })],
  });
  const plan = ixlPlan(unit);
  kids.push(new Table({
    width: { size: 9360, type: WidthType.DXA }, columnWidths: cw,
    rows: [
      new TableRow({ tableHeader: true, children: hdr.map((h, i) => pc(h, i, { bold: true, color: PURPLE, fill: FILL.ixl })) }),
      ...plan.map((r, n) => new TableRow({ cantSplit: true, children: [pc("☐", 0), pc(String(n + 1), 1), pc(r[0], 2, { bold: true }), pc(r[1], 3), pc(r[2], 4)] })),
    ],
  }));
  kids.push(para(`**No IXL match:** ${unit.noIxl}`, { size: 20, before: 140, after: 100 }));
  kids.push(para("Self-test tip: cover the Notes column, answer each cue aloud, then redo every worked example on blank paper without looking. Anything you miss goes on tomorrow's list.", { italics: true, size: 20 }));

  return new Document({
    creator: "Physics learning project", title: `Cornell Notes: ${unit.title}`,
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
        new TextRun({ text: `${unit.title} Cornell Notes | Page `, font: FONT, size: 16, color: GRAY }),
        new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: GRAY }),
      ] })] }) },
      children: kids,
    }],
  });
}

(async () => {
  const dir = path.join(ROOT, "content");
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
    const unit = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    const out = path.join(ROOT, "units", unit.id);
    fs.mkdirSync(out, { recursive: true });
    const file = path.join(out, `Cornell-Notes-${unit.title.replace(/'/g, "").replace(/[^A-Za-z]+/g, "-")}.docx`);
    fs.writeFileSync(file, await Packer.toBuffer(build(unit)));
    console.log("wrote", path.relative(ROOT, file));
  }
})();
