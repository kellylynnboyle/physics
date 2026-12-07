module.exports = {
  num: 5, slug: '05-work-and-energy', title: 'Work and Energy', pacing: 'Weeks 15–18',
  subtitle: '11th Grade Physics | Semester 1, Unit 5 | Work, kinetic and potential energy, conservation of energy, power',
  eq: 'How is energy transferred and transformed, and why is the total never lost?',
  ngss: [
    ['HS-PS3-1', 'Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known.'],
    ['HS-PS3-2', 'Develop and use models to illustrate that energy at the macroscopic scale can be accounted for as a combination of energy associated with the motions of particles (objects) and energy associated with the relative positions of particles (objects).'],
    ['HS-PS3-3', 'Design, build, and refine a device that works within given constraints to convert one form of energy into another form of energy.'],
  ],
  objectives: [
    ['E1', 'Calculate the work done by a force, including forces at an angle, and recognize when work is zero or negative.'],
    ['E2', 'Calculate kinetic energy and apply the work-energy theorem (Wnet = ΔKE).'],
    ['E3', 'Calculate gravitational and elastic potential energy.'],
    ['E4', 'Apply conservation of mechanical energy to find speed or height, and account for energy transformed by friction.'],
    ['E5', 'Calculate power and distinguish it from work.'],
    ['E6', 'Model energy transfers with bar charts or a spreadsheet, and design and refine an energy-conversion device.'],
  ],
  concepts: [
    ['Work', 'Energy transferred by a force acting through a displacement: W = F·d·cos θ, in joules (J).'],
    ['Kinetic energy', 'Energy of motion: KE = ½·m·v².'],
    ['Gravitational potential energy', 'Energy stored by height: PE = m·g·h, measured from a chosen zero level.'],
    ['Elastic potential energy', 'Energy stored in a stretched or compressed spring: PE = ½·k·x².'],
    ['Work-energy theorem', 'The net work on an object equals its change in kinetic energy.'],
    ['Conservation of energy', 'Energy is never created or destroyed; it is transferred between objects or transformed between forms.'],
    ['Mechanical energy', 'KE + PE. It stays constant when only gravity and springs do work.'],
    ['Power', 'The rate of doing work: P = W ÷ t, in watts (W).'],
  ],
  sections: [
    { title: 'Work', group: 'core', rows: [
      ['What is work, and how is it calculated?', [
        '**Work** is energy transferred when a force moves an object through a displacement.',
        '**W = F·d·cos θ**, where θ is the angle between the force and the displacement. Units: **joules (J)**; 1 J = 1 N·m.',
        'Only the part of the force along the direction of motion does work. On a force-displacement graph, work is the **area under the line**.',
        '**Worked example:** A sled is pulled 4.0 m with a 50 N force at 60° above horizontal. W = 50 × 4.0 × cos 60° = **100 J**.']],
      ['When is the work done by a force zero?', [
        'When there is **no displacement**: pushing on a wall, or holding a heavy box still.',
        'When the force is **perpendicular to the motion** (cos 90° = 0): carrying a box horizontally at constant speed, or the normal force on a sliding object.']],
      ['When is work negative?', [
        'When the force points **opposite to the displacement** (cos 180° = −1). Negative work removes energy from the object.',
        'Example: friction on a sliding box, or brakes on a car.']],
    ], ixl: [['Physics H.1', 'Calculate work'], ['Physics H (new)', 'Calculate work from force-displacement graphs']] },
    { title: 'Kinetic Energy and the Work-Energy Theorem', group: 'core', rows: [
      ['What is kinetic energy?', [
        '**Kinetic energy** is the energy of motion: **KE = ½·m·v²**. Units: joules.',
        'It depends on the **square** of speed. Double the speed and the kinetic energy is four times as large.',
        '**Worked example:** A 1000 kg car at 20 m/s has KE = ½ × 1000 × 20² = **200,000 J**.']],
      ['What does the work-energy theorem say?', [
        'The **net work** done on an object equals its **change in kinetic energy**: **Wnet = ΔKE = KEf − KEi**.',
        'Positive net work speeds an object up; negative net work slows it down.']],
      ['A 1000 kg car moving at 20 m/s brakes with an 8000 N force. How far does it travel before stopping? What if it starts at 40 m/s?', [
        'The brakes must remove all 200,000 J: F·d = 200,000, so d = 200,000 ÷ 8000 = **25 m**.',
        'At 40 m/s, KE = ½ × 1000 × 40² = 800,000 J, so d = 800,000 ÷ 8000 = **100 m**.',
        'Doubling the speed makes the stopping distance four times as long.']],
    ], ixl: [['Grade 8 J.2', 'Use tables and graphs to identify patterns about kinetic energy']] },
    { title: 'Potential Energy', group: 'core', rows: [
      ['What is gravitational potential energy?', [
        'Energy stored because of an object\'s height: **PE = m·g·h**.',
        'Height is measured from a zero level you choose (the floor, the table top, the lowest point of a swing). Only **changes** in PE matter.',
        '**Worked example:** A 2.0 kg book lifted 1.5 m gains PE = 2.0 × 9.8 × 1.5 = **29.4 J**. That is also the work done to lift it.']],
      ['What is elastic potential energy?', [
        'Energy stored in a stretched or compressed spring: **PE = ½·k·x²**, where k is the spring constant (N/m) and x is the stretch or compression (m).',
        'The spring force follows Hooke\'s law: F = k·x.',
        '**Worked example:** A spring with k = 200 N/m compressed 0.10 m stores ½ × 200 × 0.10² = **1.0 J**.']],
    ], ixl: [['Grade 8 J.1', 'Identify changes in gravitational potential energy'], ['Physics K.1', "Hooke's law"]] },
    { title: 'Conservation of Energy', group: 'core', rows: [
      ['What does the law of conservation of energy say?', [
        'Energy cannot be created or destroyed. It can only be **transferred** between objects or **transformed** from one form to another.',
        '**Mechanical energy** = KE + PE. When only gravity or springs do work (no friction or air resistance), mechanical energy is conserved: **KEi + PEi = KEf + PEf**.']],
      ['A roller coaster car starts from rest at the top of a 20 m hill. How fast is it moving at the bottom? (Ignore friction.)', [
        'Top: all PE. Bottom: all KE. So m·g·h = ½·m·v².',
        'Mass cancels: v = √(2·g·h) = √(2 × 9.8 × 20) = √392 = **19.8 m/s**.',
        'The answer does not depend on the mass of the car or the shape of the track, only on the height dropped.']],
      ['Where does the energy go when friction acts?', [
        'Friction does negative work and transforms mechanical energy into **thermal energy** (the surfaces warm up). The energy is not destroyed.',
        '**Worked example:** A 2.0 kg block starts from rest 5.0 m above the ground and reaches the bottom of a ramp at 8.0 m/s. PE at top = 2.0 × 9.8 × 5.0 = 98 J. KE at bottom = ½ × 2.0 × 8.0² = 64 J. Thermal energy produced = 98 − 64 = **34 J**.']],
      ['How does an energy bar chart show conservation?', [
        'Draw a bar for each form of energy (KE, PE, thermal) at each position.',
        'The bars change height from position to position, but the **total height stays the same**.']],
    ], ixl: [['Physics H.2', 'Conservation of mechanical energy'], ['Grade 8 J.3', 'Explore energy transformations: roller coaster ride'], ['Grade 8 J.4', 'Explore energy transformations: bike ride']] },
    { title: 'Power', group: 'core', rows: [
      ['What is power, and how is it different from work?', [
        '**Power** is the rate at which work is done: **P = W ÷ t**. Units: **watts (W)**; 1 W = 1 J/s. Also P = F·v at constant velocity.',
        'Doing the same work in less time takes more power, but it is the same amount of work.']],
      ['A 600 N student climbs a 3.0 m staircase in 4.0 s. How much work is done against gravity, and what is the power?', [
        'W = F·d = 600 × 3.0 = **1800 J** (the force lifts the student\'s weight through the vertical height).',
        'P = W ÷ t = 1800 ÷ 4.0 = **450 W**.',
        'Climbing in 2.0 s would still be 1800 J of work, but 900 W of power.']],
    ], ixlNote: 'No IXL Physics skill covers power. Use The Physics Classroom tutorial (Work, Energy, and Power) and its Concept Builders.' },
    { title: 'Labs, Measurement, and Engineering Design', group: 'lab', rows: [
      ['In a cart-on-a-ramp energy lab, what are the variables and formulas?', [
        '**Independent variable:** release height. **Dependent variable:** speed at the bottom (photogate or motion sensor). **Controlled:** same cart and ramp.',
        'Compare PE at the top (m·g·h) with KE at the bottom (½·m·v²).',
        'Efficiency = KE at bottom ÷ PE at top × 100. The "missing" energy became thermal energy through friction.']],
      ['How do you model a system\'s energy with a spreadsheet or bar chart?', [
        'List each component and its energy at each position (PE = m·g·h, KE = ½·m·v²), and any energy flowing in or out.',
        'Use total energy in = total energy out to solve for the one unknown. This is the computational model in standard HS-PS3-1.',
        'For the design challenge (roller coaster, Rube Goldberg device, or wind turbine), state the criteria and constraints, build, measure output for a given input, and refine (HS-PS3-3).']],
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics B.4', 'Calculations with significant figures'], ['Grade 8 C.1', 'Identify parts of the engineering-design process'], ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units']] },
  ],
  tricks: [
    ['Work = force × distance in the direction of the force. No displacement, no work.', 'Deciding whether work is done at all.'],
    ['KE = ½·m·v²: double the speed, four times the energy.', 'Speed comparisons and stopping-distance questions.'],
    ['PE = m·g·h: only the vertical height matters, not the path.', 'Ramps, hills, and pendulums.'],
    ['Energy before = energy after (include thermal energy when there is friction).', 'Every conservation problem.'],
    ['Power = work ÷ time: same work, less time, more power.', 'Comparing people or machines doing the same job.'],
  ],
  summary: 'Work is the transfer of energy by a force acting through a distance. Work done on an object changes its kinetic energy, and work done against gravity or a spring is stored as potential energy. In any process the total energy stays the same: it only moves between objects or changes form, with friction turning mechanical energy into thermal energy. Conservation of energy lets you find a speed or a height without knowing the details of the path, and power tells how quickly the energy is transferred.',
  visuals: [
    ['e-bars.png', 'Energy bar charts for a coaster at the top, halfway down, and at the bottom of a frictionless hill.', 'KE + PE = constant'],
    ['e-fd.png', 'Force-displacement graph for a constant 20 N force acting over 5.0 m.', 'Work = area under the line = F·d = 100 J'],
    ['e-hill.png', 'Position on a frictionless hill: energy changes form but the total stays the same.', 'm·g·h (top) = ½·m·v² (bottom)'],
    ['e-angle.png', 'Force at an angle: only the component along the displacement does work.', 'W = F·d·cos θ'],
  ],
  noIxl: 'Work-energy theorem, power, energy bar charts, and elastic potential energy calculations.',
  resources: [
    ['The Physics Classroom: Work, Energy, and Power tutorial', 'https://www.physicsclassroom.com/class/energy', 'Lessons on work, energy forms, the work-energy relationship, and power.'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Concept checks on work, energy bar charts, and conservation.'],
    ['PhET: Energy Skate Park', 'https://phet.colorado.edu/en/simulations/energy-skate-park', 'Live energy bar charts as a skater moves on a track, with adjustable friction.'],
    ['Khan Academy: High school physics', 'https://www.khanacademy.org/science/highschool-physics', 'Video lessons and practice on work and energy.'],
    ['OpenStax Physics (free textbook)', 'https://openstax.org/details/books/physics', 'Chapter 9 covers work, energy, and simple machines.'],
    ['IXL Physics', 'https://www.ixl.com/science/physics', 'Section H (work, energy, and power); aim for SmartScore 80+.'],
  ],
  practice: [
    ['A worker pushes a crate 12 m across a floor with an 80 N horizontal force. How much work is done?', 'W = 80 × 12 = 960 J.'],
    ['How much work is needed to lift a 15 kg box 2.0 m at constant speed? How much gravitational potential energy does the box gain?', 'W = m·g·h = 15 × 9.8 × 2.0 = 294 J. It gains 294 J of potential energy.'],
    ['A 0.50 kg ball is dropped from 10 m. Ignoring air resistance, how fast is it moving just before it hits the ground?', 'v = √(2·g·h) = √(2 × 9.8 × 10) = √196 = 14 m/s.'],
    ['A 1500 kg car is moving at 30 m/s. Find its kinetic energy and the distance needed to stop with a 9000 N braking force.', 'KE = ½ × 1500 × 30² = 675,000 J. d = 675,000 ÷ 9000 = 75 m.'],
    ['A 60 kg skier starts from rest at the top of a 25 m high slope and reaches the bottom at 18 m/s. How much energy was transformed to thermal energy by friction?', 'PE at top = 60 × 9.8 × 25 = 14,700 J. KE at bottom = ½ × 60 × 18² = 9720 J. Thermal energy = 14,700 − 9720 = 4980 J.'],
    ['A motor lifts a 200 kg load 10 m in 8.0 s. Find the work done and the power.', 'W = 200 × 9.8 × 10 = 19,600 J. P = 19,600 ÷ 8.0 = 2450 W.'],
  ],
  realWorld: [
    'Roller coasters: the first hill is the tallest because the car can never regain more energy than it started with.',
    'Hydroelectric dams: gravitational potential energy of water becomes kinetic energy, then electrical energy.',
    'Hybrid and electric cars: regenerative braking turns kinetic energy back into stored energy instead of heat.',
    'Speed limits and stopping distance: kinetic energy grows with the square of speed.',
    'Appliance power ratings and electric bills: watts measure how fast energy is used; kilowatt-hours measure how much.',
  ],
  quiz: [
    { q: 'A weightlifter holds a 100 N barbell motionless above their head for 10 s. How much work is done on the barbell during that time?', c: ['0 J', '1000 J', '100 J', '10 J'], trap: 'It takes effort, so students think work is being done.', why: 'Work requires displacement. The barbell does not move, so W = F·d = 0 J, even though the lifter\'s muscles tire.' },
    { q: 'A waiter carries a tray across a level room at constant speed. How much work does the upward force of the waiter\'s hand do on the tray?', c: ['Zero, because the force is perpendicular to the motion', 'Force × distance walked', 'It depends on the walking speed', 'Negative work'], trap: 'There is a force and a distance, so students multiply them.', why: 'W = F·d·cos θ. The force is vertical and the displacement horizontal, so θ = 90° and cos 90° = 0.' },
    { q: 'If a car\'s speed doubles, its kinetic energy:', c: ['Becomes four times as large', 'Doubles', 'Stays the same', 'Becomes eight times as large'], trap: 'Students treat kinetic energy as proportional to speed.', why: 'KE = ½·m·v². Because the speed is squared, doubling v multiplies the kinetic energy by 2² = 4.' },
    { q: 'Two identical balls start from rest at the same height. One slides down a steep frictionless ramp and the other down a long, gentle frictionless ramp. At the bottom:', c: ['They have the same speed', 'The ball on the steep ramp is faster', 'The ball on the gentle ramp is faster', 'It depends on their mass'], trap: 'The steep ramp gives a bigger acceleration, so students expect a higher final speed.', why: 'Both lose the same height, so both convert the same PE into KE: v = √(2·g·h). The steep ramp only gets there in less time.' },
    { q: 'A heavy roller coaster car and a light one both start from rest at the top of the same frictionless hill. At the bottom:', c: ['They have the same speed', 'The heavy car is faster', 'The light car is faster', 'The heavy car is twice as fast'], trap: 'More mass means more energy, so students expect more speed.', why: 'Setting m·g·h = ½·m·v², the mass cancels: v = √(2·g·h). The heavy car has more energy but the same speed.' },
    { q: 'A box sliding across a rough floor slows down and stops. What happened to its kinetic energy?', c: ['It was transformed into thermal energy', 'It was destroyed', 'It became gravitational potential energy', 'It is still in the box as kinetic energy'], trap: 'Students say the energy is "used up" or "lost".', why: 'Energy is never destroyed. Friction transforms kinetic energy into thermal energy, warming the box and the floor.' },
    { q: 'A car traveling at 20 m/s needs 25 m to stop. With the same braking force, how far does it need to stop from 40 m/s?', c: ['100 m', '50 m', '25 m', '75 m'], trap: 'Students double the distance because the speed doubled.', why: 'The brakes must remove all the kinetic energy, and KE is four times as large at double the speed. With the same force, the distance is 4 × 25 = 100 m.' },
    { q: 'Two students of equal weight climb the same staircase. Ana takes 5 s and Ben takes 10 s. Compared with Ben, Ana:', c: ['Does the same work but develops twice the power', 'Does twice the work and develops twice the power', 'Does the same work and develops the same power', 'Does half the work but develops the same power'], trap: 'Students mix up work and power.', why: 'Work against gravity is weight × height, the same for both. Power = work ÷ time, so half the time means twice the power.' },
    { q: 'A sled is pulled 4.0 m along level snow by a 50 N force directed 60° above the horizontal. How much work does the force do?', c: ['100 J', '200 J', '173 J', '0 J'], trap: 'Students use F × d = 200 J and ignore the angle, or use sine instead of cosine.', why: 'Only the horizontal component does work: W = F·d·cos θ = 50 × 4.0 × cos 60° = 100 J.' },
    { q: 'A ball is thrown straight up. Ignoring air resistance, its total mechanical energy at the top of its path, compared with just after release, is:', c: ['The same', 'Zero', 'Smaller', 'Larger'], trap: 'The ball stops at the top, so students think its energy is zero or reduced.', why: 'Kinetic energy has been transformed into gravitational potential energy. The total (KE + PE) is the same at every point when only gravity acts.' },
  ],
};
