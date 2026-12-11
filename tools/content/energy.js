const X = require('./ixl');

module.exports = {
  id: 'energy',
  num: 5,
  dir: '05-work-and-energy',
  title: 'Work and Energy',
  subtitle: 'Physics | Semester 1, Unit 5 | Work, kinetic and potential energy, conservation of energy, power',
  pacing: '4 weeks',
  ngss: ['HS-PS3-1', 'HS-PS3-2', 'HS-PS3-3'],
  ngssNote: 'HS-PS3-1: create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known. HS-PS3-2: develop and use models to illustrate that energy at the macroscopic scale can be accounted for as energy of motion and energy of relative position. HS-PS3-3: design, build and refine a device that works within given constraints to convert one form of energy into another.',
  essentialQuestion: 'Where does energy go when things move, and how can we keep track of all of it?',
  targets: [
    'I can calculate the work done by a force, including when the work is zero or negative.',
    'I can calculate kinetic, gravitational potential and elastic potential energy.',
    'I can use the work-energy theorem to relate work to change in speed.',
    'I can use conservation of energy to find speed or height.',
    'I can calculate power as the rate of doing work.',
  ],
  concepts: [
    ['Work', 'Energy transferred by a force acting through a distance: W = Fd cos θ.'],
    ['Kinetic energy', 'Energy of motion: KE = ½mv².'],
    ['Gravitational potential energy', 'Energy of position in a gravitational field: PE = mgh.'],
    ['Elastic potential energy', 'Energy stored in a stretched or compressed spring: PE = ½kx².'],
    ['Work-energy theorem', 'Net work equals change in kinetic energy.'],
    ['Conservation of energy', 'Energy is never created or destroyed, only transferred or transformed.'],
    ['Power', 'The rate of doing work: P = W ÷ t, in watts.'],
  ],
  objectives: [
    ['E1', 'Calculate work, including zero and negative work.', 'Identifies when a force does no work and computes W = Fd cos θ with units.'],
    ['E2', 'Calculate kinetic and potential energy.', 'Computes KE, gravitational PE and elastic PE, and predicts the effect of doubling speed or height.'],
    ['E3', 'Apply the work-energy theorem.', 'Finds a stopping distance or final speed from the net work.'],
    ['E4', 'Apply conservation of mechanical energy (HS-PS3-2).', 'Draws an energy bar chart and solves for speed or height at two points.'],
    ['E5', 'Account for energy transferred to thermal energy by friction (HS-PS3-1).', 'Builds a spreadsheet or table model in which total energy stays constant at every position.'],
    ['E6', 'Calculate power.', 'Computes P = W ÷ t and compares two machines or people doing the same work.'],
    ['E7', 'Design and refine an energy-conversion device (HS-PS3-3).', 'Device meets the constraints; report traces each energy conversion and names where energy is lost.'],
  ],
  sections: [
    {
      title: 'Work',
      rows: [
        { cue: 'What is work, and how do you calculate it?', notes: [
          '**Work** is energy transferred when a **force moves an object through a distance**.',
          '**W = Fd cos θ**, where θ is the angle between the force and the direction of motion. Unit: **joule (J)** = N·m.',
          'Worked: a 50 N push moves a crate 4.0 m in the direction of the push. W = (50)(4.0) = **200 J**.',
          'Worked: the same 50 N pulls at 60° above the horizontal. W = (50)(4.0) cos 60° = **100 J**.',
        ] },
        { cue: 'When is the work done by a force zero?', notes: [
          'When there is **no displacement**: holding a heavy bag still, or pushing on a wall that does not move.',
          'When the **force is perpendicular to the motion** (cos 90° = 0): carrying a box across a level floor, the upward force does no work.',
          'Feeling tired is not the same as doing work on the object.',
        ] },
        { cue: 'When is work negative?', notes: [
          'When the force points **opposite to the motion**. It takes energy away from the object.',
          '**Friction on a sliding object does negative work.** So does gravity on a ball that is rising.',
          'On a force-displacement graph, **work is the area under the line**.',
        ] },
      ],
      ixl: [X.pH1, X.pHnew, X.kk6],
    },
    {
      title: 'Kinetic and Potential Energy',
      rows: [
        { cue: 'What is kinetic energy, and how does it depend on speed?', notes: [
          '**Kinetic energy** is energy of motion: **KE = ½mv²**. Unit: J.',
          'Worked: a 1000 kg car at 10 m/s has KE = ½(1000)(10)² = **50,000 J**. At 20 m/s: ½(1000)(20)² = **200,000 J**.',
          '**Double the speed gives four times the kinetic energy**, because v is squared.',
        ] },
        { cue: 'What is gravitational potential energy?', notes: [
          'Energy stored because of **height**: **PE_grav = mgh**. h is measured from a zero level that you choose.',
          'Worked: a 2.0 kg book on a 5.0 m high shelf has PE = (2.0)(9.8)(5.0) = **98 J**.',
          'It depends only on the **vertical height**, not on the path taken to get there.',
        ] },
        { cue: 'What is elastic potential energy?', notes: [
          'Energy stored in a stretched or compressed spring: **PE_spring = ½kx²**. k is the spring constant (N/m) and x is the stretch.',
          'Worked: k = 200 N/m stretched 0.10 m stores ½(200)(0.10)² = **1.0 J**.',
        ] },
      ],
      ixl: [X.j1, X.j2, X.pK1],
    },
    {
      title: 'The Work-Energy Theorem',
      rows: [
        { cue: 'What does the work-energy theorem say?', notes: [
          '**W_net = ΔKE = KE_final − KE_initial.** The net work on an object equals its change in kinetic energy.',
          'Positive net work speeds the object up. Negative net work slows it down.',
        ] },
        { cue: 'A 1000 kg car moving at 20 m/s brakes with a friction force of 8000 N. How far does it travel before it stops?', notes: [
          'KE_initial = 200,000 J and KE_final = 0, so the friction must do −200,000 J of work.',
          'Fd = 200,000, so d = 200,000 ÷ 8000 = **25 m**.',
          'Sense check: at 40 m/s the kinetic energy is four times larger, so the stopping distance is four times longer (100 m).',
        ] },
      ],
      ixl: [X.pH1],
    },
    {
      title: 'Conservation of Energy',
      rows: [
        { cue: 'What does the law of conservation of energy say?', notes: [
          'Energy is **never created or destroyed**. It is transferred between objects or transformed from one form to another.',
          '**Total mechanical energy:** TME = KE + PE.',
          'With no friction or air resistance, TME stays constant: **KEᵢ + PEᵢ = KE_f + PE_f**.',
        ] },
        { cue: 'A roller coaster starts from rest at the top of a 30 m hill. How fast is it going at the bottom (no friction)?', notes: [
          'Top: all PE. Bottom: all KE. mgh = ½mv². **The mass cancels.**',
          'v = √(2gh) = √(2 × 9.8 × 30) = √588 = **24.2 m/s**.',
          'Any frictionless path from the same height gives the same final speed: a straight drop, a ramp or a curved track.',
        ] },
        { cue: 'Where does the "missing" energy go when there is friction?', notes: [
          'Friction and air resistance turn mechanical energy into **thermal energy** (and sound). The energy still exists, but the object no longer has it as KE or PE.',
          '**TMEᵢ + W_nc = TME_f**, where W_nc is the work done by friction or other outside forces (negative for friction).',
          'Worked: a 2.0 kg block starts with 98 J of PE and reaches the bottom of a ramp with 80 J of KE. Friction turned **18 J** into thermal energy.',
        ] },
        { cue: 'How do you show energy with a bar chart?', notes: [
          'Draw one bar for each kind of energy (KE, PE_grav, PE_spring) at the start and again at the end.',
          'With no friction, the bars add to the **same total** at both positions. With friction, add a thermal energy bar at the end.',
        ] },
      ],
      ixl: [X.pH2, X.j3, X.j4],
    },
    {
      title: 'Power',
      rows: [
        { cue: 'What is power, and how do you calculate it?', notes: [
          '**Power** is the **rate** of doing work: **P = W ÷ t**. Unit: **watt (W)** = J/s.',
          'Worked: a 600 N student climbs stairs 3.0 m high in 4.0 s. W = (600)(3.0) = 1800 J. P = 1800 ÷ 4.0 = **450 W**.',
          'A second student of the same weight who takes 8.0 s does the **same work** with **half the power**.',
        ] },
      ],
      ixl: [X.pH1],
      ixlNote: 'IXL Physics has no power skill. Use the Physics Classroom Work and Energy Concept Builders for power practice.',
    },
    {
      title: 'Labs and Engineering Design',
      rows: [
        { cue: 'How can you test conservation of energy with a cart on a ramp?', notes: [
          'Suggested lab: release a cart from rest at a measured height h and measure its speed at the bottom with a photogate or motion sensor.',
          'Compare **PE at the top (mgh)** with **KE at the bottom (½mv²)**. The difference is the energy turned into thermal energy by friction.',
          '**Independent variable:** release height. **Dependent variable:** speed at the bottom. A graph of v² against h should be a straight line with slope close to 2g.',
        ] },
        { cue: 'What does an energy-conversion design project need to show?', notes: [
          'Example devices: a mousetrap car, a rubber-band launcher, a marble roller coaster, a small wind turbine.',
          'Trace each conversion (for example elastic PE to KE), measure the input and the useful output, and find **efficiency = useful output ÷ input × 100%**.',
          'Revise the design to waste less energy, then retest.',
        ] },
      ],
      ixl: [X.pA2, X.pB4],
    },
  ],
  mnemonics: [
    ['W = Fd cos θ: only the part of the force along the motion does work', 'Any work calculation; check the angle first.'],
    ['No distance, no work. Perpendicular force, no work', 'Trick questions about holding or carrying objects.'],
    ['Double the speed, four times the kinetic energy', 'Comparing kinetic energies or stopping distances.'],
    ['Energy before = energy after', 'Every conservation problem. Add work done by friction when it acts.'],
    ['Energy bar charts (LOL diagrams)', 'Planning a conservation problem: bars before, the system in the middle, bars after.'],
    ['A watt is a joule per second', 'Power questions and unit checks.'],
  ],
  summary: 'Work is how a force transfers energy: force times the distance moved in the direction of the force. Doing work on an object changes its kinetic energy, and lifting or stretching stores potential energy. Energy can change form, from potential to kinetic and back, or into thermal energy when friction acts, but the total never changes. Tracking energy at two positions often solves a problem faster than using forces and kinematics. Power measures how quickly the energy is transferred.',
  visuals: [
    ['en-bars.png', 'Energy bar charts for a roller coaster with no friction: potential energy becomes kinetic energy and the total stays the same.', 'KEᵢ + PEᵢ = KE_f + PE_f'],
    ['en-fd.png', 'Force-displacement graph: the shaded area is the work done.', 'W = Fd = (50 N)(4.0 m) = 200 J'],
    ['en-ke.png', 'Kinetic energy against speed for a 1000 kg car: the curve gets steeper because of v².', 'KE = ½mv²; double v gives four times KE'],
    ['en-friction.png', 'Bar charts with friction: some of the starting energy ends up as thermal energy.', 'TMEᵢ + W_nc = TME_f'],
  ],
  noIxl: 'Power, the work-energy theorem, energy bar charts and friction as thermal energy have no matching IXL Physics skill. Use the Physics Classroom Work and Energy Concept Builders.',
  resources: [
    ['The Physics Classroom: Work, Energy and Power tutorial', 'https://www.physicsclassroom.com/class/energy', 'Lesson 1 covers work, energy and power; Lesson 2 covers the work-energy relationship.'],
    ['Physics Classroom Concept Builders: Work and Energy', 'https://www.physicsclassroom.com/Concept-Builders/Work-and-Energy', 'Work, bar chart and energy conservation concept checks.'],
    ['PhET: Energy Skate Park: Basics', 'https://phet.colorado.edu/en/simulations/energy-skate-park-basics', 'Live bar charts for KE, PE and thermal energy as the skater moves.'],
    ['OpenStax Physics (high school), chapter 9', 'https://openstax.org/details/books/physics', 'Reading and problems on work, energy and simple machines.'],
    ['Khan Academy: Work and energy', 'https://www.khanacademy.org/science/physics/work-and-energy', 'Videos on work, the work-energy theorem, friction and LOL diagrams.'],
    ['IXL Physics, section H; Grade 8 section J', 'https://www.ixl.com/science/physics', 'Work and conservation of mechanical energy skill practice.'],
  ],
  applications: [
    'Roller coasters: the first hill is the tallest because no energy is added afterward.',
    'Braking distance and speed limits: kinetic energy grows with the square of speed.',
    'Hydroelectric dams and pumped storage: gravitational potential energy to electrical energy.',
    'Regenerative braking in electric cars: kinetic energy back into the battery.',
    'Pole vault and trampolines: kinetic to elastic to gravitational potential energy.',
    'Appliance power ratings and energy bills: watts and kilowatt-hours.',
  ],
  problems: [
    ['Foundational', 'A 30 N force pushes a box 6.0 m in the direction of the force. Find the work done.', 'W = Fd = (30)(6.0) = 180 J.'],
    ['Foundational', 'Find the kinetic energy of a 0.50 kg ball moving at 8.0 m/s.', 'KE = ½(0.50)(8.0)² = 16 J.'],
    ['Foundational', 'Find the gravitational potential energy of a 60 kg diver standing on a 10 m platform.', 'PE = mgh = (60)(9.8)(10) = 5880 J.'],
    ['Core', 'A 40 N force pulls a sled 10 m along level snow. The rope makes a 37° angle with the ground. Find the work done by the pull.', 'W = Fd cos θ = (40)(10) cos 37° = 319 J.'],
    ['Core', 'A 0.20 kg ball is dropped from 5.0 m. Use energy to find its speed just before it lands.', 'v = √(2gh) = √(2 × 9.8 × 5.0) = √98 = 9.9 m/s.'],
    ['Core', 'A 900 kg car moving at 30 m/s brakes with a 9000 N friction force. Find the stopping distance.', 'KE = ½(900)(30)² = 405,000 J. d = 405,000 ÷ 9000 = 45 m.'],
    ['Core', 'A motor lifts a 500 N load 12 m in 20 s. Find the power.', 'W = (500)(12) = 6000 J. P = 6000 ÷ 20 = 300 W.'],
    ['Challenge', 'A 50 kg skater starts from rest at the top of a 4.0 m ramp and reaches the bottom at 8.0 m/s. How much energy became thermal energy?', 'PE = (50)(9.8)(4.0) = 1960 J. KE = ½(50)(8.0)² = 1600 J. Thermal energy = 360 J.'],
    ['Challenge', 'A spring with k = 400 N/m is compressed 0.15 m and launches a 0.10 kg ball straight up. How high does the ball rise above the launch point (ignore friction)?', 'PE_spring = ½(400)(0.15)² = 4.5 J. mgh = 4.5, so h = 4.5 ÷ (0.10 × 9.8) = 4.6 m.'],
  ],
  quiz: [
    { q: 'A waiter carries a tray across a level room at constant speed. How much work does the upward force from his hand do on the tray?', c: ['A positive amount, since he is holding it up', 'Zero', 'A negative amount', 'It depends on how heavy the tray is'], a: 1, why: 'The upward force is perpendicular to the horizontal motion, so W = Fd cos 90° = 0.', trap: 'Equating effort or tiredness with work.' },
    { q: 'A student holds a 100 N barbell still above her head for 10 s. How much work does she do on the barbell?', c: ['1000 J', '100 J', '10 J', '0 J'], a: 3, why: 'Work needs a displacement. The barbell does not move, so no work is done on it.', trap: 'Multiplying force by time as if that gave work.' },
    { q: 'A car\'s speed doubles. What happens to its kinetic energy?', c: ['It doubles', 'It triples', 'It becomes four times larger', 'It stays the same'], a: 2, why: 'KE = ½mv². Doubling v multiplies v² by four. This is also why the braking distance is four times longer.', trap: 'Treating kinetic energy as proportional to speed.' },
    { q: 'Two identical balls start from the same height. One is dropped; the other slides down a frictionless ramp. How do their speeds at the bottom compare?', c: ['The dropped ball is faster', 'The ramp ball is faster', 'They have the same speed', 'It depends on the ramp angle'], a: 2, why: 'Both lose the same height, so both turn the same potential energy into kinetic energy. The ramp ball takes longer but arrives at the same speed.', trap: 'Thinking the path changes the energy, or mixing up time with speed.' },
    { q: 'A ball is thrown straight up (ignore air resistance). At the top of its path, which is true?', c: ['Its total energy is zero', 'Its kinetic energy is zero and its total mechanical energy is unchanged', 'Its potential energy is zero', 'It has lost energy to gravity'], a: 1, why: 'All the kinetic energy has become potential energy. Gravity moves energy between KE and PE; it does not remove it.', trap: 'Thinking energy is used up when the ball stops.' },
    { q: 'A box slides across a rough floor and stops. What happened to its kinetic energy?', c: ['It was destroyed', 'It became potential energy', 'It became thermal energy in the box and the floor', 'It is still in the box as kinetic energy'], a: 2, why: 'Friction does negative work and turns kinetic energy into thermal energy. Energy is conserved; it has changed form.', trap: 'Saying energy disappears when friction acts.' },
    { q: 'Two students of equal weight climb the same staircase. Ana takes 5 s and Ben takes 10 s. Which is true?', c: ['Ana does more work', 'Ben does more work', 'They do the same work, and Ana has more power', 'They do the same work with the same power'], a: 2, why: 'Work = weight × height is the same for both. Power = work ÷ time, so the faster climber has twice the power.', trap: 'Mixing up work and power.' },
    { q: 'A crate is lifted 2 m straight up. An identical crate is pushed up a long frictionless ramp to the same 2 m height. Which gains more gravitational potential energy?', c: ['The lifted crate', 'The ramp crate, because it travels farther', 'They gain the same amount', 'Neither gains any'], a: 2, why: 'PE = mgh depends only on the vertical height gained, not on the path.', trap: 'Using the path length where the height is needed.' },
    { q: 'A 1 kg ball and a 2 kg ball are dropped from the same height (ignore air resistance). Just before landing, which is true?', c: ['Same speed and same kinetic energy', 'Same speed; the 2 kg ball has more kinetic energy', 'The 2 kg ball is faster and has more kinetic energy', 'The 1 kg ball is faster'], a: 1, why: 'The mass cancels in mgh = ½mv², so the speeds match. Kinetic energy still depends on mass, so the 2 kg ball has twice as much.', trap: 'Thinking the heavier ball falls faster, or that equal speed means equal energy.' },
    { q: 'A sled slides to the right across rough ground. What is the sign of the work done on the sled by friction?', c: ['Positive', 'Negative', 'Zero', 'It depends on the mass of the sled'], a: 1, why: 'Friction points opposite to the motion, so cos 180° = −1 and the work is negative. It takes kinetic energy away from the sled.', trap: 'Assuming work is always positive.' },
  ],
};
