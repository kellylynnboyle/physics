# Physics: Semester 1 Learning Project (Grade 11)

A complete, shareable study project for the first semester of 11th grade Physics: **Kinematics, Projectile Motion, Newton's Laws, Momentum, and Work & Energy**. Each unit has key concepts, Cornell notes, an interactive quiz on the most-missed questions, learning resources, practice problems with answers, real-world applications, learning objectives, and assessment criteria.

Learning goals follow the **Next Generation Science Standards for California (CA NGSS)**, high school three-course model, *Physics in the Universe* (Physics and Earth Science). See [docs/ngss-alignment.md](docs/ngss-alignment.md).

## Project outline

| Unit | Topic | Suggested pacing | Main CA NGSS goals | Overview | Cornell notes | Quiz |
|---|---|---|---|---|---|---|
| 1 | Kinematics | Weeks 1–4 | Foundation for HS-PS2-1 | [Unit page](units/01-kinematics/README.md) | [Notes](units/01-kinematics/cornell-notes.md) · [Word](units/01-kinematics/Cornell-Notes-kinematics.docx) | [10 questions](quizzes/index.html#kinematics) |
| 2 | Projectile Motion | Weeks 5–7 | Foundation for HS-PS2-1 | [Unit page](units/02-projectile-motion/README.md) | [Notes](units/02-projectile-motion/cornell-notes.md) · [Word](units/02-projectile-motion/Cornell-Notes-projectile-motion.docx) | [10 questions](quizzes/index.html#projectile-motion) |
| 3 | Newton's Laws | Weeks 8–11 | HS-PS2-1 | [Unit page](units/03-newtons-laws/README.md) | [Notes](units/03-newtons-laws/cornell-notes.md) · [Word](units/03-newtons-laws/Cornell-Notes-newtons-laws.docx) | [10 questions](quizzes/index.html#newtons-laws) |
| 4 | Momentum | Weeks 12–14 | HS-PS2-2, HS-PS2-3 | [Unit page](units/04-momentum/README.md) | [Notes](units/04-momentum/cornell-notes.md) · [Word](units/04-momentum/Cornell-Notes-momentum.docx) | [10 questions](quizzes/index.html#momentum) |
| 5 | Work & Energy | Weeks 15–18 | HS-PS3-1, HS-PS3-2, HS-PS3-3 | [Unit page](units/05-work-energy/README.md) | [Notes](units/05-work-energy/cornell-notes.md) · [Word](units/05-work-energy/Cornell-Notes-work-energy.docx) | [10 questions](quizzes/index.html#work-energy) |

Pacing is a suggestion for an 18-week semester. Adjust it to the school calendar.

## What is in each unit

- **Unit page (`README.md`)**: unit checklist, key concepts to master, learning objectives with a self-rating table, assessment criteria, the most-missed ideas, learning resources, labs, six practice problems with hidden answers, and real-world applications.
- **Cornell notes (`cornell-notes.md` and a printable `.docx`)**: cue questions on the left, notes and worked examples on the right, an IXL practice box for every section, memory tricks, a summary, visual memory aids, a study method, and an IXL practice plan checklist.
- **Interactive quiz (`quizzes/index.html`)**: ten questions per unit built on the misconceptions students most often bring to that topic. Each answer shows an explanation and why the question is commonly missed. Missed questions can be retried.

## How to open the quizzes

GitHub shows HTML files as source code, so use one of these:

1. **Download** `quizzes/index.html` and open it in any browser. It is one self-contained file and works offline.
2. **Turn on GitHub Pages** for this repository (Settings → Pages → deploy from the main branch). The quizzes will then be live at `https://<username>.github.io/physics/quizzes/`.

## Student checklist

For each unit, in order:

- [ ] Read the unit page and rate yourself 1–4 on each learning objective (Start column)
- [ ] Work through the Cornell notes one section at a time, then self-test with the Notes column covered
- [ ] Do the IXL skills listed after each section (goal: SmartScore 80+)
- [ ] Redraw each visual memory aid from memory
- [ ] Solve the six practice problems before opening the answers
- [ ] Take the most-missed quiz (goal: 8 out of 10), then retry the ones you missed the next day
- [ ] Complete the unit lab or design challenge
- [ ] Rate yourself again (End column) and record it in the [progress tracker](docs/assessment.md#progress-tracker)

| Unit | Notes self-test | Practice problems | IXL plan 80+ | Quiz 8/10 | Lab or design | Unit test |
|---|---|---|---|---|---|---|
| 1. Kinematics | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 2. Projectile Motion | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 3. Newton's Laws | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 4. Momentum | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 5. Work & Energy | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

## Instructor checklist

- [ ] Compare each unit's learning targets and essential question with what you post in class. They were written from the standards, not from a class deck, so edit them to match.
- [ ] Confirm the pacing against the school calendar.
- [ ] Choose which suggested labs you will run. Each unit page lists options tied to the NGSS performance expectations.
- [ ] Use the quiz as a pre-test and post-test. The "most-missed ideas" list on each unit page names the misconception behind each question.
- [ ] Use the [proficiency scale, lab rubric, and progress tracker](docs/assessment.md) for grading and conferences.
- [ ] Check IXL skill codes at the start of each unit. IXL renumbers skills from time to time. Codes here were checked on ixl.com on December 9, 2026.

## Learning objectives and assessment at a glance

Every unit lists six or seven "I can" objectives, numbered by unit (for example 3.4). Progress is tracked on a 1–4 proficiency scale with six kinds of evidence: notes self-test, most-missed quiz, practice problems, IXL plan, lab or design challenge, and unit test. Full details are in [docs/assessment.md](docs/assessment.md).

## Semester 2 roadmap (not yet built)

Electricity, magnetism, waves, light, plate tectonics, earthquakes, and nuclear physics. The matching CA NGSS performance expectations are listed in [docs/ngss-alignment.md](docs/ngss-alignment.md#semester-2-roadmap) so the same unit structure can be extended.

## Repository layout

```
README.md                 this outline and the checklists
docs/
  ngss-alignment.md       CA NGSS performance expectations for each unit
  assessment.md           proficiency scale, lab rubric, progress tracker
units/<unit>/
  README.md               unit overview (generated)
  cornell-notes.md        Cornell notes (generated)
  Cornell-Notes-*.docx    printable Cornell notes (generated)
  figures/                visual memory aids (generated)
quizzes/index.html        interactive quizzes for all five units (generated)
content/                  the single source of truth for every unit
tools/                    scripts that generate everything above
```

## Editing the content

All unit text, quiz questions, and IXL lists live in `content/*.js`. Edit there, then rebuild:

```
pip install matplotlib
npm install docx
python3 tools/figures.py
node tools/build.js
```

## Sources and conventions

- Standards: California Department of Education, [NGSS for California Public Schools, K–12](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp).
- IXL skill lists: [Physics](https://www.ixl.com/science/physics), [Precalculus](https://www.ixl.com/math/precalculus), [Grade 8 science](https://www.ixl.com/science/grade-8).
- All problems use g = 9.8 m/s² and ignore air resistance unless stated.
- Force labels follow The Physics Classroom convention: F<sub>grav</sub>, F<sub>norm</sub>, F<sub>frict</sub>, F<sub>app</sub>, F<sub>tens</sub>, F<sub>air</sub>.
