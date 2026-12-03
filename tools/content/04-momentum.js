module.exports = {
  id: '04-momentum', num: 4, title: 'Momentum', short: 'Momentum',
  subtitle: 'Physics | Semester 1, Unit 4 | Momentum, impulse, conservation, collisions, safety design',
  weeks: 'Weeks 12–14',
  ngss: [
    ['HS-PS2-2', 'Use mathematical representations to support the claim that the total momentum of a system of objects is conserved when there is no net force on the system.'],
    ['HS-PS2-3', 'Apply scientific and engineering ideas to design, evaluate, and refine a device that minimizes the force on a macroscopic object during a collision.'],
    ['HS-ETS1-2 and HS-ETS1-3', 'Break a design problem into smaller parts and evaluate solutions against criteria and constraints.'],
  ],
  targets: [
    'I can calculate momentum and say which way it points.',
    'I can use impulse (FΔt = Δp) to explain how more time means less force.',
    'I can state when momentum is conserved and use it to solve collision problems.',
    'I can tell elastic, inelastic, and perfectly inelastic collisions apart.',
    'I can design and test a device that reduces the force in a collision.',
  ],
  eq: 'Why does how long a collision lasts matter as much as how hard it is?',
  concepts: [
    'Momentum p = mv (a vector, in kg·m/s)',
    'Impulse J = F Δt = Δp; force-time graphs',
    'Systems, internal and external forces',
    'Law of conservation of momentum',
    'Elastic, inelastic, and perfectly inelastic collisions; explosions and recoil',
    'Engineering design to minimize collision force (crumple zones, airbags, padding)',
  ],
  sections: [
    { h: '1. Momentum', cues: [
      { q: 'What is momentum and what are its units?', n: [
        '**Momentum** = mass × velocity: **p = mv**.',
        'Units: **kg·m/s**. It is a **vector** that points the same way as the velocity.',
        '"Mass in motion": more mass or more speed means more momentum.'] },
      { q: 'What is the momentum of a 1,200 kg car moving east at 20 m/s?', n: [
        'p = mv = 1,200 × 20 = **24,000 kg·m/s east**.'] },
      { q: 'Why do signs matter for momentum?', n: [
        'Momentum has direction. Choose a positive direction and give opposite motion a negative sign.',
        'Two equal carts moving toward each other at equal speeds have a **total momentum of zero**.'] },
    ], ixl: [['Physics G (New!)', 'Calculate linear momentum and impulse']] },

    { h: '2. Impulse and Momentum Change', cues: [
      { q: 'What is impulse, and how is it related to momentum?', n: [
        '**Impulse** = force × time the force acts: **J = F Δt**. Units: N·s (same as kg·m/s).',
        '**Impulse-momentum theorem**: **F Δt = Δp = m(v − v₀)**.',
        'On a force-time graph, impulse is the **area** under the curve.'] },
      { q: 'A 0.15 kg ball moving at 40 m/s is caught and stopped in 0.020 s. What average force stops it?', n: [
        'Take the ball\'s direction as positive. Δp = m(v − v₀) = 0.15 × (0 − 40) = **−6.0 kg·m/s**.',
        'F = Δp ÷ Δt = −6.0 ÷ 0.020 = **−300 N** (300 N opposite the ball\'s motion).',
        'If the catcher pulls the glove back so the stop takes 0.060 s, the force drops to 100 N.'] },
      { q: 'How do airbags and padding protect you?', n: [
        'Your momentum change is the same either way (you still go from moving to stopped).',
        'They **increase the time** of the stop, and for the same Δp a longer time means a **smaller force**.'] },
      { q: 'Which gives a bigger impulse: a ball that bounces back or one that sticks?', n: [
        'The one that **bounces**. Its velocity changes from +v to −v, so Δp is nearly 2mv.',
        'The one that sticks only changes from +v to 0, so Δp = mv.'] },
    ], ixl: [['Physics G (New!)', 'Calculate linear momentum and impulse'], ['Grade 8 I.7', 'Collisions and car safety features']] },

    { h: '3. Conservation of Momentum', cues: [
      { q: 'What does the law of conservation of momentum say?', n: [
        'If **no net external force** acts on a system, the **total momentum** of the system stays the same.',
        '**p_total before = p_total after**: m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′.'] },
      { q: 'What is a system, and what makes it "isolated"?', n: [
        'A **system** is the set of objects you choose to track.',
        'Forces between objects inside the system are **internal**; forces from outside are **external**.',
        'A system is **isolated** when external forces add to zero (or are too small to matter during the collision).'] },
      { q: "How does conservation of momentum come from Newton's third law?", n: [
        'In a collision the two objects push on each other with equal and opposite forces for the same time.',
        'So their impulses, and their momentum changes, are equal and opposite. What one loses, the other gains.'] },
    ], ixl: [['Physics G.1', 'Conservation of momentum'], ['Grade 8 I.4', "Predict forces using Newton's third law of motion"]] },

    { h: '4. Collisions', cues: [
      { q: 'What are the three types of collisions?', n: [
        '**Elastic**: objects bounce apart; momentum **and** kinetic energy are conserved.',
        '**Inelastic**: momentum is conserved; some kinetic energy becomes heat, sound, and deformation.',
        '**Perfectly inelastic**: the objects **stick together** and share one final velocity. Most kinetic energy lost.',
        'Momentum is conserved in **all** of them.'] },
      { q: 'A 2.0 kg cart moving at 3.0 m/s hits and sticks to a 1.0 kg cart at rest. What is their final velocity?', n: [
        'System: both carts. Before: p = (2.0)(3.0) + (1.0)(0) = 6.0 kg·m/s.',
        'After: they move together, so p = (2.0 + 1.0)v.',
        '6.0 = 3.0v, so v = **2.0 m/s** in the original direction.',
        'Energy check: KE before = ½(2.0)(3.0)² = 9.0 J; after = ½(3.0)(2.0)² = 6.0 J. 3.0 J became heat and sound, so the collision is inelastic.'] },
      { q: 'Two equal carts move toward each other at equal speeds and stick. What happens, and was momentum conserved?', n: [
        'They stop. Total momentum before was (+mv) + (−mv) = **0**, and it is 0 after.',
        'Momentum was conserved, not "lost". The kinetic energy is what was transformed.'] },
    ], ixl: [['Physics G.1', 'Conservation of momentum']] },

    { h: '5. Explosions and Recoil', cues: [
      { q: 'What is the total momentum in an explosion that starts from rest?', n: [
        '**Zero** before, so **zero** after.',
        'The pieces fly apart with equal and opposite momenta: m₁v₁ = −m₂v₂.'] },
      { q: 'A 60 kg skater pushes off a 40 kg skater, who moves away at 3.0 m/s. How fast does the 60 kg skater recoil?', n: [
        'Before: total p = 0. After: (40)(3.0) + (60)v = 0.',
        'v = −120 ÷ 60 = **−2.0 m/s** (2.0 m/s in the opposite direction).',
        'Sense check: the heavier skater moves more slowly.'] },
    ], ixl: [['Physics G.1', 'Conservation of momentum']] },

    { h: '6. Labs and Engineering Design', cues: [
      { q: 'In the cart collision lab, how do you test conservation of momentum?', n: [
        'Measure each cart\'s mass, and its velocity before and after the collision (photogates, motion sensor, or video).',
        'Calculate total momentum before and after and compare with percent difference.',
        '**Independent variable**: cart masses or collision type. **Dependent variable**: velocities after the collision.'] },
      { q: 'In the egg-drop (collision safety) design challenge, what is the science goal?', n: [
        'Design a device that **minimizes the force** on the egg during impact (NGSS HS-PS2-3).',
        'Use F = Δp ÷ Δt: you cannot change Δp much, so **lengthen the stopping time** with crumple zones, padding, or suspension.',
        'Test, record what failed, and **refine** the design against the criteria and constraints (mass limit, size limit, materials, cost).'] },
    ], ixl: [['Grade 8 I.7', 'Collisions and car safety features'], ['Physics A.3', 'Identify the experimental question'], ['Physics B.4', 'Calculations with significant figures']] },
  ],
  tricks: [
    ['"p = mv": momentum is "mass in motion".', 'Any question asking which object is harder to stop.'],
    ['"More time, less force" (same change in momentum).', 'Airbags, bending your knees, catching an egg.'],
    ['"Before = after" with a sketch of each.', 'Every collision or explosion problem.'],
    ['Stick together means one shared final velocity: (m₁ + m₂)v.', 'Perfectly inelastic collisions.'],
    ['Pick a positive direction first; opposite motion is negative.', 'Head-on collisions and rebounds.'],
  ],
  summary: 'Momentum is mass times velocity, and it has direction. A force acting for a time (impulse) changes momentum, which is why stretching out the time of a collision reduces the force. When no net external force acts on a system, its total momentum before an interaction equals its total momentum after. That single rule solves collisions, explosions, and recoil. Kinetic energy is only conserved in elastic collisions, but momentum is conserved in all of them.',
  visuals: [
    { img: 'm1', says: 'A force-time graph of a collision: the shaded area is the impulse, which equals the change in momentum.', rule: 'area = F Δt = Δp' },
    { img: 'm2', says: 'Two stops with the same impulse: a short hard stop and a long gentle stop have equal areas.', rule: 'same Δp:  longer Δt → smaller F' },
    { img: 'm3', says: 'Before-and-after sketch of a perfectly inelastic collision: one cart moving, then both moving together more slowly.', rule: 'm₁v₁ + m₂v₂ = (m₁ + m₂)v′' },
    { img: 'm4', says: 'An explosion from rest: the two pieces leave with equal and opposite momentum, so the lighter one moves faster.', rule: '0 = m₁v₁ + m₂v₂' },
  ],
  plan: [
    ['Physics A.3', 'Identify the experimental question', '6'],
    ['Physics B.4', 'Calculations with significant figures', '6'],
    ['Grade 8 I.4', "Predict forces using Newton's third law of motion", '3'],
    ['Grade 8 I.7', 'Collisions and car safety features', '2, 6'],
    ['Physics G (New!)', 'Calculate linear momentum and impulse', '1, 2'],
    ['Physics G.1', 'Conservation of momentum', '3, 4, 5'],
  ],
  noMatch: 'No IXL match: classifying elastic versus inelastic collisions and reading force-time graphs. Use physicsclassroom.com Concept Builders (Momentum and Collisions) and the PhET Collision Lab. Note: "Calculate linear momentum and impulse" is listed on IXL as a new skill without a number yet.',
  objectives: [
    ['M1', 'Calculate the momentum of an object and of a system, treating momentum as a vector.', 'SEP 5', 'Exit ticket; IXL "Calculate linear momentum and impulse" at 80+'],
    ['M2', 'Use the impulse-momentum theorem to relate force, time, and change in momentum, including from a force-time graph.', 'SEP 5; HS-PS2-3', 'Practice set items 2–3; written airbag explanation'],
    ['M3', 'Use mathematical representations to support the claim that total momentum is conserved when no net external force acts.', 'HS-PS2-2', 'Collision lab report; IXL Physics G.1 at 80+'],
    ['M4', 'Classify a collision as elastic, inelastic, or perfectly inelastic using momentum and kinetic energy before and after.', 'SEP 4', 'Unit test free-response with energy check'],
    ['M5', 'Solve explosion and recoil problems that start from rest.', 'HS-PS2-2; SEP 5', 'Practice set item 5; quiz item'],
    ['M6', 'Design, test, evaluate, and refine a device that minimizes the force on an object in a collision.', 'HS-PS2-3; HS-ETS1-2; HS-ETS1-3', 'Egg-drop design brief, test data, and refinement log scored with the design rubric'],
  ],
  resources: [
    ['The Physics Classroom: Momentum and Its Conservation tutorial', 'https://www.physicsclassroom.com/class/momentum', 'Impulse, collisions, and the "more time, less force" idea'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Self-checking practice on impulse and collision types'],
    ['PhET simulation: Collision Lab', 'https://phet.colorado.edu/en/simulations/collision-lab', 'Change masses, speeds, and elasticity; see momentum totals'],
    ['Khan Academy: Linear momentum and collisions', 'https://www.khanacademy.org/science/physics/linear-momentum', 'Worked conservation problems'],
    ['OpenStax Physics (free high school textbook), Chapter 8', 'https://openstax.org/details/books/physics', 'Reference reading and extra problems'],
    ['IXL Physics section G; Grade 8 I.7', 'https://www.ixl.com/science/physics', 'Skill practice to SmartScore 80+'],
  ],
  practice: [
    ['Find the momentum of a 0.060 kg tennis ball served at 50 m/s.', 'p = 0.060 × 50 = 3.0 kg·m/s in the direction of the serve.'],
    ['A 1,000 kg car moving at 15 m/s is stopped by a wall in 0.10 s. Find the impulse and the average force.', 'Δp = −15,000 kg·m/s. F = −15,000 ÷ 0.10 = −150,000 N (150,000 N opposite the motion).'],
    ['The same car has an airbag-and-crumple-zone stop that lasts 0.50 s. What is the average force now?', 'F = −15,000 ÷ 0.50 = −30,000 N, one-fifth of the force.'],
    ['A 3.0 kg cart at 4.0 m/s collides with and sticks to a 1.0 kg cart at rest. Find the final velocity.', '12 = 4.0v, so v = 3.0 m/s.'],
    ['A 5.0 kg rifle fires a 0.010 kg bullet at 600 m/s. Find the rifle\'s recoil velocity.', '0 = (0.010)(600) + 5.0v, so v = −1.2 m/s (backward).'],
    ['A 0.50 kg ball hits a wall at 10 m/s and bounces straight back at 8.0 m/s. Find its change in momentum.', 'Δp = 0.50 × (−8.0 − 10) = −9.0 kg·m/s (9.0 kg·m/s away from the wall).'],
  ],
  apps: [
    'Car safety: crumple zones, airbags, and seat belts all lengthen stopping time to reduce force.',
    'Sports: following through in a swing, "giving" with the ball when catching, and why helmets have foam.',
    'Space travel: rockets and satellites change speed by throwing mass backward (recoil).',
    'Crash reconstruction: investigators use conservation of momentum to work out speeds before a collision.',
    'Earth science link: asteroid impacts transfer momentum and energy to Earth\'s crust; NASA\'s DART mission changed an asteroid\'s orbit with a collision.',
  ],
  lab: 'Cart collision lab (elastic and sticky) on a track, then the egg-drop collision safety design challenge.',
  quiz: [
    { q: 'Two identical balls hit a wall at the same speed. Ball A bounces back; ball B sticks. Which ball receives the larger impulse from the wall?', c: ['Ball A, because its momentum changes more', 'Ball B, because it stops completely', 'They receive the same impulse', 'Neither receives an impulse'], a: 0,
      why: 'Ball B goes from +mv to 0 (change of mv). Ball A goes from +mv to nearly −mv (change of almost 2mv). Bigger momentum change means bigger impulse.', trap: 'Ignoring direction and treating the rebound as "no change in speed".' },
    { q: 'An airbag reduces injury in a crash mainly because it:', c: ['reduces the driver\'s change in momentum', 'reduces the impulse on the driver', 'increases the time over which the driver stops', 'makes the collision elastic'], a: 2,
      why: 'The driver\'s momentum change (and so the impulse) is the same with or without the airbag. Spreading it over a longer time makes the force smaller.', trap: 'Thinking the airbag changes the impulse or momentum change.' },
    { q: 'A heavy truck and a small car collide head-on. Which statement is correct?', c: ['The truck exerts more force and gives a bigger impulse', 'Forces and impulses are equal; the car has the larger change in velocity', 'The car exerts more force because it is moving faster', 'Forces are equal, but the truck has the larger change in velocity'], a: 1,
      why: 'Third-law forces are equal and act for the same time, so the impulses and momentum changes are equal in size. The lighter car gets the larger velocity change.', trap: 'Confusing equal momentum change with equal velocity change.' },
    { q: 'In an inelastic collision between two carts on a frictionless track:', c: ['momentum and kinetic energy are both conserved', 'momentum is conserved; kinetic energy is not', 'kinetic energy is conserved; momentum is not', 'neither is conserved'], a: 1,
      why: 'Momentum is conserved in every collision with no net external force. In an inelastic collision some kinetic energy becomes heat, sound, and deformation.', trap: 'Assuming that losing kinetic energy means losing momentum.' },
    { q: 'Two identical carts move toward each other at the same speed, collide, and stick together at rest. What happened to the momentum?', c: ['It was destroyed in the collision', 'It was converted to heat', 'The total was zero before and is zero after', 'It was transferred to the track'], a: 2,
      why: 'Momentum is a vector. One cart had +mv and the other −mv, so the total was already zero. It is the kinetic energy that became heat and sound.', trap: 'Adding momenta as if they had no direction.' },
    { q: 'A 3 kg cart moving at 4 m/s hits and sticks to a 1 kg cart at rest. What is their speed afterward?', c: ['4 m/s', '3 m/s', '2 m/s', '1 m/s'], a: 1,
      why: 'Before: 3 × 4 = 12 kg·m/s. After: (3 + 1)v = 12, so v = 3 m/s.', trap: 'Forgetting to use the combined mass after the carts stick.' },
    { q: 'A 0.5 kg ball hits a wall at 10 m/s and rebounds at 10 m/s. What is the size of its change in momentum?', c: ['0 kg·m/s', '5 kg·m/s', '10 kg·m/s', '20 kg·m/s'], a: 2,
      why: 'Δp = m(v − v₀) = 0.5 × (−10 − 10) = −10 kg·m/s. The velocity changed by 20 m/s because the direction reversed.', trap: 'Saying the change is zero because the speed is the same.' },
    { q: 'A 500 kg cannon at rest fires a 5 kg ball at 100 m/s. How fast does the cannon recoil?', c: ['100 m/s', '10 m/s', '1 m/s', '0.1 m/s'], a: 2,
      why: 'Total momentum starts at zero: 0 = (5)(100) + (500)v, so v = −1 m/s. Equal and opposite momenta, very different speeds.', trap: 'Thinking equal momentum means equal speed.' },
    { q: 'A car doubles its speed. What happens to its momentum and its kinetic energy?', c: ['Both double', 'Momentum doubles; kinetic energy quadruples', 'Momentum quadruples; kinetic energy doubles', 'Both quadruple'], a: 1,
      why: 'p = mv depends on v, so it doubles. KE = ½mv² depends on v², so it becomes four times as large.', trap: 'Treating momentum and kinetic energy as the same quantity.' },
    { q: 'A ball is dropped and speeds up as it falls. Is the ball\'s momentum conserved?', c: ['Yes, momentum is always conserved', 'No, because gravity is an external force on the ball', 'Yes, because no one touched it', 'No, because momentum is never conserved for a single object'], a: 1,
      why: 'Momentum is conserved only for a system with no net external force. For the ball alone, gravity is external. For the ball-plus-Earth system, total momentum is conserved.', trap: 'Applying conservation without checking the system for external forces.' },
  ],
};
