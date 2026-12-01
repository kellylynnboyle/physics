// Unit 4: Momentum.
module.exports = {
  num: 4,
  slug: '04-momentum',
  title: 'Momentum',
  subtitle: 'Physics | Semester 1, Unit 4 | Momentum, impulse, conservation, collisions',
  weeks: 'Weeks 12–14',
  ngss: ['HS-PS2-2', 'HS-PS2-3', 'HS-ETS1-2', 'HS-ETS1-3'],
  ngssNote:
    'HS-PS2-2: use mathematical representations to support the claim that total momentum of a system is conserved when there is no net force on the system. HS-PS2-3: design, evaluate and refine a device that minimizes the force on an object during a collision. Practices: Using Mathematics; Designing Solutions. Crosscutting concept: Systems and System Models.',
  essentialQuestion: 'Why does the time a collision takes decide how much damage it does?',
  targets: [
    'I can calculate momentum and treat it as a vector with a sign.',
    'I can use impulse = FΔt = Δp to connect force, time and change in momentum.',
    'I can explain how extending collision time reduces force.',
    'I can use conservation of momentum to solve collision and recoil problems.',
    'I can tell elastic from inelastic collisions and say what happens to kinetic energy.',
  ],
  concepts: [
    'Momentum p = mv (vector, kg·m/s)',
    'Impulse J = FΔt and the impulse-momentum theorem FΔt = Δp',
    'Trading force for time: airbags, crumple zones, helmets, following through',
    'Conservation of momentum in a closed system',
    'Elastic, inelastic and perfectly inelastic collisions; recoil (explosions)',
    'Engineering design to minimize collision force',
  ],
  sections: [
    {
      title: 'Momentum',
      rows: [
        {
          cue: 'What is momentum and what are its units?',
          notes: [
            '**Momentum = mass × velocity, p = mv.** Units: **kg·m/s**. It is a vector in the direction of the velocity.',
            'Worked: a 0.15 kg baseball at 40 m/s has p = 0.15 × 40 = **6.0 kg·m/s**. A 1000 kg car at 20 m/s has p = **20,000 kg·m/s**.',
          ],
        },
        {
          cue: 'Can a light object have more momentum than a heavy one?',
          notes: ['**Yes**, if it is moving fast enough. Momentum depends on mass and velocity together. Anything at rest has zero momentum, whatever its mass.'],
        },
        {
          cue: 'Why does the sign of momentum matter?',
          notes: [
            'Momentum is a vector, so opposite directions get opposite signs.',
            'Two identical carts moving toward each other at the same speed have a **total momentum of zero**.',
          ],
        },
      ],
      ixl: [['Physics', 'G (New!)', 'Calculate linear momentum and impulse']],
    },
    {
      title: 'Impulse and Change in Momentum',
      rows: [
        {
          cue: 'What is impulse, and how is it related to momentum?',
          notes: [
            '**Impulse = force × time, J = FΔt.** Units: N·s (the same as kg·m/s).',
            '**Impulse-momentum theorem: FΔt = Δp = mv_final − mv_initial.**',
            'On a force-time graph, **impulse is the area under the curve**.',
          ],
        },
        {
          cue: 'A 0.15 kg ball arrives at 40 m/s and is hit straight back at 50 m/s in 0.0015 s. What average force did the bat apply?',
          notes: [
            'Take the incoming direction as +. v_initial = +40 m/s, v_final = −50 m/s.',
            'Δp = 0.15 × (−50 − 40) = **−13.5 kg·m/s**.',
            'F = Δp ÷ Δt = 13.5 ÷ 0.0015 = **9000 N** (directed back toward the pitcher).',
            'The velocities add because the ball reverses direction.',
          ],
        },
        {
          cue: 'How do airbags and crumple zones reduce injury?',
          notes: [
            'The person\'s change in momentum (impulse) is the **same** with or without them. They make the stop take **longer**, so the **force is smaller**: F = Δp ÷ Δt.',
          ],
        },
        {
          cue: 'Which gives a larger impulse: a ball that bounces off a wall or one that sticks?',
          notes: [
            '**The bouncing ball.** Sticking changes velocity from v to 0. Bouncing changes it from v to −v, up to twice the change in momentum.',
          ],
        },
      ],
      ixl: [['Physics', 'G (New!)', 'Calculate linear momentum and impulse'], ['Grade 8', 'I.7', 'Collisions and car safety features']],
    },
    {
      title: 'Conservation of Momentum',
      rows: [
        {
          cue: 'What does the law of conservation of momentum say, and when does it apply?',
          notes: [
            'The **total momentum of a system stays the same** when no net external force acts on it: **p_total before = p_total after**.',
            'Reason: by the third law the objects push each other with equal and opposite forces for the same time, so they get equal and opposite impulses.',
          ],
        },
        {
          cue: 'A 2.0 kg cart moving at 3.0 m/s hits a 1.0 kg cart at rest and they stick. How fast do they move together?',
          notes: [
            'Before: p = 2.0 × 3.0 + 1.0 × 0 = **6.0 kg·m/s**.',
            'After: (2.0 + 1.0) × v = 6.0, so v = **2.0 m/s** in the original direction.',
          ],
        },
        {
          cue: 'Two skaters at rest push apart. The 40 kg skater moves at 3.0 m/s. How fast does the 60 kg skater move?',
          notes: [
            'Total momentum before = 0, so it is 0 after.',
            '40 × 3.0 + 60 × v = 0, so v = **−2.0 m/s** (2.0 m/s the opposite way).',
            'This is **recoil**: the lighter object moves faster.',
          ],
        },
      ],
      ixl: [['Physics', 'G.1', 'Conservation of momentum']],
    },
    {
      title: 'Types of Collisions',
      rows: [
        {
          cue: 'What is the difference between elastic and inelastic collisions?',
          notes: [
            '**Elastic:** objects bounce apart; momentum **and** kinetic energy are conserved.',
            '**Inelastic:** momentum is conserved; some kinetic energy becomes heat, sound and deformation.',
            '**Perfectly inelastic:** the objects stick together; the largest kinetic energy loss.',
          ],
        },
        {
          cue: 'Is momentum conserved in a collision that loses kinetic energy?',
          notes: [
            '**Yes.** Momentum is conserved in every collision in a closed system.',
            'Check with the sticking carts above: KE before = ½ × 2.0 × 3.0² = 9.0 J. KE after = ½ × 3.0 × 2.0² = 6.0 J. **3.0 J** became heat, sound and deformation, yet momentum stayed 6.0 kg·m/s.',
          ],
        },
        {
          cue: 'A 1000 kg car at +20 m/s and a 2000 kg truck at −10 m/s collide head-on and stick. What is their velocity afterward?',
          notes: [
            'p_total = 1000 × 20 + 2000 × (−10) = 20,000 − 20,000 = **0**.',
            'So v = **0 m/s**: the wreck stops at the collision point. Signs are essential.',
          ],
        },
      ],
      ixl: [['Physics', 'G.1', 'Conservation of momentum']],
    },
    {
      title: 'Labs, Measurement and Engineering Design',
      rows: [
        {
          cue: 'In a cart-collision lab, what do you measure to test conservation of momentum?',
          notes: [
            'Measure each cart\'s **mass** and its **velocity before and after** the collision (motion sensor, photogates or video). Calculate total momentum before and after and compare.',
            '**Independent variable:** cart masses or starting velocity. **Dependent variable:** velocities after the collision.',
          ],
        },
        {
          cue: 'In an egg-drop (or phone-case) design challenge, what are you really trying to do?',
          notes: [
            'The egg\'s change in momentum is fixed by the drop height. The design must **increase the stopping time** (and spread the force over more area) so the **force stays below what the shell can take**.',
            'Test, measure, then improve one feature at a time. This is the HS-PS2-3 task.',
          ],
        },
      ],
      ixl: [['Physics', 'A.2', 'Identify independent and dependent variables'], ['Physics', 'A.4', 'Identify questions that can be investigated with a set of materials']],
    },
  ],
  tricks: [
    '**p = mv.** At rest means zero momentum.',
    '**FΔt = Δp: same change in momentum, more time, less force.**',
    '**Before = after:** total momentum of the system.',
    '**Bounce beats stick** for impulse.',
    '**Choose a + direction first.** Momentum is a vector.',
  ],
  mnemonics: [
    ['Before = after', 'Use to set up every collision or recoil problem: write total momentum on each side.'],
    ['More time, less force', 'Use to explain airbags, crumple zones, helmets, bending your knees when landing.'],
    ['Choose + first, keep the signs', 'Use whenever objects move in opposite directions or bounce back.'],
    ['Stick means one combined mass', 'Use for perfectly inelastic collisions: (m₁ + m₂) × v on the after side.'],
  ],
  summary:
    'Momentum (p = mv) measures how hard it is to stop a moving object. A force acting for a time delivers an impulse that changes momentum, FΔt = Δp, so stretching out the time of a collision reduces the force. Inside a closed system the objects exchange equal and opposite impulses, so total momentum before a collision equals total momentum after. Kinetic energy is conserved only in elastic collisions; in the others it turns into heat, sound and deformation.',
  visuals: [
    { img: 'collision-stick.png', says: 'Before and after a sticking collision: the moving cart shares its momentum with the cart at rest, so the pair moves more slowly.', rule: 'm₁v₁ + m₂v₂ = (m₁ + m₂)v' },
    { img: 'force-time.png', says: 'Two stops with the same impulse (equal areas): the short stop needs a large force, the long stop a small one.', rule: 'Area = FΔt = Δp' },
    { img: 'recoil.png', says: 'Two skaters push apart from rest and get equal and opposite momentum, so the lighter one moves faster.', rule: '0 = m₁v₁ + m₂v₂' },
    { img: 'bounce-stick.png', says: 'A ball that bounces back has about twice the change in momentum of one that sticks.', rule: 'Δp = m(v_final − v_initial)' },
  ],
  noIxl: 'Elastic vs inelastic collisions and force-time graphs have no dedicated IXL skill. Use The Physics Classroom Concept Builders in the "Momentum and Collisions" set and the PhET Collision Lab.',
  resources: [
    ['The Physics Classroom: Momentum and Its Conservation tutorial', 'https://www.physicsclassroom.com/class/momentum', 'Lessons on impulse, conservation and collision types.'],
    ['The Physics Classroom Concept Builders: Momentum and Collisions', 'https://www.physicsclassroom.com/Concept-Builders/Momentum-and-Collisions', 'Self-checking practice on impulse and collisions.'],
    ['PhET simulation: Collision Lab', 'https://phet.colorado.edu/en/simulations/collision-lab', 'Set masses, speeds and elasticity and read momentum before and after.'],
    ['OpenStax High School Physics, chapter 8', 'https://openstax.org/details/books/physics', 'Reading and problems on momentum.'],
    ['Khan Academy: Impacts and linear momentum', 'https://www.khanacademy.org/science/physics/linear-momentum', 'Video examples of collision calculations.'],
  ],
  practice: [
    ['Find the momentum of a 70 kg runner moving at 8.0 m/s.', 'p = 70 × 8.0 = 560 kg·m/s.'],
    ['A 1200 kg car going 25 m/s is stopped by a rigid wall in 0.10 s, or by a crumple zone and airbag in 0.60 s. Find the average force each way.', 'Δp = 30,000 kg·m/s both ways; F = 300,000 N in 0.10 s, 50,000 N in 0.60 s.'],
    ['A 3.0 kg cart at 4.0 m/s hits a 1.0 kg cart at rest and they stick. Find the final velocity and the kinetic energy lost.', 'v = 12 ÷ 4.0 = 3.0 m/s; KE before 24 J, after 18 J; 6.0 J lost.'],
    ['A 50 kg student at rest on a skateboard throws a 5.0 kg ball forward at 4.0 m/s. Find the student\'s recoil velocity (ignore the board\'s mass).', '0 = 5.0 × 4.0 + 50 × v, so v = −0.40 m/s (backward).'],
    ['A 0.40 kg soccer ball at rest is kicked with an average force of 200 N for 0.020 s. Find the impulse and the ball\'s speed.', 'Impulse = 200 × 0.020 = 4.0 N·s; v = 4.0 ÷ 0.40 = 10 m/s.'],
  ],
  realWorld: [
    'Car safety: crumple zones, airbags and seat belts lengthen the stopping time.',
    'Sports: following through on a swing lengthens contact time; catching with "soft hands" lowers the force.',
    'Helmets and packaging: foam that crushes slowly protects a head or a phone.',
    'Rockets and jet engines: gas thrown backward gives the vehicle forward momentum.',
  ],
  objectives: [
    ['M1', 'Calculate momentum and treat it as a signed vector.', 'Cues in section 1; quiz Q7; practice 1'],
    ['M2', 'Apply FΔt = Δp, including direction reversals and force-time graphs.', 'Cues in section 2; quiz Q1, Q3, Q8, Q9; practice 2, 5'],
    ['M3', 'Use conservation of momentum for collisions and recoil (HS-PS2-2).', 'Cues in section 3; quiz Q2, Q4, Q6, Q10; practice 3, 4; cart-collision lab'],
    ['M4', 'Classify collisions and account for kinetic energy.', 'Cues in section 4; quiz Q5; practice 3'],
    ['M5', 'Design, test and refine a device that reduces collision force (HS-PS2-3).', 'Egg-drop design report scored with the lab rubric'],
  ],
  quiz: [
    {
      q: 'A rubber ball and a lump of clay with the same mass hit a wall at the same speed. The ball bounces back; the clay sticks. Which receives the larger impulse from the wall?',
      choices: ['The rubber ball', 'The clay', 'They receive the same impulse', 'Neither receives an impulse'],
      why: 'The clay goes from v to 0. The ball goes from v to nearly −v, almost twice the change in momentum, so the impulse on it is larger.',
      miss: 'Ignoring the direction change when finding Δp.',
    },
    {
      q: 'A heavy truck and a small car collide head-on. How do the sizes of their changes in momentum compare?',
      choices: [
        'They are equal',
        'The truck\'s is larger',
        'The car\'s is larger',
        'It depends on which was moving faster',
      ],
      why: 'The forces on the two vehicles are equal and opposite and act for the same time, so the impulses, and the changes in momentum, are equal in size. The car\'s velocity changes more because its mass is smaller.',
      miss: 'Confusing change in momentum with change in velocity.',
    },
    {
      q: 'How does an airbag protect a passenger in a crash?',
      choices: [
        'It increases the stopping time, which lowers the force',
        'It reduces the passenger\'s change in momentum',
        'It reduces the impulse on the passenger',
        'It shortens the stopping time',
      ],
      why: 'The passenger still goes from the car\'s speed to zero, so Δp and the impulse are unchanged. Spreading that over a longer time makes the force smaller (F = Δp ÷ Δt).',
      miss: 'Thinking safety devices reduce the impulse or the change in momentum.',
    },
    {
      q: 'A 2 kg cart moving at 3 m/s hits a 1 kg cart at rest. They stick together. What is their speed afterward?',
      choices: ['2 m/s', '3 m/s', '1.5 m/s', '1 m/s'],
      why: 'Momentum before = 2 × 3 = 6 kg·m/s. Afterward the combined mass is 3 kg, so v = 6 ÷ 3 = 2 m/s.',
      miss: 'Averaging the speeds or forgetting to add the masses.',
    },
    {
      q: 'Two cars collide and crumple together. Kinetic energy is lost as heat and sound. Is the total momentum of the two cars conserved?',
      choices: [
        'Yes, momentum is conserved even though kinetic energy is not',
        'No, momentum is lost along with the kinetic energy',
        'Only if the cars have equal mass',
        'Only if the cars bounce apart',
      ],
      why: 'Momentum is conserved in every collision where outside forces are negligible. Kinetic energy is conserved only in elastic collisions.',
      miss: 'Thinking momentum is lost whenever kinetic energy is lost.',
    },
    {
      q: 'Two ice skaters stand still, then push off each other. What is their total momentum just after the push?',
      choices: ['Zero', 'Twice the momentum of one skater', 'The momentum of the heavier skater', 'It depends on how hard they push'],
      why: 'The total was zero before the push and no outside force acts, so it is zero after. The skaters\' momenta are equal in size and opposite in direction.',
      miss: 'Adding the two momenta as if they pointed the same way.',
    },
    {
      q: 'Two identical carts move toward each other at the same speed. What is the total momentum of the two-cart system?',
      choices: ['Zero', 'Twice the momentum of one cart', 'The momentum of one cart', 'It cannot be determined'],
      why: 'Momentum is a vector. Equal sizes in opposite directions add to zero.',
      miss: 'Treating momentum as a scalar.',
    },
    {
      q: 'A 0.5 kg ball hits a wall at 4 m/s and rebounds at 4 m/s. What is the size of its change in momentum?',
      choices: ['4 kg·m/s', '0 kg·m/s', '2 kg·m/s', '8 kg·m/s'],
      why: 'Δp = m(v_final − v_initial) = 0.5 × (−4 − 4) = −4 kg·m/s. The speed is the same but the direction reversed, so the momentum changed by 4 kg·m/s.',
      miss: 'Saying Δp is zero because the speed did not change.',
    },
    {
      q: 'The same force pushes a bowling ball and a tennis ball, both starting at rest, for the same amount of time. Afterward, which has more momentum?',
      choices: ['They have the same momentum', 'The bowling ball', 'The tennis ball', 'It depends on their sizes'],
      why: 'Same force and same time means the same impulse, and impulse equals change in momentum. The tennis ball ends up much faster, but mv is equal.',
      miss: 'Confusing momentum with speed or with mass alone.',
    },
    {
      q: 'A 500 kg cannon at rest fires a 5 kg ball at 100 m/s. How fast does the cannon recoil?',
      choices: ['1 m/s', '100 m/s', '10 m/s', '0.1 m/s'],
      why: 'Total momentum stays zero: 5 × 100 = 500 × v, so v = 1 m/s backward.',
      miss: 'Thinking both objects must leave at the same speed.',
    },
  ],
};
