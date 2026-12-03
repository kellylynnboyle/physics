module.exports = {
  id: '05-work-and-energy', num: 5, title: 'Work & Energy', short: 'Work & Energy',
  subtitle: 'Physics | Semester 1, Unit 5 | Work, kinetic and potential energy, conservation, power',
  weeks: 'Weeks 15–18',
  ngss: [
    ['HS-PS3-1', 'Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known.'],
    ['HS-PS3-2', 'Develop and use models to illustrate that energy at the macroscopic scale can be accounted for as a combination of energy associated with the motions of particles (objects) and energy associated with the relative positions of particles (objects).'],
    ['HS-PS3-3', 'Design, build, and refine a device that works within given constraints to convert one form of energy into another form of energy.'],
  ],
  targets: [
    'I can calculate the work done by a force, including zero and negative work.',
    'I can calculate kinetic energy and use the work-energy theorem.',
    'I can calculate gravitational and elastic potential energy.',
    'I can use conservation of energy to find speeds and heights.',
    'I can account for energy transformed by friction and calculate power.',
  ],
  eq: 'Where does energy go when things speed up, slow down, rise, and fall?',
  concepts: [
    'Work W = F d cos θ; positive, negative, and zero work; the joule',
    'Kinetic energy KE = ½mv² and the work-energy theorem',
    'Gravitational potential energy PE = mgh; elastic potential energy PE = ½kx²',
    'Conservation of mechanical energy',
    'Friction, thermal energy, and the full law of conservation of energy',
    'Power P = W / t; the watt',
  ],
  sections: [
    { h: '1. Work', cues: [
      { q: 'What is work in physics, and what is its unit?', n: [
        '**Work** = force × displacement in the direction of the force: **W = F d cos θ**, where θ is the angle between the force and the displacement.',
        'Unit: the **joule (J)**. 1 J = 1 N·m.',
        'Work is how a force transfers energy to or from an object.'] },
      { q: 'When does a force do zero work?', n: [
        'When there is **no displacement** (pushing on a wall that does not move).',
        'When the force is **perpendicular** to the displacement (carrying a box level across a room: the upward force does no work; cos 90° = 0).'] },
      { q: 'When is work negative?', n: [
        'When the force points **opposite** to the displacement (θ = 180°).',
        'Friction on a sliding object does **negative work**: it removes kinetic energy.',
        'Example: 10 N of friction over 5.0 m does W = −50 J.'] },
      { q: 'A sled is pulled 4.0 m by a 50 N rope angled 60° above the horizontal. How much work does the rope do?', n: [
        'W = F d cos θ = 50 × 4.0 × cos 60° = 50 × 4.0 × 0.50 = **100 J**.',
        'Only the horizontal part of the pull (25 N) does work.'] },
    ], ixl: [['Physics H.1', 'Calculate work'], ['Physics H (New!)', 'Calculate work from force-displacement graphs'], ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units']] },

    { h: '2. Kinetic Energy and the Work-Energy Theorem', cues: [
      { q: 'What is kinetic energy and how do you calculate it?', n: [
        '**Kinetic energy** = energy of motion: **KE = ½mv²**. Unit: joule.',
        'It is a scalar and is never negative.'] },
      { q: 'What is the kinetic energy of a 1,000 kg car moving at 20 m/s?', n: [
        'KE = ½ × 1,000 × (20)² = ½ × 1,000 × 400 = **200,000 J**.'] },
      { q: 'What happens to kinetic energy when speed doubles?', n: [
        'KE depends on **v²**, so doubling the speed gives **four times** the kinetic energy.',
        'This is why stopping distance quadruples when speed doubles.'] },
      { q: 'What does the work-energy theorem say?', n: [
        '**W_net = ΔKE** = ½mv² − ½mv₀².',
        'Positive net work speeds an object up; negative net work slows it down.'] },
    ], ixl: [['Grade 8 J.2', 'Use tables and graphs to identify patterns about kinetic energy'], ['Physics H.1', 'Calculate work']] },

    { h: '3. Potential Energy', cues: [
      { q: 'What is gravitational potential energy and how do you calculate it?', n: [
        '**Potential energy** = stored energy due to position.',
        '**PE_grav = mgh**, where h is the height above a chosen zero level.',
        'Example: a 2.0 kg book lifted 1.5 m gains 2.0 × 9.8 × 1.5 = **29.4 J**.'] },
      { q: 'What is elastic potential energy?', n: [
        'Energy stored in a stretched or compressed spring: **PE_spring = ½kx²**.',
        'k = spring constant (N/m); x = stretch or compression from the rest length.',
        'Hooke\'s law gives the spring force: F = kx.'] },
      { q: 'Does the path taken change the gravitational potential energy gained?', n: [
        '**No.** Only the change in height matters, not the path (stairs, ramp, or elevator).'] },
    ], ixl: [['Grade 8 J.1', 'Identify changes in gravitational potential energy'], ['Physics K.1', "Hooke's law"]] },

    { h: '4. Conservation of Mechanical Energy', cues: [
      { q: 'What is mechanical energy, and when is it conserved?', n: [
        '**Mechanical energy** ME = KE + PE.',
        'It is conserved when only gravity and springs do work (no friction or air resistance): **KE₁ + PE₁ = KE₂ + PE₂**.'] },
      { q: 'A roller coaster starts from rest at the top of a 20 m hill. Ignoring friction, how fast is it going at the bottom?', n: [
        'Top: KE = 0, PE = mgh. Bottom: PE = 0, KE = ½mv².',
        'mgh = ½mv². The mass cancels: v = √(2gh).',
        'v = √(2 × 9.8 × 20) = √392 = **19.8 m/s**.',
        'Sense check: mass canceled, so a full car and an empty car reach the same speed.'] },
      { q: 'Two frictionless slides have the same height but different steepness. Which gives the greater speed at the bottom?', n: [
        '**Neither.** Same height means the same PE turned into KE, so the speeds are equal.',
        'The steeper slide gets you there sooner, but not faster at the bottom.'] },
      { q: 'What are the kinetic and potential energies of a swinging pendulum at its lowest and highest points?', n: [
        'Lowest point: **maximum KE**, minimum PE.',
        'Highest points: **maximum PE**, KE = 0 for an instant.',
        'In between, energy shifts back and forth while the total stays the same.'] },
    ], ixl: [['Physics H.2', 'Conservation of mechanical energy'], ['Grade 8 J.3', 'Explore energy transformations: roller coaster ride'], ['Grade 8 J.4', 'Explore energy transformations: bike ride']] },

    { h: '5. Friction and the Law of Conservation of Energy', cues: [
      { q: 'What does the law of conservation of energy say?', n: [
        'Energy cannot be created or destroyed. It can only be **transferred** between objects or **transformed** from one form to another.',
        'The total energy of an isolated system stays constant.'] },
      { q: 'Where does the "lost" mechanical energy go when there is friction?', n: [
        'Friction transforms mechanical energy into **thermal energy** (the surfaces warm up), plus some sound.',
        'W_friction = ΔME. The energy is still there; it is just no longer mechanical.'] },
      { q: 'A 2.0 kg block slides from rest down a 5.0 m high ramp and reaches the bottom at 8.0 m/s. How much energy became thermal?', n: [
        'Top: PE = mgh = 2.0 × 9.8 × 5.0 = 98 J, KE = 0.',
        'Bottom: KE = ½ × 2.0 × (8.0)² = 64 J, PE = 0.',
        'Thermal energy = 98 − 64 = **34 J**.',
        'Sense check: the block is slower than the frictionless speed √(2 × 9.8 × 5.0) = 9.9 m/s, as expected.'] },
    ], ixl: [['Physics H.2', 'Conservation of mechanical energy']],
      noIxl: 'Energy bar charts and work done by friction: use physicsclassroom.com Concept Builders (Work and Energy).' },

    { h: '6. Power', cues: [
      { q: 'What is power and what is its unit?', n: [
        '**Power** = rate of doing work: **P = W / t**. Also P = Fv for a constant force and speed.',
        'Unit: the **watt (W)**. 1 W = 1 J/s. (1 horsepower is about 746 W.)'] },
      { q: 'A 600 N student climbs a 3.0 m staircase in 4.0 s. What is the student\'s power?', n: [
        'Work against gravity = F d = 600 × 3.0 = 1,800 J.',
        'P = W ÷ t = 1,800 ÷ 4.0 = **450 W**.'] },
      { q: 'If you do the same job in half the time, what changes?', n: [
        'The **work is the same**. The **power doubles**.'] },
    ], ixl: [], noIxl: 'Power has no IXL Physics skill. Use physicsclassroom.com Calculator Pad (Work, Energy, and Power).' },

    { h: '7. Labs and Engineering Design', cues: [
      { q: 'In the ramp (or pendulum) energy lab, what do you measure and compare?', n: [
        'Measure the release height and the speed at the bottom (photogate, motion sensor, or video).',
        'Compare PE at the top (mgh) with KE at the bottom (½mv²). The difference is energy transformed by friction.',
        '**Independent variable**: release height. **Dependent variable**: speed at the bottom.'] },
      { q: 'In the stair-climb power lab, what formula do you use?', n: [
        'P = mgh ÷ t. Measure your weight (mg) or mass, the vertical height of the stairs, and your time.'] },
      { q: 'In the energy-conversion device project, what must your design show?', n: [
        'A device that converts one form of energy into another within given constraints (NGSS HS-PS3-3). Examples: marble roller coaster, rubber-band car, mousetrap car.',
        'Identify each energy transformation, measure input and output energy, estimate efficiency = useful output ÷ input × 100%, then **refine** the design.'] },
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics A.4', 'Identify questions that can be investigated with a set of materials'], ['Physics B.4', 'Calculations with significant figures']] },
  ],
  tricks: [
    ['"Work needs motion in the direction of the force."', 'Deciding whether a force does work.'],
    ['"KE goes with v squared": double speed, four times the energy.', 'Speed-change and stopping-distance questions.'],
    ['Energy bookkeeping: "top = bottom" (KE + PE at one point equals KE + PE at another).', 'Any hill, ramp, drop, or pendulum without friction.'],
    ['"Same height, same speed" (no friction).', 'Comparing ramps or slides of different steepness or riders of different mass.'],
    ['Energy is never lost; ask "where did it go?" (usually thermal).', 'Problems with friction or air resistance.'],
    ['Power is "how fast", work is "how much".', 'Telling power questions from work questions.'],
  ],
  summary: 'Work is how forces move energy around. Net work on an object changes its kinetic energy; lifting or stretching stores energy as potential energy. When only gravity and springs act, kinetic and potential energy trade back and forth while their sum stays constant, which lets you find speeds and heights without knowing the path. Friction does not destroy energy; it transforms mechanical energy into thermal energy. Power tells how quickly the work is done.',
  visuals: [
    { img: 'e1', says: 'A force-displacement graph: the shaded area under the line is the work done by the force.', rule: 'area = W = F d' },
    { img: 'e2', says: 'Energy bar charts for a frictionless roller coaster: PE shrinks and KE grows, but the total bar stays the same height.', rule: 'KE₁ + PE₁ = KE₂ + PE₂' },
    { img: 'e3', says: 'Kinetic energy versus speed: the curve gets steeper because energy grows with the square of the speed.', rule: 'KE = ½mv²' },
    { img: 'e4', says: 'Energy bar charts with friction: some of the starting PE ends up as thermal energy, and the total is still the same.', rule: 'PE_top = KE_bottom + E_thermal' },
  ],
  plan: [
    ['Physics A.2', 'Identify independent and dependent variables', '7'],
    ['Physics A.4', 'Identify questions that can be investigated with a set of materials', '7'],
    ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units', '1'],
    ['Physics B.4', 'Calculations with significant figures', '7'],
    ['Grade 8 J.1', 'Identify changes in gravitational potential energy', '3'],
    ['Grade 8 J.2', 'Use tables and graphs to identify patterns about kinetic energy', '2'],
    ['Grade 8 J.3', 'Explore energy transformations: roller coaster ride', '4'],
    ['Grade 8 J.4', 'Explore energy transformations: bike ride', '4'],
    ['Physics H.1', 'Calculate work', '1, 2'],
    ['Physics H (New!)', 'Calculate work from force-displacement graphs', '1'],
    ['Physics K.1', "Hooke's law", '3'],
    ['Physics H.2', 'Conservation of mechanical energy', '4, 5'],
  ],
  noMatch: 'No IXL match: power, energy bar charts, and work done by friction. Use physicsclassroom.com Concept Builders and Calculator Pad (Work, Energy, and Power). Note: "Calculate work from force-displacement graphs" is listed on IXL as a new skill without a number yet.',
  objectives: [
    ['E1', 'Calculate the work done by a force at any angle and identify cases of zero and negative work.', 'SEP 5', 'Exit ticket; IXL Physics H.1 at 80+'],
    ['E2', 'Calculate kinetic energy and apply the work-energy theorem to changes in speed.', 'SEP 5; HS-PS3-1', 'Practice set items 2–3'],
    ['E3', 'Calculate gravitational and elastic potential energy and model energy as motion plus relative position.', 'HS-PS3-2; SEP 2', 'Energy bar chart task for three situations'],
    ['E4', 'Use conservation of mechanical energy to predict speeds and heights.', 'HS-PS3-1; SEP 5', 'Unit test free-response; IXL Physics H.2 at 80+'],
    ['E5', 'Account for energy transformed by friction and build a spreadsheet (computational) model that tracks KE, PE, and thermal energy.', 'HS-PS3-1', 'Spreadsheet model of a ramp or coaster with a written check against lab data'],
    ['E6', 'Calculate power and compare the power of different processes.', 'SEP 5', 'Stair-climb power lab'],
    ['E7', 'Design, build, and refine a device that converts one form of energy into another within constraints.', 'HS-PS3-3; HS-ETS1-2', 'Energy-conversion device project scored with the design rubric'],
  ],
  resources: [
    ['The Physics Classroom: Work, Energy, and Power tutorial', 'https://www.physicsclassroom.com/class/energy', 'Work, energy forms, bar charts, and power in plain language'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Self-checking practice on energy bar charts and work'],
    ['PhET simulation: Energy Skate Park: Basics', 'https://phet.colorado.edu/en/simulations/energy-skate-park-basics', 'Live KE, PE, and thermal bar charts for a skater on a track'],
    ['Khan Academy: Work and energy', 'https://www.khanacademy.org/science/physics/work-and-energy', 'Worked conservation-of-energy problems'],
    ['OpenStax Physics (free high school textbook), Chapter 9', 'https://openstax.org/details/books/physics', 'Reference reading and extra problems'],
    ['IXL Physics section H; Grade 8 section J', 'https://www.ixl.com/science/physics', 'Skill practice to SmartScore 80+'],
  ],
  practice: [
    ['How much work is done lifting a 15 kg box straight up 2.0 m at constant speed?', 'Force = weight = 147 N. W = 147 × 2.0 = 294 J.'],
    ['Find the kinetic energy of a 0.145 kg baseball thrown at 40 m/s.', 'KE = ½ × 0.145 × 1,600 = 116 J.'],
    ['A 1,200 kg car slows from 30 m/s to 10 m/s. How much work did the brakes do?', 'ΔKE = ½(1,200)(10² − 30²) = 600 × (−800) = −480,000 J.'],
    ['A 0.50 kg ball is dropped from 10 m. Ignoring air resistance, how fast is it moving just before it lands?', 'v = √(2 × 9.8 × 10) = 14 m/s.'],
    ['A 40 kg child starts from rest at the top of a 3.0 m high slide and reaches the bottom at 6.0 m/s. How much energy became thermal?', 'PE = 40 × 9.8 × 3.0 = 1,176 J. KE = ½ × 40 × 36 = 720 J. Thermal = 456 J.'],
    ['A motor lifts a 500 N load 12 m in 8.0 s. What power does it deliver?', 'W = 6,000 J. P = 6,000 ÷ 8.0 = 750 W.'],
  ],
  apps: [
    'Roller coasters: the first hill must be the tallest because friction keeps removing mechanical energy.',
    'Hybrid and electric cars: regenerative braking turns kinetic energy back into stored electrical energy instead of heat.',
    'Renewable energy: hydroelectric dams convert gravitational potential energy of water to electrical energy; wind turbines convert kinetic energy of air.',
    'Sports: pole vaulting is a chain of kinetic to elastic to gravitational potential energy.',
    'Earth science link: an earthquake releases elastic potential energy stored in strained rock; landslides convert gravitational potential energy to kinetic energy.',
  ],
  lab: 'Ramp or pendulum energy lab, stair-climb power lab, and the energy-conversion device project (HS-PS3-3).',
  quiz: [
    { q: 'You carry a heavy box across a level room at constant velocity. How much work does your upward lifting force do on the box?', c: ['A lot, because the box is heavy', 'Zero', 'It depends on how far you walk', 'A negative amount'], a: 1,
      why: 'The lifting force is vertical and the displacement is horizontal. A force perpendicular to the displacement does no work (cos 90° = 0).', trap: 'Equating "feeling tired" with doing physics work.' },
    { q: 'A car doubles its speed from 10 m/s to 20 m/s. Its kinetic energy:', c: ['doubles', 'triples', 'quadruples', 'stays the same'], a: 2,
      why: 'KE = ½mv². Doubling v multiplies v² by 4.', trap: 'Assuming energy grows in step with speed.' },
    { q: 'You push as hard as you can on a brick wall for 10 seconds and it does not move. How much work did you do on the wall?', c: ['Force × time', 'Zero', 'A large positive amount', 'A large negative amount'], a: 1,
      why: 'Work needs a displacement. With d = 0, W = F × 0 = 0, however hard or long you push.', trap: 'Thinking effort or time alone counts as work.' },
    { q: 'A ball is dropped from rest at height h. When it has fallen to height h/2 (ignoring air resistance), its energy is:', c: ['all potential', 'all kinetic', 'half potential and half kinetic', 'one-quarter kinetic and three-quarters potential'], a: 2,
      why: 'PE = mgh depends directly on height. At half the height, half of the original PE remains and the other half has become KE.', trap: 'Guessing instead of doing the energy bookkeeping.' },
    { q: 'Two frictionless ramps have the same height. One is steep and one is gentle. A block released from the top reaches the bottom:', c: ['faster on the steep ramp', 'faster on the gentle ramp', 'with the same speed on both', 'faster on whichever is longer'], a: 2,
      why: 'Both blocks lose the same PE (same height), so both gain the same KE and the same speed. The steep ramp only takes less time.', trap: 'Confusing "gets there sooner" with "is going faster at the bottom".' },
    { q: 'A box slides across a rough floor and stops. What happened to its kinetic energy?', c: ['It was destroyed', 'It became potential energy', 'It was transformed into thermal energy', 'It was used up by the force of motion'], a: 2,
      why: 'Energy is never destroyed. Friction transformed the kinetic energy into thermal energy, warming the box and floor.', trap: 'Saying energy is "lost" or "used up".' },
    { q: 'A 0.5 kg ball is dropped from a height of 10 m. Ignoring air resistance, what is its speed just before it lands? (g = 9.8 m/s²)', c: ['9.8 m/s', '14 m/s', '49 m/s', '98 m/s'], a: 1,
      why: 'mgh = ½mv², so v = √(2gh) = √(2 × 9.8 × 10) = √196 = 14 m/s. The 49 is the energy in joules, not the speed.', trap: 'Stopping at the energy value, or forgetting the square root.' },
    { q: 'Two students lift identical boxes to the same shelf. Ana takes 2 s and Ben takes 4 s. Compared with Ben, Ana:', c: ['does more work and uses more power', 'does the same work and uses more power', 'does the same work and uses the same power', 'does less work and uses more power'], a: 1,
      why: 'Work = force × distance is the same for both. Power = work ÷ time, so the shorter time means more power.', trap: 'Mixing up work and power.' },
    { q: 'A heavy child and a light child go down the same frictionless slide from rest. At the bottom:', c: ['the heavy child is faster', 'the light child is faster', 'they have the same speed', 'they have the same kinetic energy'], a: 2,
      why: 'From mgh = ½mv², the mass cancels: v = √(2gh). They have the same speed, though the heavier child has more kinetic energy.', trap: 'Thinking more mass means more speed at the bottom.' },
    { q: 'A 10 N friction force acts on a box as it slides 5 m. How much work does friction do on the box?', c: ['+50 J', '−50 J', '0 J', '−2 J'], a: 1,
      why: 'Friction points opposite to the displacement (θ = 180°, cos 180° = −1). W = 10 × 5 × (−1) = −50 J: friction removes 50 J of kinetic energy.', trap: 'Forgetting that work can be negative.' },
  ],
};
