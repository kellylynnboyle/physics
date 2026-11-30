module.exports = {
  id: '02-projectile-motion', num: 2, title: 'Projectile Motion', short: 'Projectiles',
  subtitle: 'Physics | Semester 1, Unit 2 | Vectors, components, horizontal and angled launches',
  weeks: 'Weeks 5–7',
  ngss: [
    ['HS-PS2-1 (foundation)', 'Analyze data to support the claim that Newton\'s second law describes the relationship among net force, mass, and acceleration. A projectile is the case where the only force is gravity.'],
    ['SEP 2 and 5', 'Developing and using models; using mathematics and computational thinking (component model of two-dimensional motion).'],
    ['CCC: Cause and Effect; Systems and System Models', 'Gravity changes only the vertical motion.'],
  ],
  targets: [
    'I can break a vector into horizontal and vertical components and put components back together.',
    'I can explain why horizontal and vertical motions are independent.',
    'I can solve horizontally launched projectile problems.',
    'I can solve angled-launch problems for time, maximum height, and range.',
    'I can predict how launch angle and speed change a trajectory.',
  ],
  eq: 'Why does a thrown ball follow a curved path, and how can we predict where it will land?',
  concepts: [
    'Vector components: vx = v cos θ, vy = v sin θ; resultant from the Pythagorean theorem',
    'A projectile is an object acted on by gravity alone',
    'Independence of horizontal motion (constant velocity) and vertical motion (free fall)',
    'Horizontally launched projectiles: time of flight is set by height only',
    'Angled launches: time up, maximum height, range, symmetry',
    'Launch angle patterns: 45° gives maximum range; complementary angles give equal ranges',
  ],
  sections: [
    { h: '1. Vectors and Components', cues: [
      { q: 'How do you find the horizontal and vertical components of a velocity?', n: [
        'Draw a right triangle with the velocity as the hypotenuse and θ measured from the horizontal.',
        '**vx = v cos θ** (horizontal). **vy = v sin θ** (vertical).',
        'To go back: v = √(vx² + vy²) and θ = tan⁻¹(vy / vx).'] },
      { q: 'A ball is kicked at 20 m/s at 30° above the horizontal. What are vx and vy?', n: [
        'vx = 20 cos 30° = **17.3 m/s**.',
        'vy = 20 sin 30° = **10.0 m/s**.',
        'Sense check: √(17.3² + 10.0²) = 20 m/s, the original speed.'] },
      { q: 'How do you add two vectors that are at right angles?', n: [
        'Place them head to tail. The **resultant** runs from the start of the first to the end of the second.',
        'Size from the Pythagorean theorem; direction from tan⁻¹(opposite / adjacent).',
        'Example: 3 m east + 4 m north = 5 m at 53° north of east.'] },
    ], ixl: [['Physics C.2', 'Decompose and compose two-dimensional vectors'], ['Physics C.3', 'Add and subtract two-dimensional vectors: component form'], ['Precalculus Y.1', 'Find the magnitude of a vector'], ['Precalculus Y.2', 'Find the component form of a vector'], ['Precalculus Y.3', 'Find the direction angle of a vector'], ['Precalculus Y.4', 'Find the component form of a vector from its magnitude and direction angle'], ['Precalculus Y.5', 'Graph a resultant vector using the triangle method'], ['Precalculus Y.7', 'Add vectors'], ['Precalculus Y.9', 'Find the magnitude and direction of a vector sum'], ['Precalculus R.14', 'Solve a right triangle']] },

    { h: '2. What Is a Projectile?', cues: [
      { q: 'What is a projectile?', n: [
        'A **projectile** is any object that, once launched, is acted on by **gravity only** (air resistance ignored).',
        'Its curved path is called a **trajectory**, and its shape is a parabola.',
        'There is no "force of the throw" after the object leaves the hand.'] },
      { q: 'What are the horizontal and vertical accelerations of a projectile?', n: [
        'Horizontal: **ax = 0**, so vx stays constant for the whole flight.',
        'Vertical: **ay = 9.8 m/s² downward**, so vy changes by 9.8 m/s every second.',
        'The two motions are **independent**. The only thing they share is **time**.'] },
      { q: 'A ball is dropped and another is launched horizontally from the same height at the same instant. Which lands first?', n: [
        'They land **at the same time**.',
        'Both start with zero vertical velocity and both fall with the same 9.8 m/s² acceleration.',
        'Horizontal speed changes where the ball lands, not when.'] },
    ], ixl: [['Physics E.1', 'Solve projectile motion problems given components of velocity']] },

    { h: '3. Horizontally Launched Projectiles', cues: [
      { q: 'What are the starting conditions for a horizontal launch?', n: [
        'Initial vertical velocity **v₀y = 0**. Initial horizontal velocity = launch speed.',
        'Vertical: Δy = ½gt², so **t = √(2h / g)**.',
        'Horizontal: **Δx = vx · t**.'] },
      { q: 'A ball rolls off a 1.25 m high table at 3.0 m/s. How long is it in the air and how far from the table does it land?', n: [
        'Set up two columns. Horizontal: vx = 3.0 m/s, ax = 0. Vertical: v₀y = 0, Δy = 1.25 m, a = 9.8 m/s².',
        'Time (vertical column): t = √(2 × 1.25 ÷ 9.8) = √0.255 = **0.51 s**.',
        'Range (horizontal column): Δx = 3.0 × 0.505 = **1.5 m**.',
        'Sense check: half a second to fall about a meter is reasonable.'] },
      { q: 'If the same ball leaves the table twice as fast, what changes?', n: [
        'Time in the air: **no change** (same height).',
        'Horizontal distance: **doubles** (Δx = vx · t).'] },
    ], ixl: [['Physics E.1', 'Solve projectile motion problems given components of velocity']] },

    { h: '4. Projectiles Launched at an Angle', cues: [
      { q: 'What are the steps for an angled-launch problem that lands at launch height?', n: [
        '1. Find components: vx = v cos θ, vy = v sin θ.',
        '2. Time to the top: **t_up = vy / g**. Total time = **2 × t_up**.',
        '3. Maximum height: **H = vy² / (2g)**.',
        '4. Range: **R = vx × total time**.'] },
      { q: 'A ball is kicked at 20 m/s at 30°. Find the time in the air, the maximum height, and the range.', n: [
        'Components: vx = 17.3 m/s, vy = 10.0 m/s.',
        't_up = 10.0 ÷ 9.8 = 1.02 s, so total time = **2.04 s**.',
        'H = (10.0)² ÷ (2 × 9.8) = **5.1 m**.',
        'R = 17.3 × 2.04 = **35 m**.'] },
      { q: 'What are the velocity and acceleration at the top of the path?', n: [
        'Velocity at the top = **vx only** (horizontal). It is **not zero**; only vy is zero.',
        'Acceleration at the top = **9.8 m/s² downward**, the same as everywhere else.'] },
    ], ixl: [['Physics E.2', 'Solve projectile motion problems given magnitude and direction of velocity']] },

    { h: '5. Patterns in Trajectories', cues: [
      { q: 'Which launch angle gives the greatest range on level ground?', n: [
        '**45°** gives the maximum range (no air resistance, same launch and landing height).',
        'It is the best trade between time in the air (needs vy) and horizontal speed (needs vx).'] },
      { q: 'Which pairs of angles give the same range?', n: [
        '**Complementary angles** (they add to 90°): 30° and 60°, 20° and 70°, 15° and 75°.',
        'The steeper one goes higher and stays up longer; the shallower one is faster horizontally.'] },
      { q: 'How does the landing speed compare with the launch speed when the ball lands at launch height?', n: [
        'They are **equal**. The path is symmetric: time up = time down, and vy at landing is the same size as at launch but downward.'] },
    ], ixl: [['Physics E.2', 'Solve projectile motion problems given magnitude and direction of velocity']],
      noIxl: 'Angle and range patterns: explore with the PhET Projectile Motion simulation and physicsclassroom.com Concept Builders (Vectors and Projectiles).' },

    { h: '6. Labs and Measurement', cues: [
      { q: 'In the "hit the target" lab, how do you predict where a marble rolling off a table will land?', n: [
        'Measure the marble\'s speed on the table (distance ÷ time over a marked length): this is vx.',
        'Measure the table height h, then t = √(2h / g).',
        'Predict Δx = vx · t, place the target, then test. Compare predicted and measured range with percent error.'] },
      { q: 'In the launch-angle lab, what are the variables?', n: [
        '**Independent variable**: launch angle. **Dependent variable**: range.',
        '**Controlled**: launch speed, launch height, the projectile itself.',
        'Percent error = |measured − predicted| ÷ predicted × 100%.'] },
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics A.4', 'Identify questions that can be investigated with a set of materials'], ['Physics B.4', 'Calculations with significant figures']] },
  ],
  tricks: [
    ['SOH CAH TOA', 'Any time you split a vector into components or find an angle.'],
    ['Two columns: "x" and "y". Time is the bridge between them.', 'Setting up every projectile problem.'],
    ['"Horizontal: constant velocity. Vertical: free fall."', 'Deciding which equation goes in which column.'],
    ['"Height sets the time; speed sets the distance."', 'Horizontal launch questions.'],
    ['Complementary angles, same range; 45° is the maximum.', 'Angle comparison questions.'],
  ],
  summary: 'A projectile moves in two dimensions at once, but each dimension follows a rule you already know. Horizontally there is no force, so the velocity never changes. Vertically the object is in free fall at 9.8 m/s². Split the launch velocity into components, solve the vertical motion for time, then use that time in the horizontal motion. Everything else, including maximum height, range, and the 45° rule, comes from those two ideas.',
  visuals: [
    { img: 'p1', says: 'A launch velocity drawn as a right triangle: the horizontal and vertical components are the two legs.', rule: 'vx = v cos θ;  vy = v sin θ' },
    { img: 'p2', says: 'Velocity vectors along a trajectory: the horizontal arrow never changes while the vertical arrow shrinks, vanishes at the top, then grows downward.', rule: 'ax = 0;  ay = 9.8 m/s² down' },
    { img: 'p3', says: 'A dropped ball and a horizontally launched ball shown at equal time steps: they are always at the same height.', rule: 't = √(2h / g) for both' },
    { img: 'p4', says: 'Three launches at the same speed: 30° and 60° land at the same spot and 45° lands farthest.', rule: 'max range at 45°;  θ and (90° − θ) match' },
  ],
  plan: [
    ['Physics A.2', 'Identify independent and dependent variables', '6'],
    ['Physics A.4', 'Identify questions that can be investigated with a set of materials', '6'],
    ['Physics B.4', 'Calculations with significant figures', '6'],
    ['Precalculus R.14', 'Solve a right triangle', '1'],
    ['Precalculus Y.1', 'Find the magnitude of a vector', '1'],
    ['Precalculus Y.2', 'Find the component form of a vector', '1'],
    ['Precalculus Y.3', 'Find the direction angle of a vector', '1'],
    ['Precalculus Y.4', 'Find the component form of a vector from its magnitude and direction angle', '1'],
    ['Precalculus Y.5', 'Graph a resultant vector using the triangle method', '1'],
    ['Precalculus Y.7', 'Add vectors', '1'],
    ['Precalculus Y.9', 'Find the magnitude and direction of a vector sum', '1'],
    ['Physics C.2', 'Decompose and compose two-dimensional vectors', '1'],
    ['Physics C.3', 'Add and subtract two-dimensional vectors: component form', '1'],
    ['Physics E.1', 'Solve projectile motion problems given components of velocity', '2, 3'],
    ['Physics E.2', 'Solve projectile motion problems given magnitude and direction of velocity', '4, 5'],
  ],
  noMatch: 'No IXL match: the independence demonstration (dropped versus launched) and launch-angle patterns. Use the PhET Projectile Motion simulation and physicsclassroom.com Concept Builders (Vectors and Projectiles).',
  objectives: [
    ['P1', 'Resolve a vector into components and combine components into a resultant with magnitude and direction.', 'SEP 5', 'Vector quiz; IXL Physics C.2 and Precalculus Y.4 at 80+'],
    ['P2', 'Explain, using a model, why horizontal and vertical motions of a projectile are independent.', 'SEP 2', 'Written explanation of the dropped-versus-launched demonstration'],
    ['P3', 'Solve horizontally launched projectile problems for time, range, and impact velocity.', 'SEP 5; HS-PS2-1 foundation', 'Practice set items 1–3; IXL Physics E.1 at 80+'],
    ['P4', 'Solve angled-launch problems for time of flight, maximum height, and range.', 'SEP 5', 'Unit test free-response; IXL Physics E.2 at 80+'],
    ['P5', 'Predict how changing launch angle or speed changes the trajectory, and support the prediction with data.', 'SEP 4; CCC Patterns', 'PhET investigation data table and conclusion'],
    ['P6', 'Predict a landing point in the lab and evaluate the result with percent error.', 'SEP 3', '"Hit the target" lab scored with the lab rubric'],
  ],
  resources: [
    ['The Physics Classroom: Vectors and Projectiles tutorial', 'https://www.physicsclassroom.com/class/vectors', 'Lessons on components, independence, and both launch types'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Self-checking practice on vector components and trajectories'],
    ['PhET simulation: Projectile Motion', 'https://phet.colorado.edu/en/simulations/projectile-motion', 'Change angle, speed, and height and measure range and time'],
    ['Khan Academy: Two-dimensional motion', 'https://www.khanacademy.org/science/physics/two-dimensional-motion', 'Worked angled-launch problems'],
    ['OpenStax Physics (free high school textbook), Chapter 5', 'https://openstax.org/details/books/physics', 'Reference reading and extra problems'],
    ['IXL Physics sections C and E; Precalculus section Y', 'https://www.ixl.com/science/physics', 'Skill practice to SmartScore 80+'],
  ],
  practice: [
    ['A velocity of 50 m/s points 37° above the horizontal. Find vx and vy.', 'vx = 50 cos 37° = 39.9 m/s (about 40 m/s). vy = 50 sin 37° = 30.1 m/s (about 30 m/s).'],
    ['A stone is thrown horizontally at 12 m/s from a cliff 45 m high. How long is it in the air and how far from the base does it land?', 't = √(2 × 45 ÷ 9.8) = 3.03 s. Δx = 12 × 3.03 = 36 m.'],
    ['A marble rolls off a 0.80 m high desk and lands 0.60 m from its edge. How fast was it rolling?', 't = √(2 × 0.80 ÷ 9.8) = 0.404 s. vx = 0.60 ÷ 0.404 = 1.5 m/s.'],
    ['A soccer ball is kicked at 25 m/s at 40°. Find the time in the air.', 'vy = 25 sin 40° = 16.1 m/s. Total time = 2 × 16.1 ÷ 9.8 = 3.3 s.'],
    ['For the ball in the previous problem, find the maximum height and the range.', 'H = (16.1)² ÷ 19.6 = 13 m. vx = 25 cos 40° = 19.2 m/s, so R = 19.2 × 3.28 = 63 m.'],
    ['A ball launched at 20° lands 30 m away. At what other angle, with the same speed, would it land 30 m away?', '70° (the complementary angle).'],
  ],
  apps: [
    'Sports: basketball arc, soccer free kicks, and why long jumpers leave the ground at less than 45°.',
    'Emergency response: aircraft dropping water or supplies must release before they are over the target.',
    'Engineering: water fountains and sprinkler design use launch angle to set where water lands.',
    'Earth science link: volcanic "bombs" follow projectile paths, which lets geologists estimate eruption speed from where the rocks land.',
    'Video games and animation: physics engines update x and y separately each frame, exactly like the two-column method.',
  ],
  lab: '"Hit the target" horizontal-launch prediction lab, then a launch-angle versus range investigation (launcher or PhET).',
  quiz: [
    { q: 'A bullet is fired horizontally from a rifle. At the same instant, another bullet is dropped from the same height. Ignoring air resistance, which hits the level ground first?', c: ['The dropped bullet', 'The fired bullet', 'They hit at the same time', 'It depends on the bullet\'s speed'], a: 2,
      why: 'Both start with zero vertical velocity and both have the same 9.8 m/s² downward acceleration. Horizontal speed does not change how long the fall takes.', trap: 'Thinking horizontal speed keeps an object in the air longer.' },
    { q: 'A ball is launched at an angle. At the highest point of its path, its velocity is:', c: ['zero', 'horizontal and equal to vx', 'vertical and equal to vy', '9.8 m/s downward'], a: 1,
      why: 'Only the vertical component is zero at the top. The horizontal component never changes, so the ball is still moving sideways at vx.', trap: 'Carrying over "velocity is zero at the top" from straight-up motion.' },
    { q: 'At the highest point of a projectile\'s path, its acceleration is:', c: ['zero', '9.8 m/s² downward', '9.8 m/s² upward', 'horizontal'], a: 1,
      why: 'Gravity acts the whole time. The acceleration is 9.8 m/s² downward at every point of the flight, including the top.', trap: 'Thinking the acceleration vanishes when the vertical velocity does.' },
    { q: 'Ignoring air resistance, what happens to a projectile\'s horizontal velocity during flight?', c: ['It decreases steadily', 'It increases steadily', 'It stays constant', 'It is zero at the top'], a: 2,
      why: 'No horizontal force acts, so there is no horizontal acceleration. vx stays the same from launch to landing.', trap: 'Expecting the object to "run out" of forward motion.' },
    { q: 'A plane flying level at constant velocity drops a package. Ignoring air resistance, where is the plane when the package hits the ground?', c: ['Far ahead of the package', 'Directly above the package', 'Behind the package', 'It depends on the package\'s mass'], a: 1,
      why: 'The package keeps the plane\'s horizontal velocity, so it stays directly below the plane while it falls.', trap: 'Thinking the package falls straight down or is left behind.' },
    { q: 'A ball launched at 30° lands 40 m away. At the same speed, which other angle also gives a 40 m range?', c: ['45°', '15°', '60°', '90°'], a: 2,
      why: 'Complementary angles (adding to 90°) give equal ranges. 30° + 60° = 90°.', trap: 'Assuming a bigger angle always means a bigger range.' },
    { q: 'Two balls roll off the same table. Ball B leaves twice as fast as ball A. Compared with A, ball B:', c: ['is in the air twice as long and lands twice as far', 'is in the air the same time and lands twice as far', 'is in the air half as long and lands the same distance', 'is in the air the same time and lands the same distance'], a: 1,
      why: 'Time in the air depends only on the height. With the same time and double the horizontal speed, B travels double the horizontal distance.', trap: 'Linking time in the air to horizontal speed.' },
    { q: 'A rock is thrown horizontally at 15 m/s from a 20 m high cliff. About how far from the base does it land? (g = 9.8 m/s²)', c: ['15 m', '30 m', '61 m', '300 m'], a: 1,
      why: 't = √(2 × 20 ÷ 9.8) = 2.02 s. Δx = 15 × 2.02 = 30 m. Time comes from the vertical motion, then goes into the horizontal motion.', trap: 'Mixing horizontal and vertical values in one equation.' },
    { q: 'A ball is launched at 25 m/s at 53° above the horizontal. What is its initial vertical velocity?', c: ['15 m/s', '20 m/s', '25 m/s', '33 m/s'], a: 1,
      why: 'vy = v sin θ = 25 × sin 53° = 20 m/s. The cosine gives the horizontal component (15 m/s).', trap: 'Swapping sine and cosine.' },
    { q: 'A ball is thrown and is now in mid-air. Ignoring air resistance, which forces act on it?', c: ['Gravity and the force of the throw', 'Gravity only', 'The force of the throw only', 'Gravity and a forward force that keeps it moving'], a: 1,
      why: 'The hand stopped pushing when the ball left it. The ball keeps moving forward because of inertia, not because of a force.', trap: 'Believing motion needs a force in the direction of motion.' },
  ],
};
