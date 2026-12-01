// Unit 2: Projectile Motion.
module.exports = {
  num: 2,
  slug: '02-projectile-motion',
  title: 'Projectile Motion',
  subtitle: 'Physics | Semester 1, Unit 2 | Vector components, horizontal and angled launches',
  weeks: 'Weeks 5–7',
  ngss: ['HS-PS2-1 (application)'],
  ngssNote:
    'Projectile motion applies HS-PS2-1: one force (gravity) produces one acceleration (9.8 m/s² down) while horizontal velocity stays constant. Practices: Using Mathematics and Computational Thinking; Developing and Using Models. Crosscutting concept: Cause and Effect.',
  essentialQuestion: 'How can we predict where a launched object will land?',
  targets: [
    'I can break a velocity vector into horizontal and vertical components and put them back together.',
    'I can explain why horizontal and vertical motion are independent and are linked only by time.',
    'I can solve horizontally launched projectile problems.',
    'I can solve angled-launch problems for time, maximum height and range.',
    'I can describe the velocity and acceleration at any point of the path, including the top.',
  ],
  concepts: [
    'Vector components: vₓ = v cos θ, v_y = v sin θ',
    'A projectile has only gravity acting on it after launch',
    'Horizontal motion: constant velocity. Vertical motion: free fall',
    'Time is the one quantity shared by both directions',
    'Horizontal launches, angled launches, range and maximum height',
    'Symmetry of the path; 45° gives maximum range on level ground',
  ],
  sections: [
    {
      title: 'Vectors and Components',
      rows: [
        {
          cue: 'How do you break a velocity into horizontal and vertical components?',
          notes: [
            'With θ measured from the horizontal: **vₓ = v cos θ** and **v_y = v sin θ**.',
            'Worked: 20 m/s at 30° above horizontal. vₓ = 20 × cos 30° = **17.3 m/s**. v_y = 20 × sin 30° = **10.0 m/s**.',
          ],
        },
        {
          cue: 'How do you find the speed and angle from the components?',
          notes: [
            '**v = √(vₓ² + v_y²)** and **θ = tan⁻¹(v_y ÷ vₓ)**.',
            'Worked: vₓ = 3.0 m/s, v_y = 4.0 m/s. v = √(9 + 16) = **5.0 m/s** at tan⁻¹(4 ÷ 3) = **53° above horizontal**.',
          ],
        },
      ],
      ixl: [
        ['Precalculus', 'Y.1', 'Find the magnitude of a vector'],
        ['Precalculus', 'Y.3', 'Find the direction angle of a vector'],
        ['Precalculus', 'Y.4', 'Find the component form of a vector from its magnitude and direction angle'],
        ['Precalculus', 'Y.9', 'Find the magnitude and direction of a vector sum'],
        ['Physics', 'C.2', 'Decompose and compose two-dimensional vectors'],
        ['Physics', 'C.3', 'Add and subtract two-dimensional vectors: component form'],
      ],
    },
    {
      title: 'What Is a Projectile?',
      rows: [
        {
          cue: 'What is a projectile, and what force acts on it in flight?',
          notes: [
            'A **projectile** is any object that moves through the air with **only gravity** acting on it (air resistance ignored).',
            'There is **no forward force** after it leaves the hand, foot or launcher. It keeps moving forward because nothing horizontal stops it.',
          ],
        },
        {
          cue: 'What shape is a projectile\'s path?',
          notes: ['A **parabola**: steady sideways motion combined with accelerating vertical motion.'],
        },
      ],
      ixl: [],
      ixlNote: 'No IXL skill covers the definition. Use The Physics Classroom Concept Builder "Projectile Mathematics" and the tutorial page "What is a Projectile?".',
    },
    {
      title: 'Independence of Horizontal and Vertical Motion',
      rows: [
        {
          cue: 'What happens to the horizontal velocity during the flight?',
          notes: ['**It stays constant** because there is no horizontal force: **aₓ = 0**, so **Δx = vₓt**.'],
        },
        {
          cue: 'What happens to the vertical velocity during the flight?',
          notes: [
            'It changes by **9.8 m/s every second, downward**, for the whole flight: **a_y = −9.8 m/s²**.',
            'Use the free-fall equations with the vertical component only.',
          ],
        },
        {
          cue: 'What is the only quantity the horizontal and vertical motions share?',
          notes: ['**Time.** Solve for t in one direction and use it in the other.'],
        },
        {
          cue: 'What are the velocity and acceleration at the top of the path?',
          notes: [
            'v_y = 0, so the velocity is **horizontal and equal to vₓ** (not zero).',
            'Acceleration is still **9.8 m/s² downward**.',
          ],
        },
        {
          cue: 'A ball is dropped and another is launched horizontally from the same height at the same moment. Which lands first?',
          notes: ['**They land together.** Both start with v_y = 0 and fall the same height with the same acceleration. Horizontal speed does not change fall time.'],
        },
      ],
      ixl: [['Physics', 'E.1', 'Solve projectile motion problems given components of velocity']],
    },
    {
      title: 'Horizontally Launched Projectiles',
      rows: [
        {
          cue: 'What are the steps for a horizontal-launch problem?',
          notes: [
            '1. Vertical first: v_y starts at 0, so **Δy = ½gt²** gives the time.',
            '2. Horizontal: **Δx = vₓt** gives the range.',
          ],
        },
        {
          cue: 'A ball rolls off a 1.25 m high table at 3.0 m/s. How long is it in the air, and how far from the table does it land?',
          notes: [
            'Vertical: t = √(2 × 1.25 ÷ 9.8) = √0.255 = **0.51 s**.',
            'Horizontal: Δx = 3.0 × 0.505 = **1.5 m**.',
            'At landing: v_y = 9.8 × 0.505 = 4.95 m/s, vₓ = 3.0 m/s, speed = √(3.0² + 4.95²) = **5.8 m/s**.',
          ],
        },
        {
          cue: 'If the ball left the same table twice as fast, what would change?',
          notes: ['Fall time is the **same** (same height). The range **doubles** because Δx = vₓt.'],
        },
      ],
      ixl: [['Physics', 'E.1', 'Solve projectile motion problems given components of velocity']],
    },
    {
      title: 'Projectiles Launched at an Angle',
      rows: [
        {
          cue: 'A ball is kicked at 20 m/s, 30° above level ground. Find the time in the air, maximum height and range.',
          notes: [
            'Components: vₓ = 17.3 m/s, v_y = 10.0 m/s.',
            'Time to top: t = v_y ÷ g = 10.0 ÷ 9.8 = 1.02 s. Total time = **2.04 s**.',
            'Maximum height: v_y² ÷ (2g) = 100 ÷ 19.6 = **5.1 m**.',
            'Range: vₓ × total time = 17.3 × 2.04 = **35 m**.',
          ],
        },
        {
          cue: 'Which launch angle gives the greatest range on level ground?',
          notes: [
            '**45°** (no air resistance).',
            'Angles that add to 90° give the **same range**: 30° and 60°, 20° and 70°. The steeper one goes higher and stays up longer.',
          ],
        },
        {
          cue: 'What is symmetric about a projectile that lands at its launch height?',
          notes: ['**Time up = time down**, and it lands with the **same speed** it was launched with, at the same angle below horizontal.'],
        },
      ],
      ixl: [['Physics', 'E.2', 'Solve projectile motion problems given magnitude and direction of velocity']],
    },
    {
      title: 'Labs and Measurement',
      rows: [
        {
          cue: 'In a marble-off-the-table lab, how do you predict where the marble lands?',
          notes: [
            'Measure the table height and find the fall time with **t = √(2h ÷ g)**. Measure the launch speed on the table (distance ÷ time). Predict **range = speed × fall time**, place a target, then test.',
            '**Independent variable:** launch speed (or table height). **Dependent variable:** range.',
          ],
        },
      ],
      ixl: [['Physics', 'A.2', 'Identify independent and dependent variables'], ['Physics', 'B.4', 'Calculations with significant figures']],
    },
  ],
  tricks: [
    '**Horizontal: constant velocity. Vertical: free fall. Time connects them.**',
    '**SOH CAH TOA:** sine goes with the vertical component, cosine with the horizontal (angle from horizontal).',
    '**Make an x | y table** of knowns before choosing an equation.',
    '**At the top: v_y = 0, v = vₓ, a = 9.8 m/s² down.**',
    '**45° for maximum range; angles that add to 90° tie.**',
  ],
  mnemonics: [
    ['SOH CAH TOA', 'Use to find components (sin for vertical, cos for horizontal when the angle is from the horizontal).'],
    ['x | y table of knowns', 'Use at the start of every projectile problem to keep horizontal and vertical numbers apart.'],
    ['Time is the bridge', 'Use when one direction has enough information to find t and the other does not.'],
    ['3-4-5 triangle', 'Use to check component answers quickly (components 3 and 4 give 5).'],
  ],
  summary:
    'A projectile moves under gravity alone. Its horizontal velocity never changes and its vertical motion is free fall, so the two directions are solved separately and joined by the time of flight. Break the launch velocity into components, use free-fall equations vertically and Δx = vₓt horizontally. The path is a parabola. At the top the projectile still moves horizontally and still accelerates downward at 9.8 m/s².',
  visuals: [
    { img: 'components.png', says: 'A launch velocity is the diagonal of a right triangle whose sides are the horizontal and vertical components.', rule: 'vₓ = v cos θ, v_y = v sin θ' },
    { img: 'trajectory.png', says: 'Along the path the horizontal velocity arrow stays the same length while the vertical arrow shrinks, reaches zero at the top, then grows downward.', rule: 'aₓ = 0, a_y = −9.8 m/s²' },
    { img: 'drop-vs-launch.png', says: 'A dropped ball and a horizontally launched ball are at the same height at every instant, so they land together.', rule: 'Δy = ½gt² for both' },
    { img: 'angles.png', says: 'Launches at 30° and 60° with the same speed land at the same spot; 45° goes farthest.', rule: 'Maximum range at 45°' },
  ],
  noIxl: 'The independence of horizontal and vertical motion has no IXL skill. Use The Physics Classroom Concept Builders in the "Vectors and Projectiles" set and the PhET Projectile Motion simulation.',
  resources: [
    ['The Physics Classroom: Vectors and Projectiles tutorial', 'https://www.physicsclassroom.com/class/vectors', 'Lessons on components and both launch types.'],
    ['The Physics Classroom Concept Builders: Vectors and Projectiles', 'https://www.physicsclassroom.com/Concept-Builders/Vectors-and-Projectiles', 'Self-checking practice on components and projectile reasoning.'],
    ['PhET simulation: Projectile Motion', 'https://phet.colorado.edu/en/simulations/projectile-motion', 'Change angle, speed and height and see the path and velocity vectors.'],
    ['OpenStax High School Physics, chapter 5', 'https://openstax.org/details/books/physics', 'Reading and problems on vectors and projectiles.'],
    ['Khan Academy: Two-dimensional motion', 'https://www.khanacademy.org/science/physics/two-dimensional-motion', 'Worked video examples of angled launches.'],
  ],
  practice: [
    ['A stone is thrown horizontally at 12 m/s from a 45 m cliff. How long is it in the air and how far from the base does it land?', 't = √(2 × 45 ÷ 9.8) = 3.03 s; range = 12 × 3.03 = 36 m.'],
    ['Find the horizontal and vertical components of a 25 m/s velocity at 37° above horizontal.', 'vₓ = 25 cos 37° = 20 m/s; v_y = 25 sin 37° = 15 m/s.'],
    ['A ball is launched at 14 m/s at 45° on level ground. Find the time of flight, range and maximum height.', 'vₓ = v_y = 9.9 m/s; time = 2 × 9.9 ÷ 9.8 = 2.0 s; range = 9.9 × 2.02 = 20 m; height = 9.9² ÷ 19.6 = 5.0 m.'],
    ['A marble leaves a 0.80 m high table and lands 1.2 m from its edge. How fast was it rolling?', 't = √(2 × 0.80 ÷ 9.8) = 0.404 s; v = 1.2 ÷ 0.404 = 3.0 m/s.'],
    ['Two balls are launched at the same speed, one at 20° and one at 70°. Compare their ranges and times in the air.', 'Same range (the angles add to 90°). The 70° ball goes higher and stays in the air longer.'],
  ],
  realWorld: [
    'Sports: basketball free throws, soccer goal kicks and why long jumpers take off below 45°.',
    'Emergency and aid drops: a package released from a moving aircraft keeps the aircraft\'s forward velocity.',
    'Water fountains and fire hoses: reading launch angle and range from the arc.',
    'Space flight: an orbit is a projectile that keeps missing the Earth (link to semester 2 gravity).',
  ],
  objectives: [
    ['P1', 'Resolve a velocity into components and recombine components into a magnitude and angle.', 'Cues in section 1; quiz Q9; practice 2; IXL C.2'],
    ['P2', 'Explain the independence of horizontal and vertical motion and identify the forces on a projectile.', 'Cues in sections 2–3; quiz Q1–Q5'],
    ['P3', 'Solve horizontally launched projectile problems.', 'Cues in section 4; quiz Q6; practice 1, 4; marble lab prediction'],
    ['P4', 'Solve angled-launch problems for time, height and range.', 'Cues in section 5; quiz Q7, Q8, Q10; practice 3; IXL E.2'],
  ],
  quiz: [
    {
      q: 'One ball is dropped and an identical ball is launched horizontally from the same height at the same instant. Ignoring air resistance, which hits the ground first?',
      choices: ['They hit at the same time', 'The dropped ball', 'The launched ball', 'It depends on the launch speed'],
      why: 'Both start with zero vertical velocity and fall the same height with the same acceleration. Horizontal motion does not affect the fall time.',
      miss: 'Thinking horizontal speed keeps an object in the air longer.',
    },
    {
      q: 'A ball is kicked at an angle. At the highest point of its path, which statement is true? (Ignore air resistance.)',
      choices: [
        'Its velocity is horizontal and its acceleration is 9.8 m/s² downward',
        'Its velocity and acceleration are both zero',
        'Its velocity is zero and its acceleration is 9.8 m/s² downward',
        'Its velocity is horizontal and its acceleration is zero',
      ],
      why: 'Only the vertical part of the velocity is zero at the top. The ball still moves sideways, and gravity never switches off.',
      miss: 'Thinking the ball stops, or gravity stops, at the top.',
    },
    {
      q: 'What happens to the horizontal velocity of a projectile during its flight? (Ignore air resistance.)',
      choices: ['It stays constant', 'It decreases steadily', 'It increases steadily', 'It drops to zero at the top'],
      why: 'No horizontal force acts, so there is no horizontal acceleration. Only the vertical velocity changes.',
      miss: 'Thinking the projectile "runs out" of forward motion.',
    },
    {
      q: 'A ball has just left a thrower\'s hand. Ignoring air resistance, which forces act on it?',
      choices: [
        'Only gravity, downward',
        'Gravity and the force of the throw',
        'Only the force of the throw',
        'Gravity down and a steadily shrinking forward force',
      ],
      why: 'The hand\'s push ends when contact ends. In flight the only force is gravity. The ball keeps moving forward because of its inertia, not a force.',
      miss: 'Believing a "force of the throw" travels with the object.',
    },
    {
      q: 'A plane flying level at constant velocity releases a package. Ignoring air resistance, where is the package when it hits the ground?',
      choices: ['Directly below the plane', 'Far behind the plane', 'Directly below the release point', 'Ahead of the plane'],
      why: 'The package keeps the plane\'s horizontal velocity while it falls, so it stays under the plane the whole way down.',
      miss: 'Thinking a released object loses its forward velocity and falls straight down.',
    },
    {
      q: 'A ball rolls off a table at 2 m/s. It is repeated at 4 m/s. How do the time in the air and the landing distance change?',
      choices: [
        'Same time in the air; lands twice as far away',
        'Twice the time in the air; lands twice as far away',
        'Twice the time in the air; lands four times as far away',
        'Half the time in the air; lands the same distance away',
      ],
      why: 'Fall time depends only on height. With the same time and double the horizontal speed, the range doubles.',
      miss: 'Linking fall time to horizontal speed.',
    },
    {
      q: 'On level ground with no air resistance, which launch angle gives the greatest range for a given launch speed?',
      choices: ['45°', '30°', '60°', '90°'],
      why: '45° is the best balance between time in the air and horizontal speed. Lower angles land too soon and higher angles move sideways too slowly.',
      miss: 'Assuming a higher launch always travels farther.',
    },
    {
      q: 'Two balls are launched at the same speed, one at 30° and one at 60°. Ignoring air resistance, how do they compare?',
      choices: [
        'Same range; the 60° ball is in the air longer',
        'The 30° ball goes farther',
        'The 60° ball goes farther',
        'Same range and same time in the air',
      ],
      why: 'Angles that add to 90° give the same range. The steeper launch has more vertical velocity, so it rises higher and stays up longer.',
      miss: 'Not knowing that complementary angles give equal ranges.',
    },
    {
      q: 'A ball is launched at 20 m/s at 30° above horizontal. What is its initial vertical velocity?',
      choices: ['10 m/s', '17.3 m/s', '20 m/s', '30 m/s'],
      why: 'Vertical component = v sin θ = 20 × sin 30° = 10 m/s. The 17.3 m/s is the horizontal component (v cos θ).',
      miss: 'Swapping sine and cosine.',
    },
    {
      q: 'A ball is launched from level ground at 25 m/s and lands back on level ground. Ignoring air resistance, what is its speed just before landing?',
      choices: ['25 m/s', 'Less than 25 m/s', 'More than 25 m/s', 'It depends on the launch angle'],
      why: 'The path is symmetric. Horizontal velocity never changes, and the vertical velocity returns with the same size, pointing down. The speed is 25 m/s at any angle.',
      miss: 'Thinking the projectile lands slower (or faster) than it was launched.',
    },
  ],
};
