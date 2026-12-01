// Unit 5: Work and Energy.
module.exports = {
  num: 5,
  slug: '05-work-energy',
  title: 'Work & Energy',
  subtitle: 'Physics | Semester 1, Unit 5 | Work, kinetic and potential energy, conservation of energy, power',
  weeks: 'Weeks 15–18',
  ngss: ['HS-PS3-1', 'HS-PS3-2', 'HS-PS3-3'],
  ngssNote:
    'HS-PS3-1: create a computational model to calculate the change in energy of one component of a system when the other changes are known. HS-PS3-2: develop and use models showing that energy at the macroscopic scale is energy of motion of particles and energy of relative position. HS-PS3-3: design, build and refine a device that converts one form of energy into another. Crosscutting concept: Energy and Matter.',
  essentialQuestion: 'Where does energy go when it seems to disappear?',
  targets: [
    'I can calculate work and say when a force does zero or negative work.',
    'I can calculate kinetic energy and use the work-energy theorem.',
    'I can calculate gravitational and elastic potential energy.',
    'I can use conservation of energy to find a speed or a height, with or without friction.',
    'I can calculate power and explain how it differs from work.',
  ],
  concepts: [
    'Work W = Fd cos θ; zero and negative work',
    'Kinetic energy KE = ½mv² and the work-energy theorem W_net = ΔKE',
    'Gravitational potential energy PE = mgh; elastic potential energy PE = ½kx²',
    'Conservation of mechanical energy when friction is negligible',
    'Friction turns mechanical energy into thermal energy; total energy is always conserved',
    'Power P = W ÷ t; efficiency',
  ],
  sections: [
    {
      title: 'Work',
      rows: [
        {
          cue: 'What is work in physics, and how is it calculated?',
          notes: [
            '**Work** is energy transferred by a force acting through a distance: **W = Fd cos θ**, where θ is the angle between the force and the displacement. Units: **joule (J) = N·m**.',
            'Worked: a 50 N pull at 60° above horizontal moves a sled 10 m. W = 50 × 10 × cos 60° = **250 J**.',
            'On a force-distance graph, **work is the area under the line**.',
          ],
        },
        {
          cue: 'When does a force do zero work?',
          notes: [
            'When there is **no displacement** (holding a box still, pushing a wall).',
            'When the force is **perpendicular to the motion** (carrying a box across a level floor at constant velocity; the normal force on a sliding object).',
            'Getting tired is not the same as doing work on the object.',
          ],
        },
        {
          cue: 'What does negative work mean?',
          notes: ['The force acts **opposite to the motion** and removes energy from the object. Friction and braking do negative work.'],
        },
      ],
      ixl: [['Physics', 'H.1', 'Calculate work'], ['Physics', 'H (New!)', 'Calculate work from force-displacement graphs']],
    },
    {
      title: 'Kinetic Energy and the Work-Energy Theorem',
      rows: [
        {
          cue: 'What is kinetic energy, and what happens to it when speed doubles?',
          notes: [
            '**KE = ½mv²**: the energy of motion, in joules.',
            'It depends on **speed squared**: double the speed, **four times** the kinetic energy.',
            'Worked: a 1000 kg car at 20 m/s has KE = ½ × 1000 × 20² = **200,000 J**.',
          ],
        },
        {
          cue: 'What does the work-energy theorem say?',
          notes: [
            '**Net work = change in kinetic energy, W_net = ΔKE.**',
            'Worked: brakes apply 8000 N to stop that car. 8000 × d = 200,000, so d = **25 m**. At twice the speed the KE is 800,000 J and d = **100 m**.',
          ],
        },
      ],
      ixl: [['Grade 8', 'J.2', 'Use tables and graphs to identify patterns about kinetic energy']],
    },
    {
      title: 'Potential Energy',
      rows: [
        {
          cue: 'How do you calculate gravitational potential energy?',
          notes: [
            '**PE = mgh**: stored energy from height above a chosen reference level.',
            'Worked: a 2.0 kg book on a 1.5 m shelf has PE = 2.0 × 9.8 × 1.5 = **29.4 J** relative to the floor.',
            'Only **changes** in height matter, so choose the reference level that makes the problem easiest.',
          ],
        },
        {
          cue: 'How do you calculate the energy stored in a spring?',
          notes: [
            '**PE = ½kx²**, where k is the spring constant (N/m) and x is the stretch or compression (m). The spring force is F = kx (Hooke\'s law).',
            'Worked: k = 200 N/m compressed 0.10 m stores ½ × 200 × 0.10² = **1.0 J**.',
          ],
        },
      ],
      ixl: [['Grade 8', 'J.1', 'Identify changes in gravitational potential energy'], ['Physics', 'K.1', "Hooke's law"]],
    },
    {
      title: 'Conservation of Energy',
      rows: [
        {
          cue: 'What does conservation of mechanical energy say, and when does it hold?',
          notes: [
            'When friction and air resistance are negligible, **KE + PE stays constant**: **KE₁ + PE₁ = KE₂ + PE₂**.',
            'Energy is never created or destroyed. It is transferred between objects or transformed between forms.',
          ],
        },
        {
          cue: 'A roller coaster starts from rest at the top of a 20 m hill. How fast is it going at the bottom (no friction)?',
          notes: [
            'All the PE at the top becomes KE at the bottom: mgh = ½mv². The mass cancels.',
            'v = √(2gh) = √(2 × 9.8 × 20) = √392 = **19.8 m/s**.',
            'Any mass gives the same answer.',
          ],
        },
        {
          cue: 'Does the shape of a frictionless hill change the speed at the bottom?',
          notes: ['**No.** Only the change in height matters. A steep slide and a gentle slide of the same height give the same final speed (the steep one just gets there sooner).'],
        },
        {
          cue: 'A 50 kg child starts from rest and reaches the bottom of a 3.0 m high slide at 6.0 m/s. How much energy went to friction?',
          notes: [
            'PE at top = 50 × 9.8 × 3.0 = **1470 J**. KE at bottom = ½ × 50 × 6.0² = **900 J**.',
            'Difference = **570 J**, now thermal energy in the slide and the child\'s clothes. Total energy is still 1470 J.',
          ],
        },
      ],
      ixl: [
        ['Grade 8', 'J.3', 'Explore energy transformations: roller coaster ride'],
        ['Grade 8', 'J.4', 'Explore energy transformations: bike ride'],
        ['Physics', 'H.2', 'Conservation of mechanical energy'],
      ],
    },
    {
      title: 'Power',
      rows: [
        {
          cue: 'What is power, and how is it different from work?',
          notes: [
            '**Power = work ÷ time, P = W ÷ t.** Units: **watt (W) = J/s**. Work is how much energy is transferred; power is how fast.',
            'Worked: a 60 kg student climbs 3.0 m of stairs in 4.0 s. W = mgh = 60 × 9.8 × 3.0 = **1764 J**. P = 1764 ÷ 4.0 = **441 W**.',
            'Climbing the same stairs slowly is the same work at lower power.',
          ],
        },
        {
          cue: 'What is efficiency?',
          notes: ['**Efficiency = useful energy out ÷ total energy in** (× 100%). It is always below 100% because some energy becomes thermal energy.'],
        },
      ],
      ixl: [],
      ixlNote: 'IXL Physics has no power skill. Use The Physics Classroom Concept Builder "Work and Power" set and the stair-climb lab.',
    },
    {
      title: 'Labs, Measurement and Engineering Design',
      rows: [
        {
          cue: 'In a stair-climb power lab, what do you measure and calculate?',
          notes: [
            'Measure your **weight (mg)**, the **vertical height** of the stairs and the **time** to climb. Work = mgh; power = work ÷ time.',
            '**Independent variable:** climbing time (walk vs run). **Dependent variable:** power. Work stays the same.',
          ],
        },
        {
          cue: 'In a cart-on-a-ramp energy lab, what result supports conservation of energy?',
          notes: [
            'Release a cart from height h and measure its speed at the bottom. **mgh at the top ≈ ½mv² at the bottom.** The small shortfall is the energy friction turned into thermal energy.',
            'For HS-PS3-1, put the measurements in a spreadsheet that calculates PE, KE and the energy lost for each trial.',
            'For HS-PS3-3, build a device (rubber-band car, marble coaster) that converts one form of energy into another, then measure and improve it.',
          ],
        },
      ],
      ixl: [['Physics', 'A.2', 'Identify independent and dependent variables'], ['Grade 8', 'KK.6', 'Abbreviate force, energy, and electricity units']],
    },
  ],
  tricks: [
    '**No displacement, no work. Perpendicular force, no work.**',
    '**KE goes with v²: double the speed, four times the energy.**',
    '**Energy before = energy after** (add thermal energy when there is friction).',
    '**Height decides the speed, not the path.**',
    '**Power is work per second.**',
  ],
  mnemonics: [
    ['Energy before = energy after', 'Use for any ramp, pendulum, coaster or falling-object problem.'],
    ['Energy bar chart (KE, PE, thermal)', 'Use to plan a conservation problem before writing the equation.'],
    ['v = √(2gh) from rest with no friction', 'Use as a fast check on speed-at-the-bottom answers; mass never appears.'],
    ['Work needs force along the motion', 'Use to spot zero-work situations (holding, carrying level, normal force).'],
  ],
  summary:
    'Work is energy transferred by a force along a displacement. The net work on an object changes its kinetic energy. Energy can be stored as gravitational potential energy (mgh) or elastic potential energy (½kx²). When friction is negligible, kinetic plus potential energy stays constant, which lets you find speeds and heights without knowing the path or the time. Friction does not destroy energy; it turns it into thermal energy. Power is the rate at which work is done.',
  visuals: [
    { img: 'work-angle.png', says: 'Only the part of the pull that points along the motion does work on the sled.', rule: 'W = Fd cos θ' },
    { img: 'force-distance.png', says: 'On a force-distance graph the shaded area is the work done.', rule: 'Area = W' },
    { img: 'coaster.png', says: 'On a frictionless coaster, potential energy at the top becomes kinetic energy at the bottom and the total stays the same.', rule: 'mgh = ½mv²' },
    { img: 'energy-bars.png', says: 'Energy bar charts for a slide with friction: the total height of the bars is the same before and after.', rule: 'PE₁ = KE₂ + thermal' },
  ],
  noIxl: 'Power, efficiency, the work-energy theorem and elastic potential energy calculations have no dedicated IXL Physics skill. Use The Physics Classroom Concept Builders in the "Work and Energy" set and PhET Energy Skate Park.',
  resources: [
    ['The Physics Classroom: Work, Energy and Power tutorial', 'https://www.physicsclassroom.com/class/energy', 'Lessons on work, energy forms, conservation and power.'],
    ['The Physics Classroom Concept Builders: Work and Energy', 'https://www.physicsclassroom.com/Concept-Builders/Work-and-Energy', 'Self-checking practice including energy bar charts.'],
    ['PhET simulation: Energy Skate Park', 'https://phet.colorado.edu/en/simulations/energy-skate-park', 'Watch KE, PE and thermal energy bars change as a skater rides a track.'],
    ['OpenStax High School Physics, chapter 9', 'https://openstax.org/details/books/physics', 'Reading and problems on work, energy and simple machines.'],
    ['Khan Academy: Work and energy', 'https://www.khanacademy.org/science/physics/work-and-energy', 'Video examples of conservation of energy problems.'],
  ],
  practice: [
    ['A 30 N horizontal force pushes a crate 5.0 m along the floor. How much work is done?', 'W = 30 × 5.0 = 150 J.'],
    ['Find the kinetic energy of a 0.145 kg baseball moving at 40 m/s.', 'KE = ½ × 0.145 × 40² = 116 J.'],
    ['A 2.0 kg ball is dropped from 10 m. Ignoring air resistance, how fast is it moving just before it lands?', 'v = √(2 × 9.8 × 10) = 14 m/s.'],
    ['A motor lifts a 500 N load 12 m in 10 s. Find the work done and the power.', 'W = 500 × 12 = 6000 J; P = 6000 ÷ 10 = 600 W.'],
    ['A 1.0 kg block slides from rest down a frictionless ramp 0.80 m high, then across a rough floor with 4.0 N of friction. How far does it slide on the floor?', 'Energy at bottom = 1.0 × 9.8 × 0.80 = 7.84 J; d = 7.84 ÷ 4.0 = 1.96 m (about 2.0 m).'],
  ],
  realWorld: [
    'Roller coasters: the first hill is the tallest because no later hill can exceed the starting energy.',
    'Hydroelectric dams and pumped storage: gravitational potential energy converted to electrical energy.',
    'Regenerative braking in electric and hybrid cars: kinetic energy recovered instead of turned to heat.',
    'Food and exercise: comparing the joules on a nutrition label with the work done climbing stairs.',
  ],
  objectives: [
    ['E1', 'Calculate work, including zero and negative work and work from a graph.', 'Cues in section 1; quiz Q1, Q2; practice 1; IXL H.1'],
    ['E2', 'Calculate kinetic energy and apply the work-energy theorem.', 'Cues in section 2; quiz Q3; practice 2'],
    ['E3', 'Calculate gravitational and elastic potential energy.', 'Cues in section 3; quiz Q10'],
    ['E4', 'Apply conservation of energy with and without friction (HS-PS3-1, HS-PS3-2).', 'Cues in section 4; quiz Q4–Q7, Q9; practice 3, 5; ramp lab spreadsheet'],
    ['E5', 'Calculate power and distinguish it from work.', 'Cues in section 5; quiz Q8; practice 4; stair-climb lab'],
    ['E6', 'Design, build and refine an energy-conversion device (HS-PS3-3).', 'Design project scored with the lab rubric'],
  ],
  quiz: [
    {
      q: 'You hold a 20 kg box motionless at chest height for 10 s. How much work do you do on the box?',
      choices: ['0 J', '196 J', '1960 J', '200 J'],
      why: 'Work needs a displacement in the direction of the force. The box does not move, so no work is done on it, even though your muscles get tired.',
      miss: 'Equating effort or tiredness with work.',
    },
    {
      q: 'You carry a box across a level floor at constant velocity. How much work does your upward supporting force do on the box?',
      choices: ['Zero', 'The force times the distance walked', 'The box\'s weight times its height', 'Half the force times the distance'],
      why: 'The supporting force points up and the displacement is horizontal. A force perpendicular to the motion does no work (cos 90° = 0).',
      miss: 'Forgetting that only the force component along the motion does work.',
    },
    {
      q: 'A car doubles its speed. What happens to its kinetic energy?',
      choices: ['It is four times as large', 'It doubles', 'It stays the same', 'It is eight times as large'],
      why: 'KE = ½mv². Doubling v multiplies v² by 4.',
      miss: 'Treating kinetic energy as proportional to speed.',
    },
    {
      q: 'Two frictionless slides start at the same height. One is steep and short, the other gentle and long. A child goes down each from rest. How do the speeds at the bottom compare?',
      choices: ['The same', 'Faster on the steep slide', 'Faster on the long slide', 'It depends on the child\'s mass'],
      why: 'Without friction the speed depends only on the change in height: mgh = ½mv². The path shape changes the time taken, not the final speed.',
      miss: 'Thinking a steeper path gives a faster final speed.',
    },
    {
      q: 'A heavy sled and a light sled start from rest at the top of the same frictionless hill. Which is moving faster at the bottom?',
      choices: ['They have the same speed', 'The heavy sled', 'The light sled', 'The heavy sled, by the ratio of the masses'],
      why: 'mgh = ½mv², so the mass cancels and v = √(2gh) for both. The heavy sled has more kinetic energy, but not more speed.',
      miss: 'Thinking more mass means more speed at the bottom.',
    },
    {
      q: 'A ball is thrown straight up. Ignoring air resistance, how does its total mechanical energy at the top compare with at launch?',
      choices: [
        'It is the same; kinetic energy has become potential energy',
        'It is less, because the ball has stopped',
        'It is zero at the top',
        'It is greater, because the ball is higher',
      ],
      why: 'With no air resistance, mechanical energy is conserved. The kinetic energy the ball had at launch is stored as gravitational potential energy at the top.',
      miss: 'Thinking energy is used up when an object slows down.',
    },
    {
      q: 'A box sliding across a rough floor slows to a stop. What happened to its kinetic energy?',
      choices: [
        'It became thermal energy in the box and floor',
        'It was destroyed by friction',
        'It became gravitational potential energy',
        'It is still in the box as kinetic energy',
      ],
      why: 'Friction transforms kinetic energy into thermal energy (the surfaces warm slightly). Energy is never destroyed.',
      miss: 'Believing friction destroys energy.',
    },
    {
      q: 'Two students with the same mass climb the same flight of stairs. One takes 5 s and the other takes 10 s. Which statement is correct?',
      choices: [
        'They do the same work; the faster student has more power',
        'The faster student does more work',
        'They do the same work and have the same power',
        'The slower student does more work',
      ],
      why: 'Work = mgh is the same for both. Power = work ÷ time, so the student who takes half the time has twice the power.',
      miss: 'Confusing work with power.',
    },
    {
      q: 'A pendulum swings back and forth. Where is its kinetic energy greatest?',
      choices: ['At the lowest point', 'At the highest points', 'Halfway up', 'It is the same everywhere'],
      why: 'At the lowest point the potential energy is smallest, so the kinetic energy and the speed are greatest. At the highest points the bob is momentarily at rest.',
      miss: 'Mixing up where kinetic and potential energy peak.',
    },
    {
      q: 'A ball is dropped from rest at a height of 10 m. Ignoring air resistance, how do its kinetic and potential energy compare when it is 5 m above the ground?',
      choices: [
        'They are equal',
        'Kinetic energy is greater',
        'Potential energy is greater',
        'Both are zero',
      ],
      why: 'At half the height, half of the original potential energy remains and the other half has become kinetic energy.',
      miss: 'Assuming energy converts in step with time or speed instead of height.',
    },
  ],
};
