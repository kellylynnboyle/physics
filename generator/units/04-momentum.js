// Unit 4: Momentum.
module.exports = {
  id: '04-momentum',
  n: 4,
  title: 'Momentum',
  short: 'Momentum',
  subtitle: 'Physics | Semester 1, Unit 4 | Momentum, impulse, conservation of momentum, collisions',
  weeks: 'Weeks 12–14',
  ngss: ['HS-PS2-2', 'HS-PS2-3', 'HS-ETS1-2', 'HS-ETS1-3'],
  ngssNote: 'HS-PS2-2: Use mathematical representations to support the claim that the total momentum of a system of objects is conserved when there is no net force on the system. HS-PS2-3: Apply scientific and engineering ideas to design, evaluate, and refine a device that minimizes the force on a macroscopic object during a collision.',
  essential: 'Why is the total momentum the same before and after a collision, and how can we use that to make collisions safer?',
  targets: [
    'I can calculate momentum and treat it as a vector.',
    'I can use impulse (F·Δt = Δp) to explain how collision time changes force.',
    'I can use conservation of momentum to solve collision and recoil problems.',
    'I can classify collisions as elastic or inelastic.',
    'I can design and test a device that reduces the force in a collision.',
  ],
  concepts: [
    'Momentum p = m·v (vector)',
    'Impulse J = F·Δt = Δp; force-time graphs',
    'Conservation of momentum in an isolated system',
    'Elastic, inelastic and perfectly inelastic collisions',
    'Engineering design: longer stopping time means smaller force',
  ],
  sections: [
    {
      title: 'Momentum',
      kind: 'core',
      cues: [
        { q: 'What is momentum and how do you calculate it?', n: [
          '**Momentum** = mass × velocity. **p = m·v**. Units: **kg·m/s**.',
          'It is a **vector** in the same direction as the velocity, so the sign matters.',
          'Worked example: a 1000 kg car moving at 20 m/s has p = 1000 × 20 = **20,000 kg·m/s**.',
        ]},
        { q: 'Can a small object have the same momentum as a large one?', n: [
          '**Yes**, if it moves fast enough. A 0.05 kg ball at 40 m/s has p = 2 kg·m/s, the same as a 2 kg cart at 1 m/s.',
          'An object at rest has zero momentum, whatever its mass.',
        ]},
      ],
      ixl: [['Physics G.New', 'Calculate linear momentum and impulse']],
    },
    {
      title: 'Impulse and Change in Momentum',
      kind: 'core',
      cues: [
        { q: 'What is impulse, and how is it related to momentum?', n: [
          '**Impulse** = force × time the force acts. **J = F·Δt**. Units: N·s (the same as kg·m/s).',
          '**Impulse-momentum theorem: F·Δt = Δp = m·v_f − m·v_i.**',
          'On a force-time graph, the **area under the line** is the impulse.',
        ]},
        { q: 'Why do airbags, crumple zones and bending your knees reduce injury?', n: [
          'The change in momentum is fixed (the person goes from moving to stopped).',
          'These increase the **time** of the stop. Since F = Δp ÷ Δt, a **longer time means a smaller force**.',
        ]},
        { q: 'A 0.15 kg baseball arrives at 40 m/s and leaves the bat at 50 m/s in the opposite direction. Contact lasts 0.003 s. What is the average force?', n: [
          'Choose the incoming direction as positive: v_i = +40 m/s, v_f = −50 m/s.',
          'Δp = m(v_f − v_i) = 0.15 × (−50 − 40) = **−13.5 kg·m/s**.',
          'F = Δp ÷ Δt = −13.5 ÷ 0.003 = **−4500 N** (4500 N in the outgoing direction).',
          'Sense check: reversing direction makes the change bigger than either speed alone (90 m/s, not 10 m/s).',
        ]},
        { q: 'Which gives the larger impulse: a ball that bounces back or one that stops?', n: [
          'The one that **bounces**. Its velocity changes from +v to −v, so Δp is up to twice as large as stopping.',
        ]},
      ],
      ixl: [
        ['Physics G.New', 'Calculate linear momentum and impulse'],
        ['Grade 8 I.7', 'Collisions and car safety features'],
      ],
    },
    {
      title: 'Conservation of Momentum',
      kind: 'core',
      cues: [
        { q: 'What does the law of conservation of momentum say, and when does it apply?', n: [
          'In an **isolated system** (no net outside force), the **total momentum before = total momentum after**.',
          '**m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′**',
          'It applies to all collisions and explosions, as long as outside forces such as friction are small during the event.',
        ]},
        { q: 'Why is momentum conserved in a collision?', n: [
          'By Newton\'s third law the two objects push on each other with equal and opposite forces for the same time.',
          'So their impulses are equal and opposite, and their momentum changes cancel: what one loses, the other gains.',
        ]},
        { q: 'A 60 kg skater at rest throws a 2 kg ball forward at 15 m/s. How fast does the skater move, and which way?', n: [
          'Total momentum before = 0 (everything at rest).',
          'After: 2 × 15 + 60 × v = 0 → v = −30 ÷ 60 = **−0.5 m/s**.',
          'The skater recoils **backward at 0.5 m/s**. Total momentum is still zero.',
        ]},
      ],
      ixl: [['Physics G.1', 'Conservation of momentum']],
    },
    {
      title: 'Types of Collisions',
      kind: 'core',
      cues: [
        { q: 'What is the difference between elastic and inelastic collisions?', n: [
          '**Elastic:** objects bounce apart; momentum **and** kinetic energy are both conserved.',
          '**Inelastic:** momentum is conserved, but some kinetic energy becomes heat, sound and deformation.',
          '**Perfectly inelastic:** the objects **stick together** and move with one final velocity: m₁v₁ + m₂v₂ = (m₁ + m₂)v_f.',
          'Momentum is conserved in **every** type.',
        ]},
        { q: 'A 2000 kg truck moving at 10 m/s hits a 1000 kg car at rest and they lock together. What is their speed afterward?', n: [
          'Before: 2000 × 10 + 1000 × 0 = 20,000 kg·m/s.',
          'After: (2000 + 1000) × v_f = 20,000 → v_f = **6.67 m/s** in the truck\'s original direction.',
          'Energy check: KE before = ½ × 2000 × 10² = 100,000 J. KE after = ½ × 3000 × 6.67² ≈ 66,700 J. About 33,300 J became heat, sound and bent metal, so the collision is inelastic.',
        ]},
        { q: 'A 3 kg cart moving right at 4 m/s hits a 1 kg cart moving left at 8 m/s and they stick. What is the final velocity?', n: [
          'Right is positive: p = 3 × 4 + 1 × (−8) = 12 − 8 = **+4 kg·m/s**.',
          'v_f = 4 ÷ (3 + 1) = **+1 m/s** (to the right).',
          'Sense check: forgetting the negative sign would give 5 m/s, which is too fast.',
        ]},
      ],
      ixl: [['Physics G.1', 'Conservation of momentum']],
      ixlNote: 'IXL has no skill for classifying elastic and inelastic collisions. Use the Physics Classroom Concept Builders in the Momentum and Collisions section.',
    },
    {
      title: 'Labs and Engineering Design',
      kind: 'lab',
      cues: [
        { q: 'In the cart-collision lab, what do you measure and what should you find?', n: [
          'Procedure: collide two carts on a track. Measure each cart\'s mass and its velocity before and after (photogates, motion sensors or video).',
          'Formula: p = m·v for each cart; add them with signs before and after.',
          '**Independent variable:** cart masses or starting velocities. **Dependent variable:** velocities after the collision.',
          'Expected result: total momentum before and after agree within a few percent. This is the evidence for HS-PS2-2.',
        ]},
        { q: 'In the egg-drop (collision safety) design challenge, what are you trying to reduce and how?', n: [
          'Goal: reduce the **force** on the egg when it lands (HS-PS2-3).',
          'Method: increase the stopping **time** with padding, crumple zones or a parachute, because F = Δp ÷ Δt.',
          'Test, record what failed, change **one** feature and test again. Stay within the limits on mass, size and materials.',
        ]},
      ],
      ixl: [
        ['Physics A.2', 'Identify independent and dependent variables'],
        ['Physics A.3', 'Identify the experimental question'],
        ['Physics B.4', 'Calculations with significant figures'],
      ],
    },
  ],
  tricks: [
    ['Momentum is "mass in motion": p = m·v', 'Use to recall the two things momentum depends on.'],
    ['Impulse changes momentum: F·Δt = m·Δv', 'Use for any question with a force and a contact time.'],
    ['More time, less force', 'Use to explain airbags, padding, catching with "soft hands" and crumple zones.'],
    ['Momentum before = momentum after', 'Use for every collision, explosion or recoil problem; write the before and after totals on two lines.'],
    ['Pick a positive direction and keep the signs', 'Use whenever objects move in opposite directions or bounce back.'],
  ],
  summary: 'Momentum, p = m·v, measures how hard a moving object is to stop. A force acting for a time delivers an impulse that changes momentum, so the same change can come from a large force for a short time or a small force for a long time; safety devices use the second option. When two objects interact, their forces on each other are equal and opposite, so the total momentum of the system stays the same. That one rule solves collisions, recoil and explosions. Kinetic energy is conserved only in elastic collisions.',
  visuals: [
    { img: 'mom-stick.png', says: 'Before-and-after diagram of a collision where two carts stick together: the total momentum is the same in both pictures.', rule: 'm₁v₁ + m₂v₂ = (m₁ + m₂)v_f' },
    { img: 'mom-ft.png', says: 'Force-time graphs for the same stop: a short hard hit and a long gentle one have the same area.', rule: 'area = impulse = F·Δt = Δp' },
    { img: 'mom-recoil.png', says: 'Recoil: starting from rest, the two objects move apart with equal and opposite momentum.', rule: '0 = m₁v₁′ + m₂v₂′' },
    { img: 'mom-bounce.png', says: 'A ball that bounces off a wall changes momentum more than one that stops, because its direction reverses.', rule: 'Δp = m(v_f − v_i)' },
  ],
  noIxl: 'Classifying elastic and inelastic collisions, force-time graphs and collision-safety design are covered only by physicsclassroom.com Concept Builders (Momentum and Collisions section).',
  objectives: [
    ['M1', 'Calculate momentum and combine momenta with correct signs.', 'Quiz Q1, Q10; practice problem 1'],
    ['M2', 'Apply the impulse-momentum theorem, including force-time graphs.', 'Quiz Q2, Q3, Q9; practice problem 2'],
    ['M3', 'Use conservation of momentum to solve collision and recoil problems (HS-PS2-2).', 'Quiz Q4, Q6, Q7, Q8; cart-collision lab within 10%'],
    ['M4', 'Classify collisions and account for kinetic energy.', 'Quiz Q5; practice problem 4'],
    ['M5', 'Design, test and refine a device that reduces collision force (HS-PS2-3).', 'Egg-drop design report scored with the engineering rubric'],
  ],
  resources: [
    ['The Physics Classroom: Momentum and Its Conservation tutorial', 'https://www.physicsclassroom.com/class/momentum', 'Readings on impulse, conservation and collision types.'],
    ['PhET: Collision Lab', 'https://phet.colorado.edu/en/simulations/collision-lab', 'Set masses, velocities and elasticity and compare momentum before and after.'],
    ['OpenStax Physics (high school), Ch. 8', 'https://openstax.org/details/books/physics', 'Free textbook: Momentum.'],
    ['Khan Academy: Physics library', 'https://www.khanacademy.org/science/physics', 'Videos and exercises on impacts and linear momentum.'],
    ['IXL Physics, section G', 'https://www.ixl.com/science/physics', 'Skill practice; goal is SmartScore 80+.'],
  ],
  practice: [
    ['Find the momentum of a 0.42 kg soccer ball moving at 25 m/s.', 'p = 0.42 × 25 = 10.5 kg·m/s.'],
    ['A 1200 kg car moving at 15 m/s is brought to rest in 0.60 s by a barrier. Find the average force.', 'Δp = −18,000 kg·m/s; F = −18,000 ÷ 0.60 = −30,000 N (30,000 N opposite the motion).'],
    ['A 4 kg cart moving at 3 m/s hits and sticks to a 2 kg cart at rest. Find the final velocity.', '12 = 6·v_f → v_f = 2 m/s.'],
    ['For problem 3, how much kinetic energy was lost?', 'Before: ½ × 4 × 3² = 18 J. After: ½ × 6 × 2² = 12 J. Lost: 6 J.'],
    ['A 0.010 kg bullet leaves a 4.0 kg rifle at 400 m/s. Find the recoil velocity of the rifle.', '0 = 0.010 × 400 + 4.0 × v → v = −1.0 m/s (backward).'],
  ],
  applications: [
    'Car safety: airbags, crumple zones and seat belts lengthen the stopping time.',
    'Helmets and gym mats, which spread a stop over more time and area.',
    'Catching a baseball or egg by moving your hands back with it.',
    'Rocket propulsion and recoil: gas goes one way, the rocket goes the other.',
    'Crash reconstruction: investigators use conservation of momentum to find speeds before a collision.',
  ],
  quiz: [
    { q: 'Two identical carts move toward each other at the same speed. What is the total momentum of the two-cart system?', c: ['Twice the momentum of one cart', 'Zero', 'Equal to the momentum of one cart', 'It cannot be found'], a: 1, why: 'Momentum is a vector. The two momenta are equal in size and opposite in direction, so they add to zero.', miss: 'Adding momenta without signs.' },
    { q: 'A rubber ball and a lump of clay with the same mass hit a wall at the same speed. The ball bounces back; the clay sticks. Which receives the larger impulse from the wall?', c: ['The clay', 'The ball', 'Both the same', 'Neither receives an impulse'], a: 1, why: 'The ball\'s velocity reverses, so its change in momentum is nearly twice that of the clay, which only stops.', miss: 'Thinking that stopping is the largest possible change.' },
    { q: 'An airbag protects a passenger in a crash mainly by', c: ['reducing the passenger\'s change in momentum', 'increasing the time of the stop, which reduces the force', 'reducing the passenger\'s mass', 'increasing the impulse'], a: 1, why: 'The change in momentum is the same with or without the airbag. Spreading it over a longer time lowers the force (F = Δp ÷ Δt).', miss: 'Thinking the airbag reduces the impulse or momentum change.' },
    { q: 'A heavy truck and a small car collide head-on. Which has the larger change in momentum (in size)?', c: ['The truck', 'The car', 'They are equal', 'It depends on which was faster'], a: 2, why: 'The forces on each are equal and opposite and act for the same time, so the impulses, and the momentum changes, are equal in size. The car has the larger change in velocity.', miss: 'Confusing change in momentum with change in velocity.' },
    { q: 'In an inelastic collision between two carts on a low-friction track,', c: ['neither momentum nor kinetic energy is conserved', 'momentum is conserved but kinetic energy is not', 'kinetic energy is conserved but momentum is not', 'both are conserved'], a: 1, why: 'Momentum is conserved in all collisions in an isolated system. In an inelastic collision some kinetic energy becomes heat, sound and deformation.', miss: 'Thinking momentum is "lost" when energy is.' },
    { q: 'A firecracker at rest explodes into several pieces. What is the total momentum of all the pieces just after the explosion?', c: ['Zero', 'Large, because the pieces move fast', 'It depends on the number of pieces', 'Equal to the momentum of the largest piece'], a: 0, why: 'The total was zero before, and the explosion forces are internal, so the vector sum is still zero.', miss: 'Adding speeds instead of momentum vectors.' },
    { q: 'A 2 kg cart moving at 3 m/s hits and sticks to a 1 kg cart at rest. What is their speed afterward?', c: ['3 m/s', '2 m/s', '1.5 m/s', '1 m/s'], a: 1, why: 'Before: 2 × 3 = 6 kg·m/s. After: (2 + 1) × v = 6, so v = 2 m/s.', miss: 'Averaging the speeds or forgetting to add the masses.' },
    { q: 'A rifle fires a bullet. Compared with the bullet\'s momentum, the rifle\'s recoil momentum is', c: ['much smaller, because the rifle moves slowly', 'equal in size and opposite in direction', 'much larger, because the rifle is heavier', 'zero'], a: 1, why: 'The system started at rest, so the two momenta must add to zero. The rifle\'s large mass gives it a small velocity.', miss: 'Judging momentum by speed alone.' },
    { q: 'A 0.5 kg ball hits a wall at 4 m/s and rebounds at 4 m/s. What is the size of its change in momentum?', c: ['0 kg·m/s', '2 kg·m/s', '4 kg·m/s', '8 kg·m/s'], a: 2, why: 'Δp = m(v_f − v_i) = 0.5 × (−4 − 4) = −4 kg·m/s. The speed is unchanged, but the direction reversed.', miss: 'Saying no change because the speed is the same.' },
    { q: 'A car doubles its speed. What happens to its momentum and its kinetic energy?', c: ['Both double', 'Momentum doubles; kinetic energy is four times larger', 'Momentum is four times larger; kinetic energy doubles', 'Both are four times larger'], a: 1, why: 'p = m·v depends on v, so it doubles. KE = ½·m·v² depends on v², so it is multiplied by four.', miss: 'Treating momentum and kinetic energy as the same quantity.' },
  ],
};
