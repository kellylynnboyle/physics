"""Generate the Markdown outline, unit pages, tracker, and the interactive quiz
from content/*.json.

Usage: python3 tools/build_site.py [artifact-fragment-output-path]
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
units = [json.load(open(p, encoding="utf-8")) for p in sorted(glob.glob(os.path.join(ROOT, "content", "*.json")))]


def notes_file(u):
    return "Cornell-Notes-" + re.sub(r"[^A-Za-z]+", "-", u["title"].replace("'", "")) + ".docx"


def plain(s):
    return s.replace("**", "")


def ixl_plan(u):
    seen, rows = set(), []

    def push(flt):
        for s in u["sections"]:
            n = s["t"].split(".")[0]
            for code, name in s["ixl"]:
                if flt(s, code) and code not in seen:
                    seen.add(code)
                    rows.append((code, re.sub(r" \(.*\)$", "", name), n))
    push(lambda s, c: "Labs and Measurement" in s["t"])
    push(lambda s, c: c.startswith("Physics C.") or c.startswith("Precalculus"))
    push(lambda s, c: True)
    return rows


MASTERY = """| Level | Meaning | Evidence |
|---|---|---|
| 4 - Extends | Solves unfamiliar, multi-step problems and explains the reasoning | 90%+ on the unit test items for the objective; can teach it to a partner |
| 3 - Meets (mastery) | Solves standard problems correctly with units and a sense check | 80%+ on the unit quiz and test items; IXL SmartScore 80+ |
| 2 - Approaching | Sets up problems correctly but makes errors, or needs the notes | 60-79% on quiz and test items; IXL SmartScore 60-79 |
| 1 - Beginning | Cannot yet start the problem without help | Below 60%; reteach and retake |"""


def unit_page(u):
    o = []
    a = o.append
    a(f"# Unit {u['num']}: {u['title']}\n")
    a(f"**Pacing:** {u['weeks']} (suggested)  \n**Essential question:** {u['essential']}\n")
    a("[Back to project outline](../../README.md) | "
      f"[Cornell notes (.docx)]({notes_file(u)}) | [Interactive quiz](../../quiz/index.html)\n")

    a("## NGSS alignment (California, Physics in the Universe course model)\n")
    a("| Standard | How this unit addresses it |\n|---|---|")
    for code, text in u["ngss"]:
        a(f"| **{code}** | {text} |")

    a("\n## Key concepts to master\n")
    for c in u["concepts"]:
        a(f"- [ ] {c}")

    a("\n## Learning objectives and assessment criteria\n")
    a("Mastery of an objective means Level 3 or higher on the scale in the "
      "[project outline](../../README.md#assessment-criteria).\n")
    a("| ID | Students can... | Standard / practice | Assessed by |\n|---|---|---|---|")
    for oid, text, std in u["objectives"]:
        qs = [str(i + 1) for i, q in enumerate(u["quiz"]) if q["obj"] == oid]
        ev = []
        if qs:
            ev.append("Quiz Q" + ", Q".join(qs))
        if re.search(r"lab|data|Design|design|Collect|Predict a landing", text):
            ev.append("lab report or design rubric")
        ev.append("unit test")
        a(f"| {oid} | {text} | {std} | {'; '.join(ev)} |")

    a("\n## Cornell notes\n")
    a(f"Download: **[{notes_file(u)}]({notes_file(u)})** (cover outline, cue questions and notes, "
      "visual memory aids, memory tricks, and the IXL practice plan).\n")
    a("Cue questions to answer aloud with the Notes column covered:\n")
    for s in u["sections"]:
        a(f"**{s['t']}**\n")
        for cue, _ in [(r[0], r[1]) for r in s["rows"]]:
            a(f"- [ ] {cue}")
        a("")

    a("## Most-missed questions quiz\n")
    a(f"Ten questions built on the misconceptions students most often bring to this topic. "
      f"Open [quiz/index.html](../../quiz/index.html) and choose **{u['short']}**. "
      "Each answer shows why it is right and names the trap. Goal: 8 out of 10.\n")
    a("| # | Question | Trap it tests | Objective |\n|---|---|---|---|")
    for i, q in enumerate(u["quiz"]):
        a(f"| {i + 1} | {q['q']} | {q['trap']} | {q['obj']} |")

    a("\n## Learning resources\n")
    for name, url, what in u["resources"]:
        a(f"- [{name}]({url}): {what}")

    a("\n## Practice problems\n")
    a("Use g = 9.8 m/s². Show givens, equation, substitution, and units. Goal: 6 of 8 correct without notes.\n")
    for i, (q, _) in enumerate(u["practice"]):
        a(f"{i + 1}. {q}")
    a("\n<details><summary>Answers</summary>\n")
    for i, (_, ans) in enumerate(u["practice"]):
        a(f"{i + 1}. {ans}")
    a("\n</details>\n")

    a("## Real-world applications\n")
    for r in u["realworld"]:
        a(f"- {r}")

    a("\n## IXL practice plan (goal: SmartScore 80+)\n")
    a("| Done | Skill | Skill name | Notes section |\n|---|---|---|---|")
    for code, name, sec in ixl_plan(u):
        a(f"| [ ] | {code} | {name} | {sec} |")
    a(f"\n**No IXL match:** {u['noIxl']}\n")

    a("## Unit checklist\n")
    for item in [
        "Read the tutorial pages and fill in or review the Cornell notes",
        "Answer every cue question aloud with the Notes column covered",
        "Redraw each Visual Memory Aid from memory",
        "Complete the lab and hand in the lab report",
        "Finish the practice problems (6 of 8 or better)",
        "Finish the IXL plan (SmartScore 80+ on each skill)",
        "Score 8 of 10 or better on the most-missed questions quiz",
        "Take the unit test",
    ]:
        a(f"- [ ] {item}")
    return "\n".join(o) + "\n"


def readme():
    o = []
    a = o.append
    a("# Physics: Semester 1 Learning Project\n")
    a("A complete, shareable study project for 11th grade physics covering **kinematics, projectile "
      "motion, Newton's laws, momentum, and work and energy**. Learning goals follow the California "
      "Next Generation Science Standards (CA NGSS), high school Physics in the Universe course model.\n")
    a("## What is in this project\n")
    a("| For each of the five units | Where |\n|---|---|")
    a("| Unit page: key concepts, objectives, assessment criteria, resources, practice problems, real-world applications, checklists | `units/<unit>/README.md` |")
    a("| Cornell notes (Word document, ready to print) | `units/<unit>/Cornell-Notes-*.docx` |")
    a("| Interactive quiz of the most-missed questions, with explanations | [`quiz/index.html`](quiz/index.html) |")
    a("| Student progress tracker | [`PROGRESS_TRACKER.md`](PROGRESS_TRACKER.md) |")
    a("| Instructor guide: pacing, labs, grading, what to check | [`INSTRUCTOR_GUIDE.md`](INSTRUCTOR_GUIDE.md) |")

    a("\n## Semester 1 outline\n")
    a("| Unit | Topic | Suggested pacing | NGSS performance expectations | Notes | Quiz |\n|---|---|---|---|---|---|")
    for u in units:
        pes = ", ".join(c for c, _ in u["ngss"] if c.startswith("HS-"))
        a(f"| {u['num']} | [{u['title']}](units/{u['id']}/README.md) | {u['weeks']} | {pes} | "
          f"[docx](units/{u['id']}/{notes_file(u)}) | 10 questions |")

    a("\n## How to use it\n")
    a("**Students**\n")
    a("1. Open the unit page and read the key concepts and objectives.")
    a("2. Print the Cornell notes. Study by covering the Notes column and answering each cue aloud.")
    a("3. Work the practice problems, then the IXL plan.")
    a("4. Take the quiz. Read the explanation for every question you miss, then use **Retry missed**.")
    a("5. Check items off in the [progress tracker](PROGRESS_TRACKER.md).\n")
    a("**Instructors**\n")
    a("1. Adjust the pacing and labs in the [instructor guide](INSTRUCTOR_GUIDE.md) to your calendar.")
    a("2. Compare the learning targets on each Cornell notes cover with the targets you post in class.")
    a("3. Use the objective IDs (K1, P1, N1, M1, E1, ...) to record mastery levels in your gradebook.\n")

    a("## Master checklist\n")
    for u in units:
        a(f"### Unit {u['num']}: {u['title']} ({u['weeks']})\n")
        a(f"*{u['essential']}*\n")
        for oid, text, _ in u["objectives"]:
            a(f"- [ ] **{oid}** {text}")
        a(f"- [ ] Cornell notes self-test complete ([notes](units/{u['id']}/{notes_file(u)}))")
        a(f"- [ ] Practice problems 6 of 8 or better ([unit page](units/{u['id']}/README.md#practice-problems))")
        a("- [ ] IXL plan at SmartScore 80+")
        a("- [ ] Quiz 8 of 10 or better")
        a("- [ ] Lab report or design project handed in")
        a("- [ ] Unit test taken\n")

    a("## Assessment criteria\n")
    a("Each objective is scored on a four-level mastery scale. Level 3 is the goal for every student.\n")
    a(MASTERY)
    a("\nSuggested weighting for a unit grade (adjust to your syllabus):\n")
    a("| Evidence | Weight | Mastery mark |\n|---|---|---|")
    a("| Unit test | 40% | 80% or higher |")
    a("| Labs and design projects (claim, evidence, reasoning; data table; graph; error analysis) | 25% | Rubric level 3 on each row |")
    a("| Most-missed questions quiz | 10% | 8 of 10 |")
    a("| IXL practice plan | 10% | SmartScore 80+ on each skill |")
    a("| Practice problems | 10% | 6 of 8 with work shown |")
    a("| Cornell notes self-test | 5% | Every cue answered aloud; summary written |")

    a("\n## NGSS map\n")
    a("| Performance expectation | Unit | Where it is assessed |\n|---|---|---|")
    for pe, unit, where in [
        ("HS-PS2-1 Newton's second law (analyze data)", "3 (supported by 1 and 2)", "Force and acceleration lab; objective N3, N6"),
        ("HS-PS2-2 Conservation of momentum (mathematical representations)", "4", "Colliding-carts lab; objectives M4, M5"),
        ("HS-PS2-3 Design a device that minimizes force in a collision", "4", "Egg-drop or crumple-zone design; objectives M3, M6"),
        ("HS-PS3-1 Computational model of energy change in a system", "5", "Energy bar charts and spreadsheet model; objectives E2, E4"),
        ("HS-PS3-2 Energy as motion and relative position", "5", "Ramp or pendulum energy lab; objectives E3, E4"),
        ("HS-PS3-3 Design a device that converts energy", "5", "Energy-conversion device project; objective E6"),
        ("HS-ETS1-2 Break a design problem into smaller problems", "4 and 5", "Both design projects"),
    ]:
        a(f"| {pe} | {unit} | {where} |")
    a("\nKinematics and projectile motion are not separate NGSS performance expectations. They build the "
      "mathematics and data practices (SEP 4, SEP 5) that HS-PS2-1 depends on.\n")
    a("Standards source: [NGSS for California Public Schools](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp) "
      "and the [Grades 9-12 Physical Science standards (PDF)](https://www.cde.ca.gov/pd/ca/sc/documents/ngsshsphyicalscidci.pdf).\n")

    a("## Semester 2 (not built yet)\n")
    a("Electricity, magnetism, waves, light, plate tectonics, earthquakes, and nuclear physics follow the "
      "same pattern. Add a file to `content/` for each unit and rebuild.\n")

    a("## Rebuilding the files\n")
    a("Everything is generated from the unit files in `content/`. Edit a unit file, then run:\n")
    a("```sh\npython3 tools/make_figures.py          # diagrams (needs matplotlib)\n"
      "NODE_PATH=$(npm root -g) node tools/make_notes.js   # Cornell notes (needs the docx package)\n"
      "python3 tools/build_site.py            # unit pages, tracker, quiz\n```\n")
    return "\n".join(o)


def tracker():
    o = ["# Progress Tracker\n",
         "Name: ______________________   Period: ______\n",
         "Record a mastery level (1-4) for each objective after the quiz and again after the unit test. "
         "Level 3 means you can do it correctly without notes. See the scale in the "
         "[project outline](README.md#assessment-criteria).\n"]
    for u in units:
        o.append(f"## Unit {u['num']}: {u['title']}\n")
        o.append("| Objective | I can... | After quiz (1-4) | After test (1-4) | What I will do to improve |\n|---|---|---|---|---|")
        for oid, text, _ in u["objectives"]:
            o.append(f"| {oid} | {text} |  |  |  |")
        o.append("\n| Task | Goal | My result | Date |\n|---|---|---|---|")
        for task, goal in [("Cornell notes self-test", "every cue answered aloud"), ("Practice problems", "6 of 8"),
                           ("IXL practice plan", f"SmartScore 80+ on all {len(ixl_plan(u))} skills"),
                           ("Most-missed questions quiz", "8 of 10"), ("Lab report or design project", "rubric level 3"),
                           ("Unit test", "80%")]:
            o.append(f"| {task} | {goal} |  |  |")
        o.append("")
    return "\n".join(o)


def instructor():
    o = []
    a = o.append
    a("# Instructor Guide\n")
    a("## Please check before sharing with students\n")
    a("- **Learning targets and essential questions** were written from the NGSS standards and the topic list, "
      "not from your slides. Compare them with what you post in class.")
    a("- **Pacing** assumes an 18-week semester. Shift the weeks to match your calendar.")
    a("- **Labs** are suggested standard labs. Swap in the labs you actually run; the Cornell notes "
      "'Labs and Measurement' section is the only place that needs editing.")
    a("- **'Most-missed' quiz questions** are based on well-documented physics misconceptions "
      "(for example the ideas tested by the Force Concept Inventory), not on your own students' results. "
      "Replace or add questions from your item analysis in `content/*.json`.")
    a("- **IXL codes** were copied from the live IXL Physics, Precalculus, and Grade 8 science pages in "
      "December 2026. IXL renumbers skills from time to time; skills marked '(New!)' have no number yet.")
    a("- All answers use **g = 9.8 m/s²**.\n")
    a("## Pacing and labs\n")
    a("| Unit | Weeks | Suggested labs and projects | Summative evidence |\n|---|---|---|---|")
    labs = {
        1: "Constant-velocity buggy lab; cart on a ramp (a = 2d/t²); measuring g",
        2: "Marble off the table (predict the landing spot); launcher angle vs. range",
        3: "Force, mass, and acceleration with a cart and hanging mass (HS-PS2-1); coefficient of friction",
        4: "Colliding carts (HS-PS2-2); egg-drop or crumple-zone design challenge (HS-PS2-3)",
        5: "Ramp or pendulum energy; stair-climb power; energy-conversion device (HS-PS3-3)",
    }
    for u in units:
        a(f"| {u['num']}. {u['title']} | {u['weeks']} | {labs[u['num']]} | Unit test; lab report or design rubric |")
    a("\n## Assessment criteria\n")
    a(MASTERY)
    a("\n### Lab report rubric (score each row 1-4)\n")
    a("| Row | Level 3 (meets) |\n|---|---|")
    for row, text in [
        ("Question and variables", "States the experimental question and names the independent, dependent, and controlled variables"),
        ("Data", "Organized table with units, at least three trials, sensible significant figures"),
        ("Graph and analysis", "Correct axes and labels, best-fit line or curve, slope or area interpreted with units"),
        ("Claim, evidence, reasoning", "Claim answers the question, cites specific data, and connects it to the physics principle"),
        ("Error analysis", "Calculates percent error or difference and names specific, plausible sources"),
    ]:
        a(f"| {row} | {text} |")
    a("\n### Design project rubric (HS-PS2-3, HS-PS3-3)\n")
    a("| Row | Level 3 (meets) |\n|---|---|")
    for row, text in [
        ("Criteria and constraints", "Lists measurable criteria and the constraints given"),
        ("Physics explanation", "Explains the design with the unit's principle (impulse and time, or energy transfer) using a diagram or bar chart"),
        ("Testing", "Records results from at least two tests"),
        ("Refinement", "Changes the design based on test evidence and explains why"),
    ]:
        a(f"| {row} | {text} |")
    a("\n## Tracking progress\n")
    a("- Each objective has an ID (K1-K6, P1-P5, N1-N6, M1-M6, E1-E6). Every quiz question is tagged with one.")
    a("- The quiz results screen lists the objectives a student missed. Have students copy these into the "
      "[progress tracker](PROGRESS_TRACKER.md).")
    a("- The quiz saves progress only in the student's own browser. It does not report scores to you; "
      "collect a screenshot or the tracker sheet if you want a record.\n")
    a("## Quiz question bank by objective\n")
    for u in units:
        a(f"**{u['title']}**: " + "; ".join(
            f"{oid} (Q{', Q'.join(str(i + 1) for i, q in enumerate(u['quiz']) if q['obj'] == oid) or 'lab only'})"
            for oid, _, _ in u["objectives"]) + "\n")
    return "\n".join(o)


def quiz_html():
    data = [{
        "id": u["id"], "title": u["title"], "short": u["short"],
        "objectives": {oid: text for oid, text, _ in u["objectives"]},
        "questions": u["quiz"],
    } for u in units]
    tpl = open(os.path.join(ROOT, "tools", "quiz_template.html"), encoding="utf-8").read()
    return tpl.replace("/*__DATA__*/[]", json.dumps(data, ensure_ascii=False).replace("</", "<\\/"))


def write(rel, text):
    p = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(text)
    print("wrote", rel)


if __name__ == "__main__":
    for u in units:
        write(f"units/{u['id']}/README.md", unit_page(u))
    write("README.md", readme())
    write("PROGRESS_TRACKER.md", tracker())
    write("INSTRUCTOR_GUIDE.md", instructor())
    frag = quiz_html()
    write("quiz/index.html",
          '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
          '<meta name="viewport" content="width=device-width, initial-scale=1">\n</head>\n<body>\n'
          + frag + "\n</body>\n</html>\n")
    if len(sys.argv) > 1:
        open(sys.argv[1], "w", encoding="utf-8").write(frag)
        print("wrote artifact fragment", sys.argv[1])
