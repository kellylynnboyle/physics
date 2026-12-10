// Unit 5: Work and Energy.
module.exports = {
  id: '05-work-energy',
  n: 5,
  title: 'Work & Energy',
  short: 'Work and Energy',
  subtitle: 'Physics | Semester 1, Unit 5 | Work, kinetic and potential energy, conservation of energy, power',
  weeks: 'Weeks 15–18',
  ngss: ['HS-PS3-1', 'HS-PS3-2', 'HS-PS3-3', 'HS-ETS1-2'],
  ngssNote: 'HS-PS3-1: Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known. HS-PS3-2: Develop and use models to illustrate that energy at the macroscopic scale can be accounted for as a combination of energy associated with the motions of particles (objects) and energy associated with the relative positions of particles (objects). HS-PS3-3: Design, build, and refine a device that works within given constraints to convert one form of energy into another form of energy.',
  essential: 'Where does the energy go when something speeds up, slows down, rises or falls?',
  targets: [
    'I can calculate work and decide when a force does no work.',
    'I can calculate kinetic energy and gravitational and elastic potential energy.',
    'I can use the work-energy theorem.',
    'I can use conservation of mechanical energy, and account for energy that becomes thermal.',
    'I can calculate power.',
    'I can design a device that converts one form of energy into another.',
  ],
  concepts: [
    'Work W = F·d·cos θ; positive, negative and zero work',
    'Kinetic energy KE = ½·m·v² and the work-energy theorem',
    'Potential energy: PE_g = m·g·h and PE_s = ½·k·x²',
    'Conservation of mechanical energy; friction converts it to thermal energy',
    'Power P = W ÷ t',
  ],
  sections: [
    {
      title: 'Work',
      kind: 'core',
      cues: [
        { q: 'What is work in physics, and how do you calculate it?', n: [
          '**Work** = energy transferred by a force acting through a distance. **W = F·d·cos θ**, where θ is the angle between the force and the displacement.',
          'Units: **joules (J)**. 1 J = 1 N·m.',
          'Worked example: a 50 N pull at 60° above horizontal moves a sled 4 m. W = 50 × 4 × cos 60° = **100 J**.',
          'On a force-displacement graph, the **area under the line** is the work.',
        ]},
        { q: 'When does a force do zero work?', n: [
          'When there is **no displacement** (holding a heavy box still, pushing on a wall).',
          'When the force is **perpendicular** to the displacement (cos 90° = 0): carrying a box across a level floor, or the normal force on a sliding object.',
          'Feeling tired does not mean work was done on the object.',
        ]},
        { q: 'When is work negative?', n: [
          'When the force points **opposite** to the displacement (θ = 180°). Friction and braking forces do negative work and take kinetic energy away.',
        ]},
      ],
      ixl: [
        ['Physics H.1', 'Calculate work'],
        ['Physics H.New', 'Calculate work from force-displacement graphs'],
      ],
    },
    {
      title: 'Kinetic Energy and the Work-Energy Theorem',
      kind: 'core',
      cues: [
        { q: 'What is kinetic energy and how do you calculate it?', n: [
          '**Kinetic energy** = energy of motion. **KE = ½·m·v²**. Units: J. It is a scalar and is never negative.',
          'Worked example: a 1000 kg car at 20 m/s has KE = ½ × 1000 × 20² = **200,000 J**.',
          'At 40 m/s it has ½ × 1000 × 40² = **800,000 J**. Double the speed → **four times** the kinetic energy.',
        ]},
        { q: 'What does the work-energy theorem say?', n: [
          '**W_net = ΔKE = KE_f − KE_i.** The net work done on an object equals its change in kinetic energy.',
          'Worked example: a 2 kg cart at rest is pushed with a net force of 10 N for 5 m. W_net = 50 J = ½ × 2 × v² → v = **7.1 m/s**.',
          'This is why braking distance is four times longer at double the speed: the brakes must remove four times the KE with the same force.',
        ]},
      ],
      ixl: [['Grade 8 J.2', 'Use tables and graphs to identify patterns about kinetic energy']],
    },
    {
      title: 'Potential Energy',
      kind: 'core',
      cues: [
        { q: 'What is gravitational potential energy and how do you calculate it?', n: [
          '**Gravitational potential energy** = energy stored because of height. **PE_g = m·g·h**.',
          'h is measured from a **reference level** you choose (usually the lowest point in the problem). Only changes in PE matter.',
          'Worked example: a 2 kg book on a shelf 5 m above the floor has PE_g = 2 × 9.8 × 5 = **98 J**.',
        ]},
        { q: 'What is elastic potential energy and how do you calculate it?', n: [
          '**Elastic potential energy** = energy stored in a stretched or compressed spring. **PE_s = ½·k·x²**, where k is the spring constant (N/m) and x is the stretch or compression (m).',
          'Hooke\'s law gives the spring force: **F = k·x**.',
          'Worked example: a spring with k = 200 N/m compressed 0.10 m stores ½ × 200 × 0.10² = **1 J**.',
        ]},
      ],
      ixl: [
        ['Grade 8 J.1', 'Identify changes in gravitational potential energy'],
        ['Physics K.1', "Hooke's law"],
      ],
    },
    {
      title: 'Conservation of Energy',
      kind: 'core',
      cues: [
        { q: 'What does conservation of mechanical energy say, and when can you use it?', n: [
          'Energy is never created or destroyed; it only changes form or moves between objects.',
          'With **no friction or air resistance**, mechanical energy stays the same: **KE_i + PE_i = KE_f + PE_f**.',
          'As an object falls, PE turns into KE. As it rises, KE turns back into PE.',
        ]},
        { q: 'A roller coaster car starts from rest at the top of a 20 m hill. Ignoring friction, how fast is it going at the bottom?', n: [
          'Top: KE = 0, PE = m·g·h. Bottom: PE = 0, KE = ½·m·v².',
          'm·g·h = ½·m·v² → the mass cancels → **v = √(2·g·h)**.',
          'v = √(2 × 9.8 × 20) = √392 = **19.8 m/s**.',
          'Sense check: the answer does not depend on the mass or on the shape of the track, only on the height.',
        ]},
        { q: 'A 2 kg block slides down from a height of 5 m and reaches the bottom at 8 m/s. How much energy became thermal?', n: [
          'Start: PE = 2 × 9.8 × 5 = **98 J**, KE = 0.',
          'End: KE = ½ × 2 × 8² = **64 J**, PE = 0.',
          'Missing mechanical energy: 98 − 64 = **34 J**. Friction converted it to thermal energy. The total energy is still 98 J.',
        ]},
      ],
      ixl: [
        ['Physics H.2', 'Conservation of mechanical energy'],
        ['Grade 8 J.3', 'Explore energy transformations: roller coaster ride'],
        ['Grade 8 J.4', 'Explore energy transformations: bike ride'],
      ],
    },
    {
      title: 'Power',
      kind: 'core',
      cues: [
        { q: 'What is power and how do you calculate it?', n: [
          '**Power** = the rate of doing work or transferring energy. **P = W ÷ t**. Units: **watts (W)**. 1 W = 1 J/s.',
          'For a constant force and speed, P = F·v.',
          'Worked example: a 600 N student climbs stairs 3 m high in 4 s. W = 600 × 3 = 1800 J. P = 1800 ÷ 4 = **450 W**.',
          'Doing the same work in less time takes more power, not more work.',
        ]},
      ],
      ixl: [['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units']],
      ixlNote: 'IXL Physics has no power skill. Use the Physics Classroom Concept Builders in the Work and Energy section.',
    },
    {
      title: 'Labs and Engineering Design',
      kind: 'lab',
      cues: [
        { q: 'In the ramp or pendulum energy lab, what are the variables and what should you find?', n: [
          'Procedure: release a cart or pendulum bob from a measured height and measure its speed at the lowest point with a photogate.',
          'Formulas: PE_top = m·g·h and KE_bottom = ½·m·v². Compare them.',
          '**Independent variable:** release height. **Dependent variable:** speed at the bottom. **Controlled:** the cart or bob, the track.',
          'Expected result: KE at the bottom is slightly less than PE at the top. The difference is the energy that became thermal.',
        ]},
        { q: 'What is an energy bar chart, and how do you use one?', n: [
          'A bar chart with one bar for each kind of energy (KE, PE_g, PE_s, thermal) at a chosen moment.',
          'Draw one chart for the start and one for the end. The **total height of the bars must be the same** in both.',
          'This is the model asked for in HS-PS3-2, and a spreadsheet version that calculates each bar is the computational model in HS-PS3-1.',
        ]},
        { q: 'In the energy-conversion design challenge, what counts as success?', n: [
          'Build a device that converts one form of energy into another (HS-PS3-3), for example a rubber-band or mousetrap car (elastic → kinetic) or a marble roller coaster (gravitational → kinetic).',
          'State the energy in and the useful energy out, test, and improve one feature at a time within the limits on materials and cost.',
        ]},
      ],
      ixl: [
        ['Physics A.2', 'Identify independent and dependent variables'],
        ['Physics A.4', 'Identify questions that can be investigated with a set of materials'],
        ['Physics B.4', 'Calculations with significant figures'],
      ],
    },
  ],
  tricks: [
    ['Work needs force AND displacement in the same line', 'Use to spot zero-work situations: holding still, or force at 90° to the motion.'],
    ['Double the speed, four times the kinetic energy', 'Use for any "what happens to KE" or braking-distance question.'],
    ['Energy before = energy after', 'Use to set up every conservation problem: list KE and PE at the start and at the end.'],
    ['Mass cancels: v = √(2gh)', 'Use for frictionless drops, ramps and pendulums starting from rest.'],
    ['"Missing" energy is thermal', 'Use when the final mechanical energy is less than the starting amount.'],
  ],
  summary: 'Work is how a force transfers energy: W = F·d·cos θ. Net work changes kinetic energy, and work against gravity or a spring is stored as potential energy. When friction is absent, kinetic plus potential energy stays constant, which gives the speed of a falling or sliding object from its height alone. When friction acts, the mechanical energy that seems to vanish has become thermal energy, and the total is still conserved. Power is how quickly the energy is transferred.',
  visuals: [
    { img: 'en-coaster.png', says: 'Roller coaster: potential energy is greatest at the top and kinetic energy is greatest at the bottom; the total stays the same.', rule: 'KE + PE = constant' },
    { img: 'en-bars.png', says: 'Energy bar charts for a block sliding down a rough ramp: the bars change, but their total height is the same.', rule: 'PE_i = KE_f + thermal' },
    { img: 'en-fd.png', says: 'Force-displacement graph: the shaded area is the work done by the force.', rule: 'area = W = F·d' },
    { img: 'en-work.png', says: 'Only the part of the force along the motion does work; a force at 90° to the motion does none.', rule: 'W = F·d·cos θ' },
  ],
  noIxl: 'Power, the work-energy theorem, energy bar charts and elastic potential energy calculations are covered only by physicsclassroom.com Concept Builders (Work and Energy section).',
  objectives: [
    ['E1', 'Calculate work, including zero and negative work and force-displacement graphs.', 'Quiz Q1, Q2, Q9; practice problem 1'],
    ['E2', 'Calculate kinetic and potential energy and apply the work-energy theorem.', 'Quiz Q3; practice problems 2–3'],
    ['E3', 'Model energy in a system with bar charts and a spreadsheet (HS-PS3-1, HS-PS3-2).', 'Energy bar charts; spreadsheet model checked against lab data'],
    ['E4', 'Use conservation of energy with and without friction.', 'Quiz Q4–Q7, Q10; ramp lab; practice problem 4'],
    ['E5', 'Calculate power.', 'Quiz Q8; practice problem 5'],
    ['E6', 'Design, build and refine an energy-conversion device (HS-PS3-3).', 'Design report scored with the engineering rubric'],
  ],
  resources: [
    ['The Physics Classroom: Work, Energy, and Power tutorial', 'https://www.physicsclassroom.com/class/energy', 'Readings on work, energy forms, conservation and bar charts.'],
    ['PhET: Energy Skate Park: Basics', 'https://phet.colorado.edu/en/simulations/energy-skate-park-basics', 'Live energy bar charts for a skater on a track, with and without friction.'],
    ['OpenStax Physics (high school), Ch. 9', 'https://openstax.org/details/books/physics', 'Free textbook: Work, Energy, and Simple Machines.'],
    ['Khan Academy: Physics library', 'https://www.khanacademy.org/science/physics', 'Videos and exercises on work and energy.'],
    ['IXL Physics, section H', 'https://www.ixl.com/science/physics', 'Skill practice; goal is SmartScore 80+.'],
  ],
  practice: [
    ['A 200 N force pushes a crate 6 m along the floor in the direction of the force. How much work is done?', 'W = 200 × 6 = 1200 J.'],
    ['Find the kinetic energy of a 0.145 kg baseball moving at 40 m/s.', 'KE = ½ × 0.145 × 40² = 116 J.'],
    ['How much gravitational potential energy does a 55 kg diver have on a 10 m platform, relative to the water?', 'PE = 55 × 9.8 × 10 = 5390 J.'],
    ['A skier starts from rest at the top of a 45 m high frictionless slope. Find the speed at the bottom.', 'v = √(2 × 9.8 × 45) = 29.7 m/s.'],
    ['A motor lifts a 500 N load 12 m in 8 s. What is its power output?', 'P = 500 × 12 ÷ 8 = 750 W.'],
  ],
  applications: [
    'Roller coasters: the first hill sets the energy budget for the whole ride.',
    'Hydroelectric dams: gravitational potential energy of water becomes electrical energy.',
    'Regenerative braking in electric and hybrid cars, which recovers kinetic energy instead of turning it into heat.',
    'Braking distance: four times the kinetic energy at double the speed.',
    'Food Calories and exercise machines that report power in watts.',
  ],
  quiz: [
    { q: 'A weightlifter holds a 1000 N barbell motionless above their head for 5 s. How much work do they do on the barbell during that time?', c: ['5000 J', '1000 J', '200 J', '0 J'], a: 3, why: 'Work needs displacement. The barbell does not move, so W = F·d = 0, however tiring it is.', miss: 'Equating effort with work.' },
    { q: 'A waiter carries a tray across a level room at constant velocity. How much work does the upward force of the waiter\'s hand do on the tray?', c: ['Zero, because the force is perpendicular to the motion', 'Force × distance walked', 'It depends on the walking speed', 'Negative work'], a: 0, why: 'The force is vertical and the displacement is horizontal, so θ = 90° and cos 90° = 0.', miss: 'Multiplying force by distance without checking direction.' },
    { q: 'A car doubles its speed. Its kinetic energy is now', c: ['the same', 'twice as large', 'four times as large', 'eight times as large'], a: 2, why: 'KE = ½·m·v². Doubling v multiplies v² by 4.', miss: 'Treating KE as proportional to speed.' },
    { q: 'Two identical balls start from rest at the same height. One slides down a steep frictionless ramp, the other down a long gentle frictionless ramp. At the bottom,', c: ['the ball on the steep ramp is faster', 'the ball on the gentle ramp is faster', 'they have the same speed', 'it depends on the ramp length'], a: 2, why: 'Both lose the same height, so the same PE becomes KE. The speed depends only on the height: v = √(2gh). The steep ramp only gets there sooner.', miss: 'Confusing time to reach the bottom with final speed.' },
    { q: 'A heavy sled and a light sled start from rest at the top of the same frictionless hill. At the bottom,', c: ['the heavy sled is faster', 'the light sled is faster', 'they have the same speed', 'the heavy sled has less kinetic energy'], a: 2, why: 'm·g·h = ½·m·v²: the mass cancels. The heavy sled has more kinetic energy but the same speed.', miss: 'Thinking more mass means more speed.' },
    { q: 'A pendulum swings back and forth. At its highest point it has', c: ['maximum kinetic energy and zero potential energy', 'maximum potential energy and zero kinetic energy', 'equal kinetic and potential energy', 'no energy'], a: 1, why: 'At the highest point it stops for an instant (KE = 0) and is at its greatest height (PE is greatest).', miss: 'Swapping where KE and PE are greatest.' },
    { q: 'A box slides across a rough floor and comes to rest. What happened to its kinetic energy?', c: ['It was destroyed', 'It became thermal energy in the box and floor', 'It became potential energy', 'It is still in the box as kinetic energy'], a: 1, why: 'Energy is conserved. Friction converts kinetic energy into thermal energy, which is why the surfaces warm slightly.', miss: 'Thinking energy is used up.' },
    { q: 'Two students with the same weight climb the same stairs. Ana takes 5 s and Ben takes 10 s. Which statement is correct?', c: ['Ana does more work', 'Ben does more work', 'They do the same work, and Ana has twice the power', 'They do the same work and have the same power'], a: 2, why: 'Work = weight × height is the same for both. Power = work ÷ time, so half the time means twice the power.', miss: 'Confusing work with power.' },
    { q: 'A satellite moves in a circular orbit at constant speed. How much work does gravity do on it during one orbit?', c: ['A large positive amount', 'A large negative amount', 'Zero', 'It depends on the satellite\'s mass'], a: 2, why: 'Gravity points toward the center, always perpendicular to the motion, so it does no work. That is why the speed stays constant.', miss: 'Assuming any force on a moving object does work.' },
    { q: 'A ball is thrown straight up. Ignoring air resistance, at half of its maximum height its kinetic energy is', c: ['zero', 'one-quarter of its starting kinetic energy', 'half of its starting kinetic energy', 'equal to its starting kinetic energy'], a: 2, why: 'At half the maximum height, half of the starting KE has become PE. The speed there is not half; it is the starting speed divided by √2.', miss: 'Assuming speed and energy fall off in the same way.' },
  ],
};
