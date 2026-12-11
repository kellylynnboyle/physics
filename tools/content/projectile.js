const X = require('./ixl');

module.exports = {
  id: 'projectile',
  num: 2,
  dir: '02-projectile-motion',
  title: 'Projectile Motion',
  subtitle: 'Physics | Semester 1, Unit 2 | Vector components, horizontal launches, angled launches, range',
  pacing: '3 weeks',
  ngss: ['HS-PS2-1 (supporting)', 'HS-PS2-4 (connection)'],
  ngssNote: 'Projectile motion applies HS-PS2-1: gravity is the only force, so the acceleration is 9.8 m/s² downward and zero horizontally. It also previews HS-PS2-4 (gravity as the force that shapes the path) and leans on the practice "Using Mathematics and Computational Thinking".',
  essentialQuestion: 'Why does a launched object follow a curved path, and how can we predict where it lands?',
  targets: [
    'I can break a velocity vector into horizontal and vertical components.',
    'I can explain why horizontal and vertical motion are independent.',
    'I can solve horizontally launched projectile problems.',
    'I can find time of flight, maximum height and range for an angled launch.',
    'I can predict how launch angle and launch speed change the path.',
  ],
  concepts: [
    ['Vector components', 'Any velocity can be split into a horizontal part (vₓ) and a vertical part (v_y).'],
    ['Projectile', 'An object moving under gravity alone after it is launched.'],
    ['Independence of motion', 'Horizontal and vertical motions do not affect each other. Time is the only thing they share.'],
    ['Horizontal motion', 'No horizontal force, so vₓ stays constant.'],
    ['Vertical motion', 'Free fall: v_y changes by 9.8 m/s each second.'],
    ['Trajectory', 'The curved (parabolic) path of a projectile.'],
    ['Range and launch angle', 'Range is the horizontal distance; on level ground 45° gives the longest range.'],
  ],
  objectives: [
    ['P1', 'Resolve a vector into components and rebuild it from components.', 'Finds vₓ and v_y from a speed and angle, and finds speed and angle from components.'],
    ['P2', 'Explain the independence of horizontal and vertical motion.', 'Correctly predicts that a dropped ball and a horizontally launched ball land together, with a reason.'],
    ['P3', 'Solve horizontally launched projectile problems.', 'Uses the height to find time, then the time to find range, with separate x and y lists.'],
    ['P4', 'Solve angled-launch problems on level ground.', 'Finds time of flight, maximum height and range from launch speed and angle.'],
    ['P5', 'Describe velocity and acceleration at any point on the path.', 'States that at the top v_y = 0, vₓ is unchanged and a = 9.8 m/s² down.'],
    ['P6', 'Predict and test a landing point in a lab.', 'Prediction is within 10% of the measured range, with sources of error named.'],
  ],
  sections: [
    {
      title: 'Vectors and Components',
      rows: [
        { cue: 'How do you find the components of a velocity vector?', notes: [
          'A velocity at an angle θ above the horizontal splits into two perpendicular parts:',
          '**vₓ = v cos θ** (horizontal) and **v_y = v sin θ** (vertical).',
          'Worked: 20 m/s at 30°. vₓ = 20 cos 30° = **17.3 m/s**. v_y = 20 sin 30° = **10.0 m/s**.',
          'Set the calculator to **degree mode** first.',
        ] },
        { cue: 'How do you get speed and direction back from the components?', notes: [
          'Speed from the Pythagorean theorem: **v = √(vₓ² + v_y²)**. Angle from **tan θ = v_y ÷ vₓ**.',
          'Worked: vₓ = 12 m/s and v_y = 5 m/s. v = √(144 + 25) = **13 m/s**. θ = tan⁻¹(5 ÷ 12) = **22.6°** above horizontal.',
        ] },
      ],
      ixl: [X.pC2, X.pC3, X.y1, X.y3, X.y4, X.y9],
    },
    {
      title: 'Independence of Horizontal and Vertical Motion',
      rows: [
        { cue: 'What is a projectile, and what forces act on it?', notes: [
          'A **projectile** is any object that, once launched, moves under **gravity only** (ignore air resistance).',
          'There is **no force of the throw** after release. The only force is F_grav, straight down.',
        ] },
        { cue: 'What happens to vₓ and v_y during the flight?', notes: [
          '**Horizontal:** no horizontal force, so aₓ = 0 and **vₓ stays constant**. Use d = vₓt.',
          '**Vertical:** gravity gives a_y = 9.8 m/s² down, so **v_y changes by 9.8 m/s every second**. Use the kinematic equations.',
          'The two motions are **independent**. **Time** is the only quantity they share.',
        ] },
        { cue: 'A ball is dropped and another is launched horizontally from the same height. Which lands first?', notes: [
          '**They land at the same time.** Both start with v_y = 0 and both fall with the same 9.8 m/s² acceleration.',
          'The launched ball lands farther away, but sideways speed does not change how long the fall takes.',
        ] },
      ],
      ixl: [X.pE1],
    },
    {
      title: 'Horizontally Launched Projectiles',
      rows: [
        { cue: 'What are the steps for a horizontal launch problem?', notes: [
          'Make two lists. **x:** vₓ, dₓ, t. **y:** starting v_y = 0, a = 9.8 m/s², d_y (the height), t.',
          'Step 1: get the **time from the height**: d_y = ½gt², so **t = √(2d_y ÷ g)**.',
          'Step 2: get the **range from the time**: **dₓ = vₓt**.',
        ] },
        { cue: 'A ball rolls off a 1.25 m high table at 3.0 m/s. Where does it land?', notes: [
          'y: t = √(2 × 1.25 ÷ 9.8) = √0.255 = **0.505 s**.',
          'x: dₓ = (3.0)(0.505) = **1.52 m** from the base of the table.',
          'Sense check: a faster roll would land farther out but take the same 0.505 s.',
        ] },
        { cue: 'How fast is it moving when it lands?', notes: [
          'vₓ is still 3.0 m/s. v_y = gt = (9.8)(0.505) = 4.95 m/s down.',
          'Speed = √(3.0² + 4.95²) = √(9.0 + 24.5) = **5.8 m/s**.',
        ] },
      ],
      ixl: [X.pE1, X.pD4],
    },
    {
      title: 'Projectiles Launched at an Angle',
      rows: [
        { cue: 'What are the velocity and acceleration at the top of the path?', notes: [
          'At the top, **v_y = 0** but the projectile is **still moving sideways at vₓ**. The velocity is not zero.',
          'The acceleration is **9.8 m/s² down** at the top, the same as everywhere else on the path.',
        ] },
        { cue: 'How do you find time of flight, maximum height and range?', notes: [
          'First split the launch velocity into vₓ and v_y.',
          '**Time up** = v_y ÷ g. On level ground, **total time = 2 × time up**.',
          '**Maximum height** = v_y² ÷ (2g). **Range** = vₓ × total time.',
        ] },
        { cue: 'A ball is kicked at 20 m/s at 30° above level ground. Find the flight time, height and range.', notes: [
          'Components: vₓ = 17.3 m/s, v_y = 10.0 m/s.',
          'Time up = 10.0 ÷ 9.8 = 1.02 s, so total time = **2.04 s**.',
          'Maximum height = 10.0² ÷ (2 × 9.8) = **5.10 m**.',
          'Range = (17.3)(2.04) = **35.3 m**.',
        ] },
      ],
      ixl: [X.pE2],
    },
    {
      title: 'Launch Angle and Range',
      rows: [
        { cue: 'Which launch angle gives the greatest range on level ground?', notes: [
          '**45°** gives the maximum range (no air resistance, landing at launch height).',
          'Angles that add to 90° (**complementary angles**, such as 30° and 60°) give the **same range**.',
          'The steeper one goes higher and stays in the air longer; the flatter one gets there sooner.',
        ] },
        { cue: 'How does launch speed change the range?', notes: [
          'For the same angle, **doubling the launch speed gives four times the range**: it doubles both vₓ and the time in the air.',
        ] },
      ],
      ixl: [X.pE2],
      ixlNote: 'No separate IXL skill covers angle and range. Test your predictions with the PhET Projectile Motion simulation.',
    },
    {
      title: 'Labs and Measurement',
      rows: [
        { cue: 'How do you predict where a marble rolling off a table will land?', notes: [
          'Suggested lab: roll a marble down a ramp onto a table. Time it across a measured length of table to get **vₓ = d ÷ t**.',
          'Measure the table height, then predict: **t = √(2h ÷ g)** and **range = vₓt**. Place a paper target, then test.',
          '**Independent variable:** launch speed (release height on the ramp). **Dependent variable:** range. **Controlled:** table height.',
          'Compare prediction and result with percent error = |measured − predicted| ÷ predicted × 100.',
        ] },
      ],
      ixl: [X.pA2, X.pB4],
    },
  ],
  mnemonics: [
    ['SOH CAH TOA', 'Splitting a velocity into components: cos goes with the side next to the angle, sin with the side opposite.'],
    ['x and y are separate; only time is shared', 'Setting up any projectile problem. Make two lists.'],
    ['vₓ never changes; v_y changes by 9.8 m/s each second', 'Describing the velocity at any point on the path.'],
    ['At the top, v_y = 0 but vₓ and g are still there', 'Questions about the highest point.'],
    ['45° for maximum range; complementary angles tie', 'Range comparison questions on level ground.'],
    ['Height sets the time', 'Horizontal launches: find t from the vertical list first.'],
  ],
  summary: 'A projectile is an object moving under gravity alone. Its motion is two simple motions happening at the same time: constant velocity horizontally, because nothing pushes sideways, and free fall vertically, because gravity pulls down at 9.8 m/s². The two share only the time. Split the launch velocity into components, use the vertical motion to find the time, then use that time to find how far it travels horizontally. Together the two motions make the curved, parabolic path.',
  visuals: [
    ['proj-comp.png', 'A launch velocity splits into a horizontal and a vertical component.', 'vₓ = v cos θ, v_y = v sin θ'],
    ['proj-path.png', 'Along the path the horizontal arrow stays the same while the vertical arrow shrinks, reaches zero at the top, then grows downward.', 'vₓ constant; v_y changes 9.8 m/s each second'],
    ['proj-drop.png', 'A dropped ball and a horizontally launched ball are at the same height at every instant.', 'Same height, same fall time'],
    ['proj-angle.png', 'Same launch speed at 30°, 45° and 60°: 45° goes farthest, and 30° and 60° land at the same spot.', 'Maximum range at 45°'],
  ],
  noIxl: 'The independence of horizontal and vertical motion, launch angle vs. range, and velocity at the top of the path are concept questions with no IXL skill. Use the Physics Classroom Vectors and Projectiles Concept Builders.',
  resources: [
    ['The Physics Classroom: Vectors and Projectiles tutorial', 'https://www.physicsclassroom.com/class/vectors', 'Lessons 1 and 2 cover components and projectiles.'],
    ['Physics Classroom Concept Builders: Vectors and Projectiles', 'https://www.physicsclassroom.com/Concept-Builders/Vectors-and-Projectiles', 'Concept checks on components and trajectories.'],
    ['PhET: Projectile Motion', 'https://phet.colorado.edu/en/simulations/projectile-motion', 'Change angle, speed and height; show velocity component vectors.'],
    ['OpenStax Physics (high school), chapter 5', 'https://openstax.org/details/books/physics', 'Reading and practice on motion in two dimensions.'],
    ['Khan Academy: High School Physics', 'https://www.khanacademy.org/science/highschool-physics', 'Videos on two-dimensional motion and projectile problems.'],
    ['IXL Physics, sections C and E; Precalculus section Y', 'https://www.ixl.com/science/physics', 'Vector and projectile skill practice.'],
  ],
  applications: [
    'Sports: basketball free-throw arcs, soccer goal kicks, long jump takeoff angle.',
    'Water fountains and garden hoses: the stream traces the parabola.',
    'Airdrops of supplies: the package keeps the plane\'s forward speed as it falls.',
    'Stunt and ramp design: speed and angle needed to clear a gap.',
    'Forensics and accident reconstruction: finding launch speed from where an object landed.',
  ],
  problems: [
    ['Foundational', 'A soccer ball is kicked at 18 m/s at 40° above the ground. Find vₓ and v_y.', 'vₓ = 18 cos 40° = 13.8 m/s. v_y = 18 sin 40° = 11.6 m/s.'],
    ['Foundational', 'A projectile has vₓ = 8.0 m/s and v_y = 6.0 m/s. Find its speed and its angle above horizontal.', 'v = √(64 + 36) = 10 m/s. θ = tan⁻¹(6.0 ÷ 8.0) = 36.9°.'],
    ['Core', 'A stone is thrown horizontally at 12 m/s from a 20 m high cliff. Find the time in the air and how far from the base it lands.', 't = √(2 × 20 ÷ 9.8) = 2.02 s. dₓ = 12 × 2.02 = 24.2 m.'],
    ['Core', 'A marble leaves a 0.90 m high table and lands 0.60 m from its base. How fast was it rolling?', 't = √(2 × 0.90 ÷ 9.8) = 0.429 s. vₓ = 0.60 ÷ 0.429 = 1.4 m/s.'],
    ['Core', 'A golf ball is hit at 30 m/s at 35°. Find the time of flight and the range on level ground.', 'vₓ = 24.6 m/s, v_y = 17.2 m/s. Time = 2 × 17.2 ÷ 9.8 = 3.51 s. Range = 24.6 × 3.51 = 86.3 m.'],
    ['Core', 'For the golf ball above, find the maximum height.', 'Height = 17.2² ÷ (2 × 9.8) = 15.1 m.'],
    ['Challenge', 'A rescue plane flies level at 50 m/s, 100 m above the ground. How far before the target must it release a package?', 't = √(2 × 100 ÷ 9.8) = 4.52 s. Distance = 50 × 4.52 = 226 m before the target.'],
    ['Challenge', 'A ball is thrown at 15 m/s at 60°. Show that it lands at the same distance as a ball thrown at 15 m/s at 30°.', '60°: vₓ = 7.5 m/s, v_y = 13.0 m/s, time = 2.65 s, range = 19.9 m. 30°: vₓ = 13.0 m/s, v_y = 7.5 m/s, time = 1.53 s, range = 19.9 m.'],
  ],
  quiz: [
    { q: 'A bullet is fired horizontally over level ground. At the same instant, a second bullet is dropped from the same height. Ignoring air resistance, which hits the ground first?', c: ['The dropped bullet', 'The fired bullet', 'They hit at the same time', 'It depends on the speed of the fired bullet'], a: 2, why: 'Both start with zero vertical velocity and fall with the same 9.8 m/s² acceleration. Horizontal speed does not change the fall time.', trap: 'Thinking that moving sideways keeps an object in the air longer.' },
    { q: 'A ball is launched at an angle. At the top of its path, its velocity is', c: ['zero', 'horizontal and equal to vₓ', 'pointing straight down', 'equal to its launch velocity'], a: 1, why: 'Only the vertical part of the velocity is zero at the top. The horizontal part never changes.', trap: 'Saying the velocity is zero at the top, as it is for a straight-up throw.' },
    { q: 'What is the acceleration of a projectile at the top of its path?', c: ['Zero', '9.8 m/s² downward', '9.8 m/s² in the direction of motion', 'Less than 9.8 m/s², because it is turning around'], a: 1, why: 'Gravity is the only force for the whole flight, so the acceleration is 9.8 m/s² down at every point.', trap: 'Assuming the acceleration drops to zero where the vertical velocity is zero.' },
    { q: 'Ignoring air resistance, what happens to the horizontal velocity of a projectile during its flight?', c: ['It decreases steadily', 'It increases as the object falls', 'It stays constant', 'It decreases going up and increases coming down'], a: 2, why: 'No horizontal force acts, so there is no horizontal acceleration and vₓ stays the same.', trap: 'Thinking the object needs a forward force to keep moving forward.' },
    { q: 'A plane flying level at constant velocity drops a package. Ignoring air resistance, where is the package when it hits the ground?', c: ['Far behind the plane', 'Directly below the plane', 'Ahead of the plane', 'Directly below the point where it was released'], a: 1, why: 'The package keeps the plane\'s horizontal velocity, so it stays under the plane while it falls.', trap: 'Thinking the package loses its forward motion when released.' },
    { q: 'After a ball leaves a thrower\'s hand, which forces act on it? (Ignore air resistance.)', c: ['Gravity only', 'Gravity and the force of the throw', 'The force of the throw only', 'Gravity, plus a forward force that fades away'], a: 0, why: 'The hand stops pushing at release. A force needs contact (or gravity), and only gravity is left.', trap: 'Believing the "force of the throw" travels with the ball.' },
    { q: 'Two balls are launched at the same speed, one at 30° and one at 60°, over level ground. Which lands farther away?', c: ['The 30° ball', 'The 60° ball', 'They land the same distance away', 'Not enough information'], a: 2, why: 'Angles that add to 90° give the same range. The 60° ball goes higher and stays up longer, but has less horizontal speed.', trap: 'Assuming the steeper or the flatter launch must travel farther.' },
    { q: 'A ball rolls off a table at 2 m/s. A second ball rolls off the same table at 4 m/s. Compared with the first, the second ball', c: ['is in the air twice as long', 'is in the air half as long', 'is in the air the same time and lands twice as far', 'is in the air the same time and lands the same distance'], a: 2, why: 'The table height sets the fall time, so both take the same time. Range = vₓt, so double the speed gives double the range.', trap: 'Linking horizontal speed to time in the air.' },
    { q: 'A ball is launched at 20 m/s at 30° above horizontal. What is the vertical component of its velocity?', c: ['20 m/s', '17.3 m/s', '10 m/s', '9.8 m/s'], a: 2, why: 'v_y = v sin θ = 20 × sin 30° = 10 m/s. The 17.3 m/s value is the horizontal component.', trap: 'Swapping sine and cosine.' },
    { q: 'Over level ground with no air resistance, which launch angle gives the greatest range?', c: ['30°', '45°', '60°', '90°'], a: 1, why: '45° is the best balance of horizontal speed and time in the air. A 90° launch goes straight up and lands where it started.', trap: 'Choosing a steeper angle because it stays in the air longest.' },
  ],
};
