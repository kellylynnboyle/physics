const X = require('./ixl');

module.exports = {
  id: 'kinematics',
  num: 1,
  dir: '01-kinematics',
  title: 'Kinematics',
  subtitle: 'Physics | Semester 1, Unit 1 | Position, velocity, acceleration, motion graphs, free fall',
  pacing: '4 weeks',
  ngss: ['HS-PS2-1 (supporting)'],
  ngssNote: 'Kinematics has no performance expectation of its own. It supplies the position, velocity and acceleration data that HS-PS2-1 asks students to analyze, plus the practices "Analyzing and Interpreting Data" and "Using Mathematics and Computational Thinking".',
  essentialQuestion: 'How can we describe and predict where an object will be and how fast it will be moving?',
  targets: [
    'I can tell distance from displacement and speed from velocity.',
    'I can calculate average speed, average velocity and acceleration with correct units and signs.',
    'I can read position-time and velocity-time graphs using slope and area.',
    'I can choose and solve the right kinematic equation for constant acceleration.',
    'I can solve free-fall problems using a = 9.8 m/s² downward.',
  ],
  concepts: [
    ['Position and reference point', 'Where an object is, measured from a chosen zero.'],
    ['Distance vs. displacement', 'Total path length (scalar) vs. change in position with direction (vector).'],
    ['Speed vs. velocity', 'How fast (scalar) vs. how fast and which way (vector).'],
    ['Acceleration', 'The rate at which velocity changes: speeding up, slowing down or turning.'],
    ['Motion graphs', 'Slope of position-time is velocity; slope of velocity-time is acceleration; area under velocity-time is displacement.'],
    ['Kinematic equations', 'Four equations that link d, vᵢ, v_f, a and t when acceleration is constant.'],
    ['Free fall', 'Motion under gravity only: a = 9.8 m/s² down for every object, whatever its mass.'],
  ],
  objectives: [
    ['K1', 'Distinguish scalars from vectors, and distance from displacement.', 'Given a multi-leg trip, reports both distance and displacement (with direction) correctly.'],
    ['K2', 'Calculate average speed, average velocity and acceleration.', 'Solves 4 of 5 one-step problems with correct units and sign.'],
    ['K3', 'Interpret and sketch position-time and velocity-time graphs.', 'Matches a motion story to its graphs and finds velocity from slope and displacement from area.'],
    ['K4', 'Solve constant-acceleration problems with the kinematic equations.', 'Lists givens, picks the equation, and solves two-step problems (GUESS method shown).'],
    ['K5', 'Analyze free fall, including objects thrown straight up.', 'Finds time, speed and height; states velocity and acceleration at the top of the path.'],
    ['K6', 'Collect and graph motion data in a lab.', 'Lab report has a labeled graph, a best-fit line, and a slope interpreted with units.'],
  ],
  sections: [
    {
      title: 'Describing Motion: Position, Distance, Displacement',
      rows: [
        { cue: 'What is the difference between a scalar and a vector?', notes: [
          'A **scalar** has size (magnitude) only: distance, speed, time, mass.',
          'A **vector** has size **and direction**: displacement, velocity, acceleration, force.',
          'In one dimension, direction is shown with a **+ or − sign**. Choose which way is positive before you start.',
        ] },
        { cue: 'How is distance different from displacement?', notes: [
          '**Distance** = total length of the path traveled. Never negative.',
          '**Displacement** (Δx or d) = change in position = final position − initial position. It has a direction.',
          'Worked: walk 8 m east, then 3 m west. Distance = 8 + 3 = **11 m**. Displacement = 8 − 3 = **5 m east**.',
          'A round trip has zero displacement, however far you walked.',
        ] },
      ],
      ixl: [X.pC1, X.pD1],
    },
    {
      title: 'Speed and Velocity',
      rows: [
        { cue: 'How do you calculate average speed and average velocity?', notes: [
          '**Average speed** = distance ÷ time. **Average velocity** = displacement ÷ time. Unit: m/s.',
          'Worked (the walk above, taking 5.5 s): speed = 11 m ÷ 5.5 s = **2.0 m/s**; velocity = 5 m ÷ 5.5 s = **0.91 m/s east**.',
          'Sense check: velocity can never be larger than speed, because displacement is never longer than distance.',
        ] },
        { cue: 'What does instantaneous velocity mean?', notes: [
          'The velocity **at one moment**, like a speedometer reading plus a direction.',
          '**Constant velocity** means same speed **and** same direction, so the object covers equal displacements in equal times.',
        ] },
      ],
      ixl: [X.pD2, X.h1, X.h2, X.h3, X.h4, X.h5],
    },
    {
      title: 'Acceleration',
      rows: [
        { cue: 'What is acceleration and how do you calculate it?', notes: [
          '**Acceleration** = change in velocity ÷ time: a = (v_f − vᵢ) ÷ t. Unit: **m/s²** (metres per second, each second).',
          'Worked: a car goes from 0 to 24 m/s in 6.0 s. a = (24 − 0) ÷ 6.0 = **4.0 m/s²**.',
          'Worked: a car brakes from 20 m/s to 8 m/s in 4.0 s. a = (8 − 20) ÷ 4.0 = **−3.0 m/s²**.',
        ] },
        { cue: 'Does negative acceleration always mean slowing down?', notes: [
          '**No.** The sign only gives the direction of the acceleration.',
          'Velocity and acceleration in the **same direction** (same sign): **speeding up**.',
          'Velocity and acceleration in **opposite directions** (opposite signs): **slowing down**.',
          'Example: v = −10 m/s and a = −2 m/s² is a car speeding up while moving in the negative direction.',
        ] },
      ],
      ixl: [X.pD3, X.i1, X.kk4],
    },
    {
      title: 'Motion Graphs',
      rows: [
        { cue: 'What does the slope of a position-time graph tell you?', notes: [
          '**Slope of position-time = velocity.**',
          'Straight line: constant velocity. Steeper line: faster. Flat line: at rest. Downward line: moving in the negative direction.',
          'Curved line: velocity is changing, so the object is accelerating.',
        ] },
        { cue: 'What do the slope and area of a velocity-time graph tell you?', notes: [
          '**Slope of velocity-time = acceleration.** **Area under velocity-time = displacement.**',
          'Flat line above zero: moving at constant velocity (not at rest). Line on the time axis: at rest.',
          'Worked: velocity rises steadily from 0 to 12 m/s in 4.0 s. Slope = 12 ÷ 4.0 = **3.0 m/s²**. Area = ½ × 4.0 × 12 = **24 m**.',
        ] },
        { cue: 'What does a motion map (dot diagram) show?', notes: [
          'Dots mark the position at equal time intervals.',
          'Evenly spaced dots: constant velocity. Dots spreading apart: speeding up. Dots bunching together: slowing down.',
        ] },
      ],
      ixl: [X.h6, X.h7],
    },
    {
      title: 'Kinematic Equations (Constant Acceleration)',
      rows: [
        { cue: 'What are the four kinematic equations?', notes: [
          '(1) **v_f = vᵢ + at**',
          '(2) **d = vᵢt + ½at²**',
          '(3) **v_f² = vᵢ² + 2ad**',
          '(4) **d = ½(vᵢ + v_f)t**',
          'They only work when acceleration is **constant**.',
        ] },
        { cue: 'How do you choose which equation to use?', notes: [
          'Use **GUESS**: **G**ivens, **U**nknown, **E**quation, **S**ubstitute, **S**olve.',
          'List the five variables (d, vᵢ, v_f, a, t). You need three knowns. Pick the equation that has your unknown and **leaves out the variable you do not have and do not need**.',
          '"Starts from rest" means vᵢ = 0. "Comes to a stop" means v_f = 0.',
        ] },
        { cue: 'How far does a car travel if it starts from rest and accelerates at 3.0 m/s² for 5.0 s?', notes: [
          'Givens: vᵢ = 0, a = 3.0 m/s², t = 5.0 s. Unknown: d. No v_f, so use equation (2).',
          'd = 0 + ½(3.0)(5.0)² = ½(3.0)(25) = **37.5 m**. Final speed: v_f = 0 + (3.0)(5.0) = **15 m/s**.',
        ] },
        { cue: 'How far does a car need to stop from 30 m/s if it brakes at −6.0 m/s²?', notes: [
          'Givens: vᵢ = 30 m/s, v_f = 0, a = −6.0 m/s². Unknown: d. No time, so use equation (3).',
          '0² = 30² + 2(−6.0)d, so d = 900 ÷ 12 = **75 m**.',
          'Sense check: doubling the speed makes the stopping distance four times longer, because of the v².',
        ] },
      ],
      ixl: [X.pD4],
    },
    {
      title: 'Free Fall',
      rows: [
        { cue: 'What is the acceleration of an object in free fall?', notes: [
          '**Free fall** = gravity is the only force acting (ignore air resistance).',
          'Every object in free fall has **a = 9.8 m/s² downward (g)**, whatever its mass. A heavy ball and a light ball dropped together land together.',
          'Its velocity changes by 9.8 m/s every second.',
        ] },
        { cue: 'How fast and how far does a dropped object fall in 3.0 s?', notes: [
          'Take down as positive. vᵢ = 0, a = 9.8 m/s², t = 3.0 s.',
          'v_f = 0 + (9.8)(3.0) = **29.4 m/s down**. d = ½(9.8)(3.0)² = ½(9.8)(9.0) = **44.1 m**.',
        ] },
        { cue: 'What are the velocity and acceleration at the top of a throw?', notes: [
          'At the top, **velocity = 0** for an instant, but **acceleration is still 9.8 m/s² down**. Gravity never switches off.',
          'Worked: a ball is thrown straight up at 19.6 m/s. Time to the top: t = 19.6 ÷ 9.8 = **2.0 s**. Maximum height: d = 19.6² ÷ (2 × 9.8) = **19.6 m**.',
          'The path is symmetric: 2.0 s up, 2.0 s down, and it returns to the hand at 19.6 m/s downward.',
        ] },
      ],
      ixl: [X.pD4, X.pD3],
      ixlNote: 'Free fall uses the same IXL skills as the sections above. For extra free-fall practice, use the Physics Classroom Kinematics Concept Builders.',
    },
    {
      title: 'Labs and Measurement',
      rows: [
        { cue: 'How do you find the speed of a constant-velocity cart from lab data?', notes: [
          'Suggested lab: time a battery-powered cart (or a walking student) past marks every 0.5 m.',
          '**Independent variable:** time. **Dependent variable:** position. Keep the same cart and surface.',
          'Plot position against time and draw a best-fit line. **Slope = velocity**, in m/s.',
        ] },
        { cue: 'How do you measure the acceleration of a cart on a ramp?', notes: [
          'Release the cart from rest and time it over a measured distance d. Since vᵢ = 0: **a = 2d ÷ t²**.',
          'Repeat three trials and average. Record measurements with units and sensible significant figures.',
        ] },
      ],
      ixl: [X.pA2, X.pB1, X.pB4],
    },
  ],
  mnemonics: [
    ['GUESS: Givens, Unknown, Equation, Substitute, Solve', 'Every calculation problem. Write the givens before touching the calculator.'],
    ['Slope of position-time is velocity; slope of velocity-time is acceleration; area under velocity-time is displacement', 'Any graph question.'],
    ['Slope = rise over run', 'Finding velocity or acceleration from a graph. Keep the units of each axis.'],
    ['Same signs speed up, opposite signs slow down', 'Deciding whether an object speeds up or slows down from the signs of v and a.'],
    ['From rest means vᵢ = 0; stops means v_f = 0', 'Finding hidden givens in word problems.'],
    ['Free fall: g = 9.8 m/s² down, always', 'Any dropped or thrown object, including at the very top.'],
  ],
  summary: 'Kinematics describes motion without asking what causes it. Position tells where an object is, velocity tells how fast its position changes and in which direction, and acceleration tells how fast its velocity changes. The same story can be told with words, numbers, motion maps, graphs or equations. When acceleration is constant, the four kinematic equations predict distance, speed and time, and free fall is just the special case where the acceleration is 9.8 m/s² downward.',
  visuals: [
    ['kin-pt.png', 'Position-time graphs: a steeper line means a faster object, a flat line means at rest.', 'Slope of position-time = velocity'],
    ['kin-vt.png', 'Velocity-time graph: the slope is the acceleration and the shaded area is the displacement.', 'Slope = a = 3.0 m/s²; area = d = 24 m'],
    ['kin-dots.png', 'Motion maps: even spacing means constant velocity, growing spacing means speeding up.', 'Equal time between dots'],
    ['kin-fall.png', 'Free fall from rest: speed grows by 9.8 m/s every second and the gaps get longer.', 'v = gt and d = ½gt²'],
  ],
  noIxl: 'Motion maps (dot diagrams), velocity-time graph slope and area, and free-fall concept questions have no matching IXL skill. Use the Physics Classroom Kinematics Concept Builders for those.',
  resources: [
    ['The Physics Classroom: 1-D Kinematics tutorial', 'https://www.physicsclassroom.com/class/1DKin', 'Read before each lesson; matches the vocabulary in these notes.'],
    ['Physics Classroom Concept Builders: Kinematics', 'https://www.physicsclassroom.com/Concept-Builders/Kinematics', 'Graph and motion-map practice with instant feedback.'],
    ['PhET: The Moving Man', 'https://phet.colorado.edu/en/simulations/moving-man', 'Watch position, velocity and acceleration graphs draw themselves.'],
    ['OpenStax Physics (high school), chapters 2 and 3', 'https://openstax.org/details/books/physics', 'Free textbook reading and end-of-chapter problems.'],
    ['Khan Academy: High School Physics', 'https://www.khanacademy.org/science/highschool-physics', 'Video lessons and mastery exercises on one-dimensional motion.'],
    ['IXL Physics, section D', 'https://www.ixl.com/science/physics', 'Skill practice; aim for SmartScore 80+.'],
  ],
  applications: [
    'Stopping distance and following distance when driving: why doubling speed quadruples braking distance.',
    'Sprint splits and pacing: reading a runner\'s position-time data.',
    'Phone and car speedometers and GPS: average vs. instantaneous speed.',
    'Drop-tower rides and skydiving before air resistance matters.',
    'Yellow-light timing at intersections, set from reaction time and braking acceleration.',
  ],
  problems: [
    ['Foundational', 'A cyclist rides 120 m north, then 50 m south, in 34 s. Find the distance, the displacement, the average speed and the average velocity.', 'Distance = 170 m. Displacement = 70 m north. Average speed = 170 ÷ 34 = 5.0 m/s. Average velocity = 70 ÷ 34 = 2.1 m/s north.'],
    ['Foundational', 'A train moving at a constant 25 m/s travels for 2.0 minutes. How far does it go?', 't = 120 s. d = vt = 25 × 120 = 3000 m (3.0 km).'],
    ['Foundational', 'A skateboarder speeds up from 2.0 m/s to 8.0 m/s in 3.0 s. Find the acceleration.', 'a = (8.0 − 2.0) ÷ 3.0 = 2.0 m/s².'],
    ['Core', 'A plane starts from rest and accelerates at 4.0 m/s² for 15 s before takeoff. Find its takeoff speed and the runway length used.', 'v_f = 0 + (4.0)(15) = 60 m/s. d = ½(4.0)(15)² = 450 m.'],
    ['Core', 'A car travelling at 24 m/s brakes to a stop in 36 m. Find its acceleration.', 'v_f² = vᵢ² + 2ad, so 0 = 24² + 2a(36). a = −576 ÷ 72 = −8.0 m/s².'],
    ['Core', 'A velocity-time graph shows a constant 6.0 m/s for 4.0 s, then a straight-line decrease to 0 over the next 3.0 s. Find the total displacement and the acceleration during the last 3.0 s.', 'Area = (6.0 × 4.0) + ½(3.0 × 6.0) = 24 + 9.0 = 33 m. a = (0 − 6.0) ÷ 3.0 = −2.0 m/s².'],
    ['Core', 'A stone is dropped from a bridge and hits the water 2.5 s later. How high is the bridge and how fast is the stone moving at impact?', 'd = ½(9.8)(2.5)² = 30.6 m. v = (9.8)(2.5) = 24.5 m/s down.'],
    ['Challenge', 'A ball is thrown straight up at 14.7 m/s. Find the time to reach the top, the maximum height, and the total time in the air.', 't_up = 14.7 ÷ 9.8 = 1.5 s. Height = 14.7² ÷ (2 × 9.8) = 11.0 m. Total time = 3.0 s.'],
    ['Challenge', 'A driver moving at 20 m/s sees a hazard. Her reaction time is 0.50 s and the brakes give −5.0 m/s². Find the total stopping distance.', 'Reaction distance = 20 × 0.50 = 10 m. Braking distance = 20² ÷ (2 × 5.0) = 40 m. Total = 50 m.'],
  ],
  quiz: [
    { q: 'A ball is thrown straight up. At the very top of its path, what is its acceleration?', c: ['Zero, because it has stopped', '9.8 m/s² downward', '9.8 m/s² upward', 'It depends on how hard it was thrown'], a: 1, why: 'Gravity acts the whole time, so the acceleration stays 9.8 m/s² down. Only the velocity is zero at the top.', trap: 'Treating zero velocity as zero acceleration.' },
    { q: 'A runner completes one full lap of a 400 m track in 80 s and finishes where she started. What is her average velocity?', c: ['5.0 m/s', '0 m/s', '0.2 m/s', '10 m/s'], a: 1, why: 'Her displacement is zero because she ends where she began, so average velocity = 0 ÷ 80 = 0. Her average speed is 5.0 m/s.', trap: 'Using distance (400 m) where displacement is needed.' },
    { q: 'A car has velocity −10 m/s and acceleration −2 m/s². What is the car doing?', c: ['Slowing down', 'Speeding up', 'Moving at constant velocity', 'Turning around'], a: 1, why: 'Velocity and acceleration have the same sign, so the car speeds up, moving in the negative direction.', trap: 'Assuming a negative acceleration always means slowing down.' },
    { q: 'A position-time graph is a straight line sloping downward. What is the object doing?', c: ['Slowing down', 'Moving downhill', 'Moving at constant velocity in the negative direction', 'Accelerating in the negative direction'], a: 2, why: 'A straight line has a constant slope, so the velocity is constant. The negative slope gives the direction.', trap: 'Reading a downward line as "slowing down" or as the shape of the path.' },
    { q: 'A velocity-time graph is a horizontal line at +4 m/s. What is the object doing?', c: ['Sitting at rest', 'Moving at a constant 4 m/s', 'Speeding up steadily', 'Staying 4 m from the start'], a: 1, why: 'A flat velocity-time line means the velocity is not changing. Its height says the velocity is 4 m/s, so the object is moving.', trap: 'Reading a velocity-time graph as if it were a position-time graph.' },
    { q: 'A bowling ball and a tennis ball are dropped from the same height at the same time. Ignoring air resistance, which lands first?', c: ['The bowling ball', 'The tennis ball', 'They land at the same time', 'It depends on the height'], a: 2, why: 'All objects in free fall have the same acceleration, 9.8 m/s² down, whatever their mass.', trap: 'Believing heavier objects fall faster.' },
    { q: 'A car starts from rest with constant acceleration. Compared with the distance it covers in the first 2 s, how far does it travel in the first 4 s?', c: ['The same distance', 'Twice as far', 'Three times as far', 'Four times as far'], a: 3, why: 'From rest, d = ½at². Doubling the time multiplies t² by four.', trap: 'Assuming distance grows in step with time when the object is accelerating.' },
    { q: 'What does the area under a velocity-time graph represent?', c: ['Acceleration', 'Displacement', 'Average speed', 'Final velocity'], a: 1, why: 'Area = velocity × time = displacement. Acceleration is the slope, not the area.', trap: 'Mixing up slope and area.' },
    { q: 'On a position-time graph, the lines for car A and car B cross. What is true at that moment?', c: ['They have the same velocity', 'They are at the same position', 'They have the same acceleration', 'They have travelled the same distance'], a: 1, why: 'The graph plots position, so crossing lines mean the same position at the same time. Their slopes (velocities) can be different.', trap: 'Reading the crossing point as equal speed.' },
    { q: 'A ball is thrown straight up at 15 m/s. Ignoring air resistance, how fast is it moving when it returns to the thrower\'s hand?', c: ['0 m/s', 'Less than 15 m/s', '15 m/s', 'More than 15 m/s'], a: 2, why: 'The motion is symmetric. Gravity removes 9.8 m/s each second going up and gives it back coming down, so it returns at 15 m/s downward.', trap: 'Thinking the ball loses speed over the trip without air resistance.' },
  ],
};
