module.exports = {
  num: 4, slug: '04-momentum', title: 'Momentum', pacing: 'Weeks 12–14',
  subtitle: '11th Grade Physics | Semester 1, Unit 4 | Momentum, impulse, conservation of momentum, collisions',
  eq: 'What stays the same in every collision, and how do engineers use that to protect people?',
  ngss: [
    ['HS-PS2-2', 'Use mathematical representations to support the claim that the total momentum of a system of objects is conserved when there is no net force on the system.'],
    ['HS-PS2-3', 'Apply scientific and engineering ideas to design, evaluate, and refine a device that minimizes the force on a macroscopic object during a collision.'],
    ['HS-ETS1 (Engineering Design)', 'Define criteria and constraints, test, and refine the collision-safety device.'],
  ],
  objectives: [
    ['M1', 'Calculate momentum (p = m·v) and treat it as a vector with direction.'],
    ['M2', 'Relate impulse to change in momentum (F·t = m·Δv) and explain how increasing collision time reduces force.'],
    ['M3', 'State the law of conservation of momentum and the condition for it to apply.'],
    ['M4', 'Solve one-dimensional collision and recoil problems for two objects.'],
    ['M5', 'Classify collisions as elastic or inelastic by comparing kinetic energy before and after.'],
    ['M6', 'Design, test, and refine a device that reduces the force in a collision, and evaluate it against criteria.'],
  ],
  concepts: [
    ['Momentum', 'Mass in motion: p = m·v, in kg·m/s. A vector in the direction of the velocity.'],
    ['Impulse', 'Force multiplied by the time it acts: F·t, in N·s. It equals the change in momentum.'],
    ['Impulse-momentum theorem', 'F·t = m·Δv. For a given change in momentum, a longer time means a smaller force.'],
    ['System', 'The set of objects chosen for analysis. An isolated system has no net external force.'],
    ['Conservation of momentum', 'In an isolated system, total momentum before an interaction equals total momentum after.'],
    ['Elastic / inelastic collision', 'Momentum is conserved in both. Kinetic energy is conserved only in elastic collisions. In a perfectly inelastic collision the objects stick together.'],
  ],
  sections: [
    { title: 'Momentum', group: 'core', rows: [
      ['What is momentum, and what are its units?', [
        '**Momentum** is mass in motion: **p = m·v**. Units: **kg·m/s**.',
        'It is a vector that points in the direction of the velocity. In one dimension, give it a + or − sign.',
        '**Worked example:** A 1000 kg car moving at 20 m/s has p = 1000 × 20 = **20,000 kg·m/s**.']],
      ['Can a light object have more momentum than a heavy one?', [
        'Yes, if it is moving fast enough, because momentum depends on both mass and velocity.',
        '**Worked example:** A 0.050 kg bullet at 400 m/s has p = **20 kg·m/s**. An 80 kg person walking at 0.20 m/s has p = **16 kg·m/s**.',
        'An object at rest has zero momentum, whatever its mass.']],
    ], ixl: [['Physics G (new)', 'Calculate linear momentum and impulse']] },
    { title: 'Impulse and Change in Momentum', group: 'core', rows: [
      ['What is impulse, and how is it related to momentum?', [
        '**Impulse** is force multiplied by the time the force acts: **Impulse = F·t**. Units: N·s (the same as kg·m/s).',
        '**Impulse-momentum theorem:** impulse equals the change in momentum, **F·t = m·Δv**.',
        'On a force-time graph, the **area under the curve** is the impulse.']],
      ['Why do airbags, helmets, and bending your knees reduce injury?', [
        'In a crash the change in momentum is fixed: the person goes from moving to stopped either way.',
        'These devices **increase the time** of the collision. Since F·t is fixed, a longer time means a **smaller force**.',
        'They do not reduce the impulse or the change in momentum.']],
      ['A 0.15 kg baseball arrives at 40 m/s and leaves the bat at 50 m/s in the opposite direction. Contact lasts 0.0050 s. What average force does the bat exert?', [
        'Take the outgoing direction as positive: vi = −40 m/s, vf = +50 m/s.',
        'Δv = 50 − (−40) = 90 m/s. Change in momentum = 0.15 × 90 = **13.5 kg·m/s**.',
        'F = Δp ÷ t = 13.5 ÷ 0.0050 = **2700 N**.',
        'Common error: subtracting the speeds (50 − 40) and ignoring the change of direction.']],
      ['Which has the greater change in momentum: a ball that bounces off a wall or one that sticks to it?', [
        'The **bouncing** ball. Sticking changes velocity from v to 0 (Δv = v). Bouncing changes it from v to nearly −v (Δv up to 2v).',
        'A greater change in momentum means a greater impulse and a greater force on the wall.']],
    ], ixl: [['Physics G (new)', 'Calculate linear momentum and impulse'], ['Grade 8 I.7', 'Collisions and car safety features']] },
    { title: 'Conservation of Momentum', group: 'core', rows: [
      ['What does the law of conservation of momentum say, and when does it apply?', [
        'In an **isolated system** (no net external force), the **total momentum before an interaction equals the total momentum after**.',
        '**m1·v1 + m2·v2 (before) = m1·v1 + m2·v2 (after)**.',
        'Momentum is transferred between the objects, but the total does not change.']],
      ['Why is momentum conserved?', [
        'By Newton\'s third law, the two objects push on each other with equal and opposite forces for the same amount of time.',
        'So they receive equal and opposite impulses, and equal and opposite changes in momentum. The changes add to zero.']],
      ['A 60 kg skater at rest on ice throws a 2.0 kg ball forward at 15 m/s. What is the skater\'s velocity afterward?', [
        'System: skater + ball. Total momentum before = 0.',
        'After: (2.0 × 15) + (60 × v) = 0, so v = −30 ÷ 60 = **−0.50 m/s** (0.50 m/s backward).',
        'Sense check: the heavier object recoils more slowly.']],
    ], ixl: [['Physics G.1', 'Conservation of momentum']] },
    { title: 'Collisions', group: 'core', rows: [
      ['How are elastic and inelastic collisions different?', [
        '**Momentum is conserved in every collision** (in an isolated system).',
        '**Elastic:** objects bounce apart and total kinetic energy is also conserved.',
        '**Inelastic:** some kinetic energy becomes thermal energy, sound, and deformation. **Perfectly inelastic:** the objects stick together and move as one.']],
      ['A 1000 kg car moving at 20 m/s hits a parked 1500 kg car and they lock together. What is their velocity after the collision?', [
        'Before: (1000 × 20) + (1500 × 0) = 20,000 kg·m/s.',
        'After: (1000 + 1500) × v = 20,000, so v = 20,000 ÷ 2500 = **8.0 m/s** in the original direction.',
        'Kinetic energy check: before = ½ × 1000 × 20² = 200,000 J; after = ½ × 2500 × 8.0² = 80,000 J. Momentum was conserved, but 120,000 J of kinetic energy was transformed, so the collision is inelastic.']],
      ['A 2.0 kg cart moving right at 3.0 m/s collides head-on with a 1.0 kg cart moving left at 4.0 m/s, and they stick. What is the final velocity?', [
        'Right is positive. Before: (2.0 × 3.0) + (1.0 × −4.0) = 6.0 − 4.0 = 2.0 kg·m/s.',
        'After: (3.0) × v = 2.0, so v = **+0.67 m/s** (to the right).',
        'The direction signs are essential: adding 6.0 + 4.0 would be wrong.']],
    ], ixl: [['Physics G.1', 'Conservation of momentum']] },
    { title: 'Labs, Measurement, and Engineering Design', group: 'lab', rows: [
      ['In a collision-cart lab, how do you test conservation of momentum?', [
        'Measure each cart\'s mass and its velocity before and after the collision (motion sensors, photogates, or video analysis).',
        'Calculate total momentum before and after, keeping track of direction signs.',
        'Percent difference = |before − after| ÷ before × 100. A small difference supports conservation; friction is the main source of error.']],
      ['In the egg-drop (or crash-cushion) design challenge, what are the variables and criteria?', [
        '**Independent variable:** the design feature you change (cushion material, crumple-zone length). **Dependent variable:** peak force on the egg, or whether it survives. **Controlled:** drop height and egg mass.',
        'The physics: every design has the same change in momentum. A successful design **increases the stopping time**, which lowers the force (F = m·Δv ÷ t).',
        'Engineering cycle: define criteria and constraints, build, test, evaluate, refine. This is standard HS-PS2-3.']],
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Grade 8 C.1', 'Identify parts of the engineering-design process'], ['Grade 8 C.2', 'Evaluate tests of engineering-design solutions'], ['Grade 8 C.3', 'Use data from tests to compare engineering-design solutions']] },
  ],
  tricks: [
    ['p = m·v ("p" is the symbol for momentum).', 'Any momentum calculation.'],
    ['Impulse = change in momentum: F·t = m·Δv.', 'Problems that mention a force and a contact time.'],
    ['More time, less force (same change in momentum).', 'Explaining airbags, crumple zones, padding, and catching with "soft hands".'],
    ['Total momentum before = total momentum after.', 'Every collision or recoil problem with no net external force.'],
    ['Momentum is conserved in all collisions; kinetic energy only in elastic ones.', 'Classifying a collision.'],
  ],
  summary: 'Momentum (p = m·v) measures how hard it is to stop a moving object. A force acting over time delivers an impulse that changes momentum, and stretching out the time of a collision reduces the force, which is the principle behind every piece of safety equipment. When two objects interact with no net external force, the momentum one loses the other gains, so the total is conserved. That single rule predicts the outcome of collisions and recoil, whether or not kinetic energy is conserved.',
  visuals: [
    ['m-inel.png', 'Perfectly inelastic collision: the cars lock together and share the original momentum.', 'm1·v1 + m2·v2 = (m1 + m2)·v'],
    ['m-recoil.png', 'Recoil: total momentum is zero before, so the two momenta after are equal and opposite.', '0 = m1·v1 + m2·v2'],
    ['m-ft.png', 'Force-time graphs for a hard stop and a cushioned stop with the same change in momentum.', 'Area = impulse = F·t; more time, less force'],
    ['m-bounce.png', 'A ball that sticks versus a ball that bounces: bouncing reverses the velocity.', 'Bounce: Δp up to 2·m·v; stick: Δp = m·v'],
  ],
  noIxl: 'Elastic versus inelastic classification and force-time graphs.',
  resources: [
    ['The Physics Classroom: Momentum and Its Conservation tutorial', 'https://www.physicsclassroom.com/class/momentum', 'Lessons on impulse, real-world collisions, and conservation with worked examples.'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Concept checks on impulse, momentum change, and collisions.'],
    ['PhET: Collision Lab', 'https://phet.colorado.edu/en/simulations/collision-lab', 'Set masses, velocities, and elasticity; momentum and kinetic energy values update live.'],
    ['Khan Academy: High school physics', 'https://www.khanacademy.org/science/highschool-physics', 'Video lessons and practice on momentum and impulse.'],
    ['OpenStax Physics (free textbook)', 'https://openstax.org/details/books/physics', 'Chapter 8 covers momentum, impulse, and collisions.'],
    ['IXL Physics', 'https://www.ixl.com/science/physics', 'Section G (momentum and impulse); aim for SmartScore 80+.'],
  ],
  practice: [
    ['Find the momentum of a 0.145 kg baseball thrown at 40 m/s.', 'p = 0.145 × 40 = 5.8 kg·m/s.'],
    ['A 1200 kg car moving at 25 m/s is brought to rest. Find the change in momentum, and the average force if it stops in (a) 0.10 s against a wall and (b) 1.5 s with the brakes.', 'Δp = 1200 × (0 − 25) = −30,000 kg·m/s. (a) 30,000 ÷ 0.10 = 300,000 N. (b) 30,000 ÷ 1.5 = 20,000 N.'],
    ['A 3.0 kg cart moving at 4.0 m/s hits a 1.0 kg cart at rest and they stick together. Find the final velocity.', '(3.0 × 4.0) = (4.0) × v, so v = 3.0 m/s.'],
    ['An 80 kg astronaut at rest in space throws a 4.0 kg tool at 6.0 m/s. Find the astronaut\'s recoil velocity.', '0 = (4.0 × 6.0) + (80 × v), so v = −0.30 m/s (opposite to the tool).'],
    ['A 0.50 kg ball hits the floor moving down at 6.0 m/s and rebounds upward at 4.0 m/s. Find the change in momentum and the impulse from the floor.', 'Up positive: Δp = 0.50 × (4.0 − (−6.0)) = 5.0 kg·m/s upward. Impulse = 5.0 N·s upward.'],
    ['A 2000 kg truck moving east at 10 m/s collides head-on with a 1000 kg car moving west at 20 m/s, and they stick together. Find the final velocity and the kinetic energy transformed.', 'p = (2000 × 10) − (1000 × 20) = 0, so v = 0. Kinetic energy before = 100,000 J + 200,000 J = 300,000 J; after = 0. All 300,000 J became thermal energy, sound, and deformation.'],
  ],
  realWorld: [
    'Car safety: airbags, crumple zones, and seat belts all lengthen the stopping time to cut the force.',
    'Sports: following through on a swing increases contact time and impulse; catching with "soft hands" reduces force.',
    'Helmet and packaging design: foam that crushes slowly spreads the impulse over more time.',
    'Rockets and jet engines: gas is pushed backward and the vehicle gains equal forward momentum.',
    'Crash reconstruction: investigators use conservation of momentum to work out speeds before a collision.',
  ],
  quiz: [
    { q: 'A heavy truck and a small car collide head-on. Compared with the truck, the size of the car\'s change in momentum is:', c: ['The same', 'Greater', 'Smaller', 'Zero'], trap: 'The car\'s velocity changes much more, so students assume its momentum changes more too.', why: 'Each exerts an equal and opposite force on the other for the same time, so the impulses, and the changes in momentum, are equal in size. The car\'s velocity changes more because its mass is smaller.' },
    { q: 'A rubber ball and a clay ball of equal mass hit a wall at the same speed. The rubber ball bounces back; the clay ball sticks. Which delivers the greater impulse to the wall?', c: ['The rubber ball', 'The clay ball', 'They deliver the same impulse', 'Neither delivers any impulse'], trap: 'Sticking seems like a "harder" hit.', why: 'The clay ball\'s velocity changes from v to 0. The rubber ball\'s changes from v to nearly −v, almost twice the change in momentum, so the impulse is greater.' },
    { q: 'An airbag protects a passenger in a crash mainly by:', c: ['Increasing the time over which the passenger stops, which reduces the force', 'Reducing the passenger\'s change in momentum', 'Reducing the impulse on the passenger', 'Increasing the force so the passenger stops faster'], trap: 'Students think safety devices reduce the momentum change or the impulse.', why: 'The passenger goes from moving to stopped either way, so Δp and impulse are fixed. Since F·t = Δp, a longer stopping time means a smaller force.' },
    { q: 'Two cars collide and stick together (an inelastic collision). With no net external force, which statement is true?', c: ['Momentum is conserved, but kinetic energy is not', 'Neither momentum nor kinetic energy is conserved', 'Both momentum and kinetic energy are conserved', 'Kinetic energy is conserved, but momentum is not'], trap: 'Students believe momentum is "lost" in inelastic collisions.', why: 'Momentum is conserved in every collision in an isolated system. In inelastic collisions some kinetic energy becomes thermal energy, sound, and deformation.' },
    { q: 'A 1000 kg car moving at 20 m/s hits a parked 1500 kg car. They lock together. What is their speed just after the collision?', c: ['8.0 m/s', '10 m/s', '13.3 m/s', '20 m/s'], trap: 'Students average the speeds or divide by the wrong mass.', why: 'Momentum before = 1000 × 20 = 20,000 kg·m/s. After, the total mass is 2500 kg: v = 20,000 ÷ 2500 = 8.0 m/s.' },
    { q: 'A 60 kg skater at rest on frictionless ice throws a 2.0 kg ball forward at 15 m/s. The skater:', c: ['Moves backward at 0.50 m/s', 'Stays at rest', 'Moves backward at 15 m/s', 'Moves forward at 0.50 m/s'], trap: 'Students forget that the total momentum must stay zero, or give the skater the ball\'s speed.', why: 'Total momentum starts at zero. The ball gains 2.0 × 15 = 30 kg·m/s forward, so the skater gains 30 kg·m/s backward: 30 ÷ 60 = 0.50 m/s.' },
    { q: 'Two identical carts move toward each other at the same speed, collide, and stick together at rest. Was momentum conserved?', c: ['Yes: total momentum was zero before and zero after', 'No: momentum was destroyed in the collision', 'No: it was converted into heat', 'Only kinetic energy was conserved'], trap: 'Both carts were moving and then stopped, so it looks like momentum vanished.', why: 'Momentum is a vector. Equal and opposite momenta add to zero before the collision, and the total is zero after. Kinetic energy, not momentum, was transformed into thermal energy.' },
    { q: 'If the speed of an object doubles, its momentum:', c: ['Doubles', 'Quadruples', 'Stays the same', 'Is cut in half'], trap: 'Students confuse momentum (m·v) with kinetic energy (½·m·v²).', why: 'Momentum is directly proportional to velocity, so it doubles. Kinetic energy depends on v², so it would be four times as large.' },
    { q: 'A ball of mass m hits a wall at speed v and bounces straight back at the same speed v. The size of its change in momentum is:', c: ['2·m·v', 'Zero', 'm·v', '½·m·v'], trap: 'The speed did not change, so students answer zero.', why: 'Momentum is a vector. It changes from +m·v to −m·v, a change of 2·m·v. Speed is the same but direction reversed.' },
    { q: 'A dropped ball speeds up as it falls, so its momentum increases. Does this violate conservation of momentum?', c: ['No: gravity is an external force on the ball, so the ball alone is not an isolated system', 'Yes: momentum is not conserved for falling objects', 'No: the ball\'s momentum does not actually change', 'Yes: conservation applies only to collisions'], trap: 'Students apply conservation without checking for external forces.', why: 'Conservation holds only when there is no net external force on the system. For the ball-plus-Earth system, Earth gains equal upward momentum and the total is conserved.' },
  ],
};
