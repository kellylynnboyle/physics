module.exports = {
  id: 'energy',
  dir: '05-work-and-energy',
  num: 5,
  title: 'Work and Energy',
  subtitle: 'Physics | Semester 1, Unit 5 | Work, kinetic and potential energy, conservation of energy, power',
  weeks: 'Weeks 15–17',
  essentialQuestion: 'How does energy move and change form in a system, and how can we keep track of all of it?',
  ngss: [
    ['HS-PS3-1', 'Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known.'],
    ['HS-PS3-2', 'Develop and use models to illustrate that energy at the macroscopic scale can be accounted for as a combination of energy associated with the motions of particles (objects) and energy associated with the relative positions of particles (objects).'],
    ['HS-PS3-3', 'Design, build, and refine a device that works within given constraints to convert one form of energy into another form of energy.'],
  ],
  targets: [
    'I can calculate work, including when the force is at an angle, and say when work is zero or negative.',
    'I can calculate kinetic energy and use the work-energy theorem.',
    'I can calculate gravitational and elastic potential energy.',
    'I can use conservation of energy to find speeds and heights, with and without friction.',
    'I can calculate power and tell it apart from work.',
  ],
  keyConcepts: [
    ['Work', 'Energy transferred by a force acting through a displacement: W = Fd cos θ, in joules (J).'],
    ['Kinetic energy', 'Energy of motion: KE = ½mv².'],
    ['Work-energy theorem', 'The net work done on an object equals its change in kinetic energy: W_net = ΔKE.'],
    ['Gravitational potential energy', 'Energy of position in a gravitational field: PE = mgh, measured from a chosen zero level.'],
    ['Elastic potential energy', 'Energy stored in a stretched or compressed spring: PE = ½kx².'],
    ['Conservation of energy', 'Energy is never created or destroyed. It is transferred between objects or transformed between forms.'],
    ['Power', 'The rate of doing work: P = W/t, in watts (W).'],
  ],
  sections: [
    {
      title: '1. Work',
      ixl: [['Physics H.1', 'Calculate work'], ['Physics H (New!)', 'Calculate work from force-displacement graphs']],
      rows: [
        { cue: 'How do you calculate work, and what are its units?', notes: [
          '**W = Fd cos θ**, where θ is the angle between the force and the displacement. The unit is the **joule**: 1 J = 1 N·m.',
          'Only the part of the force **along the motion** does work. On a force-displacement graph, work is the **area under the line**.',
        ]},
        { cue: 'A sled is pulled 10 m with a 50 N rope angled 37° above the ground. How much work does the rope do?', notes: [
          'W = Fd cos θ = 50 × 10 × cos 37° = 500 × 0.80 = **400 J**.',
          'Sense check: less than 500 J, because part of the pull is upward and does no work.',
        ]},
        { cue: 'When is the work done by a force zero or negative?', notes: [
          '**Zero** when there is no displacement (holding a box still) or when the force is perpendicular to the motion (carrying a box level across a room; θ = 90°).',
          '**Negative** when the force points opposite to the motion (θ = 180°). Friction does negative work and removes kinetic energy.',
        ]},
      ],
    },
    {
      title: '2. Kinetic Energy and the Work-Energy Theorem',
      ixl: [['Physics H.1', 'Calculate work']],
      rows: [
        { cue: 'How do you calculate kinetic energy?', notes: [
          '**KE = ½mv²**, in joules. It depends on speed **squared**: double the speed and KE is four times as large.',
          'Worked example: a 1000 kg car at 20 m/s has KE = ½(1000)(20)² = **200,000 J**. At 40 m/s it has 800,000 J.',
        ]},
        { cue: 'What does the work-energy theorem say?', notes: [
          '**W_net = ΔKE = KE_final − KE_initial.** Net work on an object changes its kinetic energy.',
          'Worked example: brakes apply 8000 N to stop the 1000 kg car from 20 m/s. Work needed = −200,000 J, so d = 200,000 ÷ 8000 = **25 m**. At 40 m/s the distance would be 100 m.',
        ]},
      ],
    },
    {
      title: '3. Potential Energy',
      ixl: [['Physics H.2', 'Conservation of mechanical energy'], ['Physics K.1', "Hooke's law"]],
      rows: [
        { cue: 'How do you calculate gravitational potential energy?', notes: [
          '**PE = mgh**, where h is the height above a **zero level you choose** (floor, table, ground). Only changes in PE matter.',
          'Worked example: a 2.0 kg book on a shelf 1.5 m above the floor has PE = 2.0 × 9.8 × 1.5 = **29.4 J** relative to the floor.',
        ]},
        { cue: 'How do you calculate the energy stored in a spring?', notes: [
          '**PE = ½kx²**, where k is the spring constant (N/m) and x is the stretch or compression from the relaxed length.',
          'Worked example: a spring with k = 200 N/m compressed 0.10 m stores ½(200)(0.10)² = **1.0 J**.',
        ]},
      ],
    },
    {
      title: '4. Conservation of Energy',
      ixl: [['Physics H.2', 'Conservation of mechanical energy']],
      rows: [
        { cue: 'What does conservation of mechanical energy say?', notes: [
          'With no friction or air resistance, **KE + PE stays constant**: KE₁ + PE₁ = KE₂ + PE₂. Energy changes form between potential and kinetic.',
        ]},
        { cue: 'A roller-coaster car starts from rest at the top of a 20 m hill. Ignoring friction, how fast is it going at the bottom?', notes: [
          'Top: all PE (mgh). Bottom: all KE (½mv²). mgh = ½mv², and the **mass cancels**.',
          'v = √(2gh) = √(2 × 9.8 × 20) = √392 = **19.8 m/s**. The shape of the track and the mass of the car do not matter, only the height.',
        ]},
        { cue: 'What happens to the energy when there is friction?', notes: [
          'It is not destroyed. Friction **transforms** mechanical energy into **thermal energy**. Total energy is still conserved.',
          'Worked example: a 50 kg skater starts from rest on a 5.0 m hill and reaches the bottom at 8.0 m/s. PE at top = 50 × 9.8 × 5.0 = 2450 J. KE at bottom = ½(50)(8.0)² = 1600 J. **850 J** became thermal energy.',
        ]},
        { cue: 'How do you show energy with a bar chart?', notes: [
          'Draw a bar for each form (KE, PE_grav, PE_spring, thermal) at the start and at the end. **The total height of the bars must be the same** unless work is done on the system from outside.',
        ]},
      ],
    },
    {
      title: '5. Power',
      ixl: [['Physics H.1', 'Calculate work']],
      rows: [
        { cue: 'What is power, and how is it different from work?', notes: [
          '**Power is the rate of doing work: P = W/t**, in **watts** (1 W = 1 J/s). Also P = Fv for a constant force and speed.',
          'Work is how much energy is transferred. Power is how fast. Doing the same job faster takes the same work but more power.',
        ]},
        { cue: 'A 60 kg student climbs a 3.0 m staircase in 4.0 s. How much work is done against gravity, and what is the power?', notes: [
          'W = mgh = 60 × 9.8 × 3.0 = **1764 J**.',
          'P = W/t = 1764 ÷ 4.0 = **441 W**. Climbing in 8.0 s takes the same 1764 J but only 220 W.',
        ]},
      ],
    },
    {
      title: '6. Labs and Measurement',
      ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics A.3', 'Identify the experimental question'], ['Physics B.4', 'Calculations with significant figures']],
      rows: [
        { cue: 'In the ramp energy lab, what do you compare?', notes: [
          'Release a cart from height h and measure its speed at the bottom. Compare **PE at the top (mgh)** with **KE at the bottom (½mv²)**.',
          '**Independent variable:** release height. **Dependent variable:** speed at the bottom. The gap between PE and KE is the energy transformed to thermal energy by friction.',
        ]},
        { cue: 'In the energy model task (HS-PS3-1), what does the spreadsheet calculate?', notes: [
          'For each position of a skater or pendulum, the spreadsheet computes PE = mgh, then KE = total energy − PE − thermal, then v = √(2KE/m).',
          'Check the model against PhET Energy Skate Park or lab data. In the design task (HS-PS3-3), build a device that converts one form of energy into another and measure how much is transferred.',
        ]},
      ],
    },
  ],
  memoryTricks: [
    '**No distance, no work.** A force must move the object along the force\'s direction.',
    '**Speed squared:** double the speed, four times the kinetic energy and braking distance.',
    '**Height sets speed:** v = √(2gh), and mass cancels.',
    '**Energy bar charts (LOL diagrams):** the bars before and after must add to the same total.',
  ],
  mnemonicUse: [
    ['No distance, no work', 'Use on "is work done?" questions (holding a weight, pushing a wall).'],
    ['Energy bar charts (LOL diagrams)', 'Use to set up every conservation problem before writing an equation.'],
    ['Height sets speed (mass cancels)', 'Use on frictionless ramp, slide, pendulum, and roller-coaster questions.'],
    ['Work is how much, power is how fast', 'Use when a question compares doing the same job in different times.'],
  ],
  summary: 'Work is the transfer of energy by a force acting through a distance. Doing net work on an object changes its kinetic energy, and lifting or compressing stores potential energy. In a system without friction, kinetic plus potential energy stays constant, so height can be traded for speed and back. With friction, the "missing" mechanical energy has become thermal energy, and the total is still conserved. Power measures how quickly energy is transferred.',
  visuals: [
    { img: 'en-1.png', caption: 'Force-displacement graph: the shaded area is the work done by the force.', rule: 'W = area = Fd' },
    { img: 'en-2.png', caption: 'Pulling at an angle: only the component of the force along the motion does work.', rule: 'W = Fd cos θ' },
    { img: 'en-3.png', caption: 'Energy bar charts for a frictionless roller coaster: PE turns into KE, and the total stays the same.', rule: 'KE + PE = constant' },
    { img: 'en-4.png', caption: 'Energy bar chart with friction: some energy ends up as thermal energy, and the bars still add to the same total.', rule: 'PE₁ = KE₂ + E_thermal' },
  ],
  noIxl: 'Kinetic energy, the work-energy theorem, energy bar charts, and power have no dedicated IXL Physics skill. Use The Physics Classroom Concept Builders: Work and Energy. Note: "Calculate work from force-displacement graphs" is listed as a new, unnumbered skill in IXL Physics section H.',
  resources: [
    ['The Physics Classroom: Work, Energy, and Power tutorial', 'https://www.physicsclassroom.com/class/energy', 'Lessons on work, energy forms, conservation, and power.'],
    ['PhET: Energy Skate Park', 'https://phet.colorado.edu/en/simulations/energy-skate-park', 'Live energy bar charts as a skater moves; friction can be switched on and off.'],
    ['Khan Academy: Work and energy', 'https://www.khanacademy.org/science/physics/work-and-energy', 'Videos and practice on work, kinetic and potential energy, and conservation.'],
    ['OpenStax High School Physics, Chapter 9', 'https://openstax.org/details/books/physics', 'Free textbook chapter on work, energy, and simple machines.'],
    ['IXL Physics section H', 'https://www.ixl.com/science/physics', 'Skill practice. Goal: SmartScore 80+ on all three section H skills.'],
  ],
  practice: [
    ['A 30 N force pushes a box 6.0 m in the direction of the force. How much work is done?', 'W = 180 J.'],
    ['Find the kinetic energy of a 0.145 kg baseball moving at 40 m/s.', 'KE = ½(0.145)(40)² = 116 J.'],
    ['A 3.0 kg flowerpot sits on a ledge 12 m above the ground. Find its potential energy, then its speed just before it hits the ground if it falls.', 'PE = 353 J; v = √(2 × 9.8 × 12) = 15.3 m/s.'],
    ['A pendulum bob is released from 0.45 m above its lowest point. How fast is it moving at the bottom?', 'v = √(2 × 9.8 × 0.45) = 2.97 m/s.'],
    ['A 40 kg child slides down a 3.0 m high slide and reaches the bottom at 5.0 m/s. How much energy became thermal energy?', 'PE = 1176 J; KE = 500 J; thermal = 676 J.'],
    ['A motor lifts a 200 kg load 15 m in 30 s. Find the work done and the power.', 'W = 29,400 J; P = 980 W.'],
  ],
  realWorld: [
    'Roller coasters: the first hill is the tallest because the ride only loses mechanical energy after the lift.',
    'Regenerative braking: electric cars turn kinetic energy back into stored electrical energy instead of thermal energy in the brakes.',
    'Hydroelectric dams and pumped storage: gravitational potential energy of water becomes electrical energy.',
    'Earth science link: an earthquake releases elastic potential energy stored in rock; each step in magnitude is about 32 times more energy.',
  ],
  assessment: [
    'Quiz: 80% or higher on the Unit 5 interactive quiz.',
    'Model (HS-PS3-1): spreadsheet that calculates KE, PE, and speed at five or more positions and agrees with the simulation or lab data.',
    'Design task (HS-PS3-3): energy-conversion device with a labeled energy flow diagram and one documented refinement.',
    'Unit test: work at an angle, a conservation problem without friction, one with friction, an energy bar chart, and a power problem.',
  ],
  quiz: [
    { q: 'A weightlifter holds a 100 kg barbell motionless above his head for 10 s. How much work does he do on the barbell during those 10 s?',
      choices: ['9800 J', '980 J', '0 J', '98,000 J'], a: 2,
      why: 'Work requires displacement in the direction of the force. The barbell does not move, so W = Fd = 0, even though his muscles are using energy.',
      trap: 'Equating effort or tiredness with physics work.', review: 1 },
    { q: 'A student carries a box across a level room at constant velocity. How much work does the upward force from her arms do on the box?',
      choices: ['Zero, because the force is perpendicular to the motion', 'Force × distance walked', 'Weight × distance walked', 'It depends on how fast she walks'], a: 0,
      why: 'The force is up and the displacement is horizontal, so θ = 90° and cos 90° = 0. The force does no work on the box.',
      trap: 'Multiplying force by distance without checking the angle between them.', review: 1 },
    { q: 'A car increases its speed from 30 mi/h to 60 mi/h. Its kinetic energy becomes…',
      choices: ['twice as large', 'three times as large', 'four times as large', 'the same'], a: 2,
      why: 'KE = ½mv². Doubling v multiplies KE by 2² = 4. That is also why braking distance is four times longer.',
      trap: 'Treating kinetic energy as proportional to speed.', review: 2 },
    { q: 'Two frictionless slides start at the same height. One is steep and straight; the other is long and gently curved. A child slides down each from rest. At the bottom, the child\'s speed is…',
      choices: ['greater on the steep slide', 'greater on the long slide', 'the same on both', 'impossible to compare without the mass'], a: 2,
      why: 'Without friction, mgh = ½mv², so v = √(2gh). Speed depends only on the height dropped, not on the path or the mass. (The steep slide takes less time, but the final speed is equal.)',
      trap: 'Mixing up acceleration or travel time with final speed.', review: 4 },
    { q: 'An empty roller-coaster car and a fully loaded one start from rest at the top of the same frictionless hill. At the bottom…',
      choices: ['the loaded car is faster', 'the empty car is faster', 'they have the same speed', 'they have the same kinetic energy'], a: 2,
      why: 'Mass cancels in mgh = ½mv², so both reach v = √(2gh). The loaded car has more kinetic energy, but the same speed.',
      trap: 'Assuming more potential energy means more speed.', review: 4 },
    { q: 'A sliding box comes to rest because of friction. What happened to its kinetic energy?',
      choices: ['It was destroyed', 'It was transformed into thermal energy', 'It turned into potential energy', 'It turned into momentum'], a: 1,
      why: 'Energy is never destroyed. Friction transforms kinetic energy into thermal energy, warming the box and the floor slightly.',
      trap: 'Saying energy is "lost" or "used up."', review: 4 },
    { q: 'Two students of equal mass climb the same staircase. Ana takes 5 s and Ben takes 10 s. Compare the work done against gravity and the power.',
      choices: ['Ana does more work and has more power', 'Same work; Ana has more power', 'Same work and same power', 'Ben does more work; same power'], a: 1,
      why: 'Work against gravity is mgh, the same for both. Power is work ÷ time, so Ana, who takes half the time, has twice the power.',
      trap: 'Thinking that going faster means doing more work.', review: 5 },
    { q: 'A ball is thrown straight up at speed v. When it reaches half of its maximum height, its speed is about…',
      choices: ['0.50 v', '0.71 v', '0.25 v', 'v'], a: 1,
      why: 'At half the maximum height, half of the starting kinetic energy has become potential energy, so KE is half. Since KE depends on v², the speed is v ÷ √2, about 0.71 v.',
      trap: 'Assuming half the height means half the speed.', review: 4 },
  ],
};
