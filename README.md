# Physics: Semester 1 Learning Project

An 11th grade physics course project covering kinematics, projectile motion, Newton's laws, momentum, and work and energy. It follows the California NGSS high school **Physics in the Universe** course model (physics integrated with Earth and space science), and the standards are the learning goals.

Each unit has the same parts: key concepts, Cornell notes, an interactive quiz on the most often missed questions, practice problems, real-world applications, learning resources, and objectives with assessment criteria.

## Course outline

| # | Unit | Pacing | CA NGSS | Unit page | Cornell notes | Quiz |
|---|---|---|---|---|---|---|
| 1 | Kinematics | Weeks 1–4 | Supports HS-PS2-1 | [Open](units/01-kinematics/README.md) | [Word](units/01-kinematics/Cornell-Notes-Kinematics.docx) | [Take it](quizzes/index.html#kinematics) |
| 2 | Projectile Motion | Weeks 5–7 | Supports HS-PS2-1 | [Open](units/02-projectile-motion/README.md) | [Word](units/02-projectile-motion/Cornell-Notes-Projectile-Motion.docx) | [Take it](quizzes/index.html#projectile-motion) |
| 3 | Newton's Laws | Weeks 8–11 | HS-PS2-1 | [Open](units/03-newtons-laws/README.md) | [Word](units/03-newtons-laws/Cornell-Notes-Newtons-Laws.docx) | [Take it](quizzes/index.html#newtons-laws) |
| 4 | Momentum | Weeks 12–14 | HS-PS2-2, HS-PS2-3 | [Open](units/04-momentum/README.md) | [Word](units/04-momentum/Cornell-Notes-Momentum.docx) | [Take it](quizzes/index.html#momentum) |
| 5 | Work & Energy | Weeks 15–18 | HS-PS3-1, HS-PS3-2, HS-PS3-3 | [Open](units/05-work-energy/README.md) | [Word](units/05-work-energy/Cornell-Notes-Work-and-Energy.docx) | [Take it](quizzes/index.html#work-energy) |

The pacing is a suggested 18-week semester. Adjust it to the school calendar.

**Semester 2 (not built yet):** electricity, magnetism, waves, light, plate tectonics, earthquakes and nuclear physics.

## What each unit covers

### 1. Kinematics
- Scalars and vectors; distance vs displacement; speed vs velocity
- Acceleration; position-time and velocity-time graphs (slope and area)
- The four kinematic equations for constant acceleration
- Free fall with g = 9.8 m/s²

### 2. Projectile Motion
- Vector components and resultants
- Independence of horizontal and vertical motion
- Horizontally launched and angle-launched projectiles
- Time of flight, maximum height and range

### 3. Newton's Laws
- Force types, free-body diagrams and net force; mass vs weight
- First law (inertia), second law (F = ma), third law (action-reaction)
- Friction and terminal velocity

### 4. Momentum
- Momentum and impulse; force-time graphs
- Conservation of momentum in collisions and recoil
- Elastic and inelastic collisions; designing for safer collisions

### 5. Work & Energy
- Work, kinetic energy and the work-energy theorem
- Gravitational and elastic potential energy
- Conservation of energy, including energy lost to friction; power

## Checklist for students

For every unit, in this order:

- [ ] Read the unit page and the learning targets
- [ ] Fill in and study the Cornell notes (Word file in the unit folder)
- [ ] Self-test: cover the Notes column and answer each cue question aloud, on two different days
- [ ] Redraw each Visual Memory Aid from memory
- [ ] Take the quiz until you score 8/10 or better, and read the explanation for every miss
- [ ] Do the five practice problems with work shown
- [ ] Reach IXL SmartScore 80+ on each skill in the unit's practice plan
- [ ] Complete the lab and hand in the report
- [ ] Score yourself on the [progress tracker](docs/progress-tracker.md) before the unit test

Unit progress:

- [ ] Unit 1: Kinematics
- [ ] Unit 2: Projectile Motion
- [ ] Unit 3: Newton's Laws
- [ ] Unit 4: Momentum
- [ ] Unit 5: Work & Energy

## Checklist for instructors

- [ ] Check the learning targets and essential questions against what you post in class; they were written from the standards and the unit content
- [ ] Check the pacing against the school calendar
- [ ] Confirm the labs match the equipment you have (each unit page lists the variables and the formula the lab uses)
- [ ] Assign the IXL skills in each unit's practice plan
- [ ] Use the [4-point scale and rubrics](docs/standards-and-assessment.md) to score each objective
- [ ] Record scores on the [progress tracker](docs/progress-tracker.md)

## How progress is tracked

Every unit lists numbered objectives (K1–K5, P1–P5, N1–N6, M1–M5, E1–E6), each with the evidence that shows mastery. Objectives are scored on a 4-point scale, with 3 (Proficient) as the goal. Six checkpoints per unit feed that score: the notes self-test, the misconception quiz (8/10), the IXL plan (SmartScore 80+), practice problems (4 of 5), the lab or design report (rubric score 3+), and the unit test (80%+). Details are in [Standards and assessment](docs/standards-and-assessment.md).

## About the quizzes

[quizzes/index.html](quizzes/index.html) is a single page that works offline. Download it or open it from a local copy of this repository in any browser. Each unit has ten questions. They target the misconceptions that physics teachers and physics-education research report most often, such as "acceleration is zero at the top of a toss" or "the heavier vehicle exerts the larger force". Every answer shows an explanation and names the common mistake. The best score per unit is saved in the browser.

The same questions are printed, with answers, on each unit page.

## Repository layout

```
README.md                      this outline
docs/
  standards-and-assessment.md  NGSS alignment, scoring scale, rubrics
  progress-tracker.md          objective-by-objective tracking sheet
units/<unit>/
  README.md                    concepts, objectives, notes, quiz, problems, resources
  Cornell-Notes-<Unit>.docx    printable Cornell notes with diagrams and IXL plan
quizzes/index.html             interactive quizzes for all five units
generator/                         source content and the scripts that generate everything above
```

To change any content, edit the unit's file in `generator/units/` and rebuild:

```
python3 generator/figures.py      # diagrams (needs matplotlib)
node generator/build_notes.js     # Word notes (needs the docx npm package)
node generator/build_site.js      # unit pages, tracker and quiz
```

## Sources

- California NGSS standards: [CDE NGSS for California Public Schools](https://www.cde.ca.gov/pd/ca/sc/ngssstandards.asp) and the [high school physical science standards (PDF)](https://www.cde.ca.gov/pd/ca/sc/documents/ngsshsphyicalscidci.pdf)
- IXL skill codes, checked against the live pages in December 2026: [Physics](https://www.ixl.com/science/physics), [Precalculus](https://www.ixl.com/math/precalculus), [Grade 8 science](https://www.ixl.com/science/grade-8). IXL renumbers skills from time to time, so recheck the codes each semester.
- Tutorials and simulations: [The Physics Classroom](https://www.physicsclassroom.com/class), [PhET](https://phet.colorado.edu/), [OpenStax Physics](https://openstax.org/details/books/physics), [Khan Academy](https://www.khanacademy.org/science/physics)
