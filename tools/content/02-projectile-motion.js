module.exports = {
  num: 2, slug: '02-projectile-motion', title: 'Projectile Motion', pacing: 'Weeks 5–7',
  subtitle: '11th Grade Physics | Semester 1, Unit 2 | Vectors, components, horizontal and angled launches',
  eq: 'Why does a thrown object follow a curved path, and how can we predict where it will land?',
  ngss: [
    ['HS-PS2-1', 'Applies Newton\'s second law to an object with one force (gravity) acting on it. The standard\'s assessment boundary is one-dimensional motion, so two-dimensional calculations here extend beyond what the state test requires.'],
    ['SEP: Using Mathematics and Computational Thinking; Developing and Using Models', 'Treat horizontal and vertical motion as two separate one-dimensional models linked by time.'],
  ],
  objectives: [
    ['P1', 'Resolve a vector into horizontal and vertical components and combine components into a resultant.'],
    ['P2', 'Explain why the horizontal and vertical motions of a projectile are independent.'],
    ['P3', 'Solve horizontally launched projectile problems for time of flight, range, and impact velocity.'],
    ['P4', 'Solve angle-launched projectile problems for time of flight, maximum height, and range.'],
    ['P5', 'Describe velocity and acceleration at any point on the trajectory, including the top.'],
    ['P6', 'Predict and test a landing point in the lab and account for sources of error.'],
  ],
  concepts: [
    ['Projectile', 'An object moving through the air with gravity as the only force acting on it.'],
    ['Trajectory', 'The curved (parabolic) path a projectile follows.'],
    ['Components', 'The horizontal (x) and vertical (y) parts of a vector: vx = v·cos θ, vy = v·sin θ.'],
    ['Independence of motion', 'Horizontal motion has constant velocity (ax = 0). Vertical motion is free fall (ay = −9.8 m/s²). Time is the only quantity they share.'],
    ['Range', 'The horizontal distance traveled before landing.'],
    ['Resultant', 'The single vector that equals the sum of two or more vectors.'],
  ],
  sections: [
    { title: 'Vectors and Components', group: 'vec', rows: [
      ['How do you break a velocity into horizontal and vertical components?', [
        'Draw a right triangle with the velocity as the hypotenuse and the angle θ measured from the horizontal.',
        '**vx = v·cos θ** (side next to the angle). **vy = v·sin θ** (side opposite the angle).',
        '**Worked example:** 20 m/s at 30° above horizontal. vx = 20 × cos 30° = **17.3 m/s**. vy = 20 × sin 30° = **10.0 m/s**.',
        'Sense check: 17.3² + 10.0² = 400 = 20². Make sure the calculator is in degree mode.']],
      ['How do you combine two perpendicular components into one resultant?', [
        'Magnitude from the Pythagorean theorem: **v = √(vx² + vy²)**.',
        'Direction from inverse tangent: **θ = tan⁻¹(vy ÷ vx)**.',
        '**Worked example:** vx = 3.0 m/s and vy = 4.0 m/s. v = √(9 + 16) = **5.0 m/s** at tan⁻¹(4 ÷ 3) = **53.1°** above horizontal.']],
    ], ixl: [['Physics C.2', 'Decompose and compose two-dimensional vectors'], ['Physics C.3', 'Add and subtract two-dimensional vectors: component form'], ['Precalculus Y.1', 'Find the magnitude of a vector'], ['Precalculus Y.3', 'Find the direction angle of a vector'], ['Precalculus Y.4', 'Find the component form of a vector from its magnitude and direction angle'], ['Precalculus Y.7', 'Add vectors'], ['Precalculus Y.9', 'Find the magnitude and direction of a vector sum']] },
    { title: 'What Is a Projectile?', group: 'core', rows: [
      ['What makes an object a projectile?', [
        'A **projectile** is any object moving through the air with **gravity as the only force** acting on it (air resistance ignored).',
        'Its path is called the **trajectory** and has the shape of a parabola.',
        'Examples: a kicked ball, a dropped package, a long jumper in the air.']],
      ['Which forces act on a ball after it leaves the thrower\'s hand?', [
        '**Only gravity**, pulling straight down.',
        'There is no "force of the throw" traveling with the ball. The hand\'s force ended when contact ended. The ball keeps moving forward because of inertia.']],
      ['Why are the horizontal and vertical motions independent?', [
        'Gravity pulls only vertically, so it changes only the vertical velocity.',
        '**Horizontal:** ax = 0, so vx stays constant. Use d = vx·t.',
        '**Vertical:** ay = −9.8 m/s², exactly like free fall. Use the kinematic equations.',
        '**Time** is the one quantity shared by both directions.']],
    ], ixlNote: 'No IXL skill covers the concept of independent horizontal and vertical motion. Use The Physics Classroom Concept Builders (Vectors and Projectiles) and the PhET Projectile Motion simulation.' },
    { title: 'Horizontally Launched Projectiles', group: 'core', rows: [
      ['For a horizontal launch, what are the starting velocities in each direction?', [
        '**vix = launch speed** (it stays constant for the whole flight).',
        '**viy = 0**, because the object is not moving up or down at launch.']],
      ['A bullet is fired horizontally at the same instant another is dropped from the same height. Which lands first?', [
        '**They land at the same time.**',
        'Both start with viy = 0 and both fall with the same 9.8 m/s² acceleration. The horizontal speed has no effect on the fall time.',
        'Fall time depends only on height: **t = √(2h ÷ g)**.']],
      ['A ball rolls off a 1.25 m high table at 3.0 m/s. How long is it in the air and how far from the table does it land?', [
        'Vertical (find time): h = ½·g·t², so t = √(2 × 1.25 ÷ 9.8) = √0.255 = **0.505 s**.',
        'Horizontal (find range): d = vx·t = 3.0 × 0.505 = **1.52 m**.',
        'Method: always split the givens into an x list and a y list, find time from one, and use it in the other.']],
    ], ixl: [['Physics E.1', 'Solve projectile motion problems given components of velocity']] },
    { title: 'Projectiles Launched at an Angle', group: 'core', rows: [
      ['What are the velocity and acceleration at the top of the path?', [
        'Vertical velocity is zero: **vy = 0**. Horizontal velocity is unchanged: **vx = vix**.',
        'So the projectile is still moving at the top (horizontally).',
        'Acceleration is still **9.8 m/s² downward**, the same as everywhere else on the path.']],
      ['A ball is kicked at 20 m/s at 30° above level ground. Find the time in the air, the maximum height, and the range.', [
        'Components: vix = 17.3 m/s, viy = 10.0 m/s.',
        'Time to top: t = viy ÷ g = 10.0 ÷ 9.8 = 1.02 s. Total time = 2 × 1.02 = **2.04 s**.',
        'Maximum height: h = viy² ÷ (2g) = 100 ÷ 19.6 = **5.10 m**.',
        'Range: d = vix × total time = 17.3 × 2.04 = **35.3 m**.']],
      ['Which launch angle gives the greatest range, and which angles give equal ranges?', [
        'On level ground with no air resistance, **45°** gives the greatest range.',
        'Angles that add to 90° (30° and 60°, or 20° and 70°) give the **same range**. The steeper one goes higher and stays in the air longer.',
        'A projectile that lands at its launch height lands with the same speed it was launched with.']],
    ], ixl: [['Physics E.2', 'Solve projectile motion problems given magnitude and direction of velocity']] },
    { title: 'Labs and Measurement', group: 'lab', rows: [
      ['In a marble-off-the-table lab, how do you predict where the marble lands?', [
        'Measure the table height h and the launch speed vx (time the marble over a measured distance on the table: v = d ÷ t, or use a photogate).',
        'Fall time: **t = √(2h ÷ g)**. Predicted range: **d = vx·t**.',
        'Place a target at the predicted spot, then launch and compare.']],
      ['What are the independent and dependent variables, and what causes error?', [
        '**Independent variable:** launch speed (or table height). **Dependent variable:** range.',
        'Controlled: same marble, same launch point, level table.',
        'Common sources of error: timing the launch speed by hand, a ramp that does not end level, and air resistance. Percent error = |measured − predicted| ÷ predicted × 100.']],
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics B.4', 'Calculations with significant figures']] },
  ],
  tricks: [
    ['SOH CAH TOA: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.', 'Finding components or angles in any vector triangle.'],
    ['Keep x and y in separate lists. Time is the only thing they share.', 'Setting up every projectile problem.'],
    ['Horizontal: constant velocity. Vertical: free fall.', 'Deciding which equation applies in each direction.'],
    ['At the top, vy = 0 (not v = 0).', 'Maximum height and time-to-top questions.'],
    ['45° for maximum range; angles adding to 90° land in the same spot.', 'Level-ground range comparisons.'],
  ],
  summary: 'A projectile is an object with gravity as its only force. Because gravity acts only vertically, the motion splits into two independent parts: constant velocity horizontally and free fall vertically, linked by the time in the air. Breaking the launch velocity into components with sine and cosine turns one hard two-dimensional problem into two one-dimensional problems solved with the kinematics from Unit 1.',
  visuals: [
    ['p-traj.png', 'Velocity components along a trajectory: the horizontal arrow never changes; the vertical arrow shrinks, reaches zero at the top, then grows downward.', 'vx constant; vy changes by 9.8 m/s each second'],
    ['p-comp.png', 'A launch velocity drawn as a right triangle with its two components.', 'vx = v·cos θ, vy = v·sin θ'],
    ['p-drop.png', 'A dropped ball and a horizontally launched ball shown at equal time intervals: they are always at the same height.', 'Fall time depends only on height: t = √(2h ÷ g)'],
    ['p-angle.png', 'Trajectories at 30°, 45°, and 60° with the same launch speed.', '45° gives maximum range; 30° and 60° land together'],
  ],
  noIxl: 'Independence of horizontal and vertical motion, trajectory diagrams, and launch-angle comparisons.',
  resources: [
    ['The Physics Classroom: Vectors and Projectiles tutorial', 'https://www.physicsclassroom.com/class/vectors', 'Covers components, horizontally launched and angle-launched projectiles step by step.'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Concept checks on vector components and projectile velocity.'],
    ['PhET: Projectile Motion', 'https://phet.colorado.edu/en/simulations/projectile-motion', 'Change angle, speed, and height and watch the trajectory and velocity vectors.'],
    ['Khan Academy: High school physics', 'https://www.khanacademy.org/science/highschool-physics', 'Video lessons on two-dimensional motion and vectors.'],
    ['OpenStax Physics (free textbook)', 'https://openstax.org/details/books/physics', 'Chapter 5 covers motion in two dimensions.'],
    ['IXL Physics and Precalculus', 'https://www.ixl.com/science/physics', 'Physics C.2, C.3, E.1, E.2 and Precalculus section Y (two-dimensional vectors).'],
  ],
  practice: [
    ['Find the horizontal and vertical components of a 25 m/s velocity directed 37° above the horizontal.', 'vx = 25 cos 37° ≈ 20.0 m/s; vy = 25 sin 37° ≈ 15.0 m/s.'],
    ['A ball rolls off a 0.80 m high table at 2.0 m/s. How far from the table does it land?', 't = √(2 × 0.80 ÷ 9.8) = 0.404 s. d = 2.0 × 0.404 = 0.81 m.'],
    ['A stone is thrown horizontally at 12 m/s from a 44.1 m cliff. Find the time of flight, the range, and the speed at impact.', 't = √(2 × 44.1 ÷ 9.8) = 3.0 s. Range = 12 × 3.0 = 36 m. vy = 9.8 × 3.0 = 29.4 m/s, so speed = √(12² + 29.4²) = 31.8 m/s.'],
    ['A soccer ball is kicked at 18 m/s at 40° above level ground. Find the time in the air, maximum height, and range.', 'vix = 13.8 m/s, viy = 11.6 m/s. Time = 2 × 11.6 ÷ 9.8 = 2.36 s. Height = 11.6² ÷ 19.6 = 6.83 m. Range = 13.8 × 2.36 = 32.6 m.'],
    ['Two balls are launched at the same speed, one at 30° and one at 60°. Compare their ranges, heights, and times in the air.', 'Same range (the angles add to 90°). The 60° ball goes higher and stays in the air longer.'],
    ['A plane flying level at 50 m/s at an altitude of 490 m drops a package. How long does it fall, how far forward does it travel, and where is the plane when it lands?', 't = √(2 × 490 ÷ 9.8) = 10 s. It travels 50 × 10 = 500 m forward. Ignoring air resistance, the plane is directly above the package when it lands.'],
  ],
  realWorld: [
    'Sports: basketball free throws, soccer kicks, and long jump all trade launch angle against speed.',
    'Emergency supply drops: pilots must release the package before they are over the target.',
    'Firefighting: aiming a hose so the water stream reaches a window.',
    'Video game physics engines update x and y motion separately each frame, exactly as in this unit.',
    'Engineering: designing water fountains, ski jumps, and stunt ramps.',
  ],
  quiz: [
    { q: 'A bullet is fired horizontally from a rifle at the same instant an identical bullet is dropped from the same height. Ignoring air resistance, which hits the level ground first?', c: ['They hit at the same time', 'The dropped bullet', 'The fired bullet', 'It depends on the speed of the fired bullet'], trap: 'It feels as if the fast bullet should stay up longer.', why: 'Both start with zero vertical velocity and fall with the same 9.8 m/s² acceleration. Horizontal speed does not change the fall time.' },
    { q: 'A ball is kicked at an angle. At the very top of its path, its velocity is:', c: ['Horizontal and not zero', 'Zero', 'Straight down', 'Straight up'], trap: 'Students carry over "v = 0 at the top" from straight-up throws.', why: 'Only the vertical part of the velocity is zero at the top. The horizontal part is unchanged, so the ball is still moving sideways.' },
    { q: 'What is the acceleration of a projectile at the top of its path? (Ignore air resistance.)', c: ['9.8 m/s² downward', 'Zero', '9.8 m/s² horizontally', 'It depends on the launch angle'], trap: 'Students link "top of the path" with "zero acceleration".', why: 'Gravity is the only force for the whole flight, so the acceleration is 9.8 m/s² downward at every point, including the top.' },
    { q: 'Ignoring air resistance, what happens to the horizontal velocity of a projectile during its flight?', c: ['It stays constant', 'It decreases steadily', 'It increases steadily', 'It decreases going up and increases coming down'], trap: 'Students expect the object to "run out" of forward speed.', why: 'No force acts horizontally, so horizontal acceleration is zero and horizontal velocity cannot change.' },
    { q: 'After a baseball leaves the pitcher\'s hand, which forces act on it? (Ignore air resistance.)', c: ['Gravity only', 'Gravity and the force of the throw', 'The force of the throw only', 'No forces'], trap: 'Students believe a forward force must travel with the ball to keep it moving.', why: 'The hand\'s force ends when contact ends. The ball keeps moving forward because of inertia; gravity is the only force acting.' },
    { q: 'A plane flying at constant velocity drops a supply crate. Ignoring air resistance, where does the crate land relative to the plane?', c: ['Directly below the plane', 'Behind the plane', 'Ahead of the plane', 'Directly below the point where it was released'], trap: 'Students picture the crate falling straight down from the release point.', why: 'The crate keeps the plane\'s horizontal velocity, so it stays under the plane as it falls. To someone on the ground its path is a parabola.' },
    { q: 'A ball is thrown horizontally at 5.0 m/s from a cliff 19.6 m high. How far from the base of the cliff does it land?', c: ['10 m', '98 m', '5.0 m', '20 m'], trap: 'Students multiply speed by height, or forget to find the time first.', why: 'Time from the vertical motion: t = √(2 × 19.6 ÷ 9.8) = 2.0 s. Range from the horizontal motion: 5.0 × 2.0 = 10 m.' },
    { q: 'Two balls are launched from level ground at the same speed, one at 30° and one at 60°. Ignoring air resistance, which lands farther away?', c: ['They land the same distance away', 'The 30° ball', 'The 60° ball', 'It cannot be determined'], trap: 'Students assume a higher or a flatter throw must go farther.', why: 'Launch angles that add to 90° give the same range. The 60° ball goes higher and is in the air longer, but its horizontal speed is lower.' },
    { q: 'A ball is launched at 20 m/s at 30° above the horizontal. What is the vertical component of its launch velocity?', c: ['10 m/s', '17.3 m/s', '20 m/s', '11.5 m/s'], trap: 'Students swap sine and cosine.', why: 'The vertical component is opposite the angle: vy = 20 × sin 30° = 10 m/s. (17.3 m/s is the horizontal component, 20 × cos 30°.)' },
    { q: 'A marble rolls off a table at speed v and lands a distance d away. If it rolls off the same table at 2v, it:', c: ['Takes the same time to fall and lands 2d away', 'Takes twice as long to fall and lands 2d away', 'Takes the same time to fall and lands d away', 'Takes half the time to fall and lands d away'], trap: 'Students think moving faster changes the time in the air.', why: 'Fall time depends only on the table height. With the same time and double the horizontal speed, the range doubles.' },
  ],
};
