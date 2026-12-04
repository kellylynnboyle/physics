module.exports = {
  id: 'kinematics',
  dir: '01-kinematics',
  num: 1,
  title: 'Kinematics',
  subtitle: 'Physics | Semester 1, Unit 1 | Position, velocity, acceleration, motion graphs, free fall',
  weeks: 'Weeks 1–4',
  essentialQuestion: 'How can we describe and predict the motion of an object using words, graphs, and equations?',
  ngss: [
    ['HS-PS2-1', 'Foundation: the acceleration measured here is the quantity Newton\'s second law predicts in Unit 3.'],
    ['SEP 4 / SEP 5', 'Analyzing and interpreting data; using mathematics and computational thinking (motion graphs, kinematic equations).'],
    ['CCSS Math HSN-Q.A.1, HSF-IF.B.6', 'Use units to guide solutions; calculate and interpret average rate of change from a graph.'],
  ],
  targets: [
    'I can tell distance from displacement and speed from velocity, and say which are vectors.',
    'I can calculate average velocity and acceleration with correct units and signs.',
    'I can read slope and area on position-time and velocity-time graphs.',
    'I can choose and solve the right kinematic equation for constant acceleration.',
    'I can solve free-fall problems using g = 9.8 m/s² downward.',
  ],
  keyConcepts: [
    ['Scalar vs. vector', 'A scalar has size only (distance, speed, time). A vector has size and direction (displacement, velocity, acceleration).'],
    ['Displacement', 'Change in position, Δx = x_final − x_initial. It can be positive, negative, or zero.'],
    ['Velocity', 'Rate of change of position, v = Δx/Δt, in m/s. The sign gives direction.'],
    ['Acceleration', 'Rate of change of velocity, a = Δv/Δt, in m/s². It describes speeding up, slowing down, or turning.'],
    ['Motion graphs', 'Slope of position-time = velocity. Slope of velocity-time = acceleration. Area under velocity-time = displacement.'],
    ['Kinematic equations', 'Four equations that link v₀, v, a, t, and Δx when acceleration is constant.'],
    ['Free fall', 'Motion under gravity alone. Every object accelerates at g = 9.8 m/s² downward, whatever its mass.'],
  ],
  sections: [
    {
      title: '1. Position, Distance, and Displacement',
      ixl: [['Physics C.1', 'Classify vectors and scalars'], ['Physics D.1', 'Distance and displacement in one dimension']],
      rows: [
        { cue: 'How is displacement different from distance?', notes: [
          '**Distance** is the total length of the path traveled. It is a **scalar** (size only) and is never negative.',
          '**Displacement** is the change in position: **Δx = x_final − x_initial**. It is a **vector** (size and direction).',
          'Example: walk 4 m east, then 3 m west. Distance = 4 + 3 = **7 m**. Displacement = 4 − 3 = **1 m east**.',
        ]},
        { cue: 'Which motion quantities are vectors and which are scalars?', notes: [
          '**Vectors:** displacement, velocity, acceleration. **Scalars:** distance, speed, time, mass.',
          'In one dimension, direction is shown by sign. Pick a positive direction (usually right or up) and keep it for the whole problem.',
        ]},
      ],
    },
    {
      title: '2. Speed and Velocity',
      ixl: [['Physics D.2', 'Speed and velocity in one dimension']],
      rows: [
        { cue: 'How do you calculate average speed and average velocity?', notes: [
          '**Average speed = distance ÷ time.** **Average velocity = displacement ÷ time**, v = Δx/Δt. Both use m/s.',
          'Worked example: a runner finishes one 400 m lap in 80 s. Speed = 400 m ÷ 80 s = **5.0 m/s**. Displacement is 0 m (back at the start), so average velocity = **0 m/s**.',
        ]},
        { cue: 'What does a negative velocity tell you?', notes: [
          'Only the **direction**: the object is moving in the negative direction. It does not mean the object is slow or slowing down.',
          'A velocity of −30 m/s is faster than +10 m/s. Speed is the size of velocity, so the speeds are 30 m/s and 10 m/s.',
        ]},
      ],
    },
    {
      title: '3. Acceleration',
      ixl: [['Physics D.3', 'Acceleration in one dimension']],
      rows: [
        { cue: 'How do you calculate acceleration, and what are its units?', notes: [
          '**a = Δv/Δt = (v − v₀)/t**, measured in **m/s²** (meters per second, each second).',
          'Worked example: a car goes from rest to 20 m/s in 5.0 s. a = (20 − 0) ÷ 5.0 = **4.0 m/s²**. Sense check: it gains 4 m/s every second, so after 5 s it has 20 m/s.',
        ]},
        { cue: 'How can you tell whether an object is speeding up or slowing down?', notes: [
          'Compare the signs of velocity and acceleration. **Same sign: speeding up. Opposite signs: slowing down.**',
          'Negative acceleration does not always mean slowing down. A car moving in the negative direction with negative acceleration is speeding up.',
        ]},
        { cue: 'Can an object have zero velocity and still be accelerating?', notes: [
          '**Yes.** A ball thrown straight up has v = 0 for an instant at the top, but its acceleration is still 9.8 m/s² downward. If a were zero there, the ball would stay at the top.',
        ]},
      ],
    },
    {
      title: '4. Motion Graphs',
      ixl: [['Physics D.2', 'Speed and velocity in one dimension'], ['Physics D.3', 'Acceleration in one dimension']],
      rows: [
        { cue: 'What do the slope and area of motion graphs tell you?', notes: [
          '**Slope of a position-time graph = velocity.**',
          '**Slope of a velocity-time graph = acceleration.**',
          '**Area under a velocity-time graph = displacement.**',
        ]},
        { cue: 'What does each line shape mean on a position-time graph?', notes: [
          'Horizontal line: **at rest**. Straight sloped line: **constant velocity**. Curve getting steeper: **speeding up**. Curve flattening: **slowing down**.',
          'Careful: a horizontal line on a velocity-time graph means constant velocity, not at rest (unless the line is at v = 0).',
        ]},
        { cue: 'A velocity-time graph rises in a straight line from 0 to 12 m/s in 4.0 s. What are the acceleration and displacement?', notes: [
          'Acceleration = slope = (12 − 0) ÷ 4.0 = **3.0 m/s²**.',
          'Displacement = area of the triangle = ½ × base × height = ½ × 4.0 s × 12 m/s = **24 m**. (Not 48 m. Multiplying v × t only works when velocity is constant.)',
        ]},
      ],
    },
    {
      title: '5. Kinematic Equations (Constant Acceleration)',
      ixl: [['Physics D.4', 'Solve problems using kinematic equations']],
      rows: [
        { cue: 'What are the four kinematic equations?', notes: [
          '**v = v₀ + at**',
          '**Δx = v₀t + ½at²**',
          '**v² = v₀² + 2aΔx**',
          '**Δx = ½(v₀ + v)t**',
          'They only work when acceleration is **constant**.',
        ]},
        { cue: 'How do you choose which equation to use?', notes: [
          'List the five variables (v₀, v, a, t, Δx). Fill in the three you know and circle the one you want. Pick the equation that does not contain the fifth variable.',
          'Hidden givens: "from rest" means v₀ = 0. "Comes to a stop" means v = 0.',
        ]},
        { cue: 'A car moving at 25 m/s brakes at −5.0 m/s². How far and how long does it take to stop?', notes: [
          'Givens: v₀ = 25 m/s, v = 0, a = −5.0 m/s². Unknown: Δx (no t given, so use v² = v₀² + 2aΔx).',
          '0 = (25)² + 2(−5.0)Δx, so Δx = 625 ÷ 10 = **62.5 m**.',
          'Time: v = v₀ + at, so t = (0 − 25) ÷ (−5.0) = **5.0 s**. Check with Δx = ½(v₀ + v)t = ½(25)(5.0) = 62.5 m. It matches.',
        ]},
      ],
    },
    {
      title: '6. Free Fall',
      ixl: [['Physics D.4', 'Solve problems using kinematic equations']],
      rows: [
        { cue: 'What is the acceleration of an object in free fall?', notes: [
          '**g = 9.8 m/s² downward** near Earth\'s surface, for every object, whatever its mass (when air resistance is small enough to ignore).',
          'It is the same on the way up, at the top, and on the way down.',
        ]},
        { cue: 'A rock is dropped from rest. How fast is it going and how far has it fallen after 2.0 s?', notes: [
          'v = v₀ + at = 0 + (9.8)(2.0) = **19.6 m/s** downward.',
          'Δy = ½at² = ½(9.8)(2.0)² = **19.6 m**. Distance grows with t², so in 4.0 s it would fall four times as far (78.4 m).',
        ]},
        { cue: 'A ball is thrown straight up at 14.7 m/s. How long does it rise and how high does it go?', notes: [
          'Take up as positive: v₀ = +14.7 m/s, a = −9.8 m/s², and v = 0 at the top.',
          'Time up: t = (0 − 14.7) ÷ (−9.8) = **1.5 s**. Total time in the air back to the hand is 3.0 s.',
          'Height: v² = v₀² + 2aΔy, so Δy = (14.7)² ÷ (2 × 9.8) = 216.09 ÷ 19.6 = **11.0 m**.',
        ]},
      ],
    },
    {
      title: '7. Labs and Measurement',
      ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics B.1', 'Identify significant figures in measurements'], ['Physics B.4', 'Calculations with significant figures']],
      rows: [
        { cue: 'In the constant-velocity car lab, what are the variables and what does the graph show?', notes: [
          '**Independent variable:** time. **Dependent variable:** position. Keep the same car and surface.',
          'Plot position vs. time. A straight line means constant velocity, and its **slope is the car\'s speed** (v = Δx/Δt).',
        ]},
        { cue: 'In the cart-on-a-ramp lab, how do you find the acceleration?', notes: [
          'Release the cart from rest and measure distance and time. Use Δx = ½at², so **a = 2Δx/t²**.',
          'Or plot velocity vs. time from a motion sensor or video: the **slope is the acceleration**. Run at least three trials and average.',
        ]},
      ],
    },
  ],
  memoryTricks: [
    '**GUESS** for every problem: Givens, Unknown, Equation, Substitute, Solve.',
    '**Slope, slope, area:** slope of position-time is velocity, slope of velocity-time is acceleration, area under velocity-time is displacement.',
    '**Same signs speed up, opposite signs slow down** (compare v and a).',
    '**"From rest" means v₀ = 0; "stops" means v = 0.**',
  ],
  mnemonicUse: [
    ['GUESS (Givens, Unknown, Equation, Substitute, Solve)', 'Use on every calculation so no given is missed and units stay attached.'],
    ['Slope, slope, area', 'Use on any motion-graph question before reading numbers off the axes.'],
    ['Same signs speed up, opposite signs slow down', 'Use when a question asks whether an object is speeding up or slowing down.'],
    ['From rest: v₀ = 0. Stops: v = 0.', 'Use when a problem seems to give only two numbers.'],
  ],
  summary: 'Kinematics describes motion without asking what causes it. Position, velocity, and acceleration are linked: velocity is how fast position changes, and acceleration is how fast velocity changes. The same motion can be shown in words, in a graph (slope and area), or with the kinematic equations when acceleration is constant. Free fall is the most important case of constant acceleration, with every object accelerating at 9.8 m/s² downward.',
  visuals: [
    { img: 'kin-1.png', caption: 'Position-time graphs: the steeper the line, the faster the object. A flat line means at rest.', rule: 'slope = velocity' },
    { img: 'kin-2.png', caption: 'Velocity-time graph: the slope is the acceleration and the shaded area is the displacement.', rule: 'slope = a,  area = Δx' },
    { img: 'kin-3.png', caption: 'Motion maps: evenly spaced dots mean constant velocity. Dots spreading apart mean speeding up.', rule: 'equal spacing: a = 0' },
    { img: 'kin-4.png', caption: 'Free fall from rest: the ball gains 9.8 m/s each second, so it falls farther in each second.', rule: 'v = gt,  Δy = ½gt²' },
  ],
  noIxl: 'Motion graphs (position-time and velocity-time shapes) and motion maps have no dedicated IXL Physics skill. Use The Physics Classroom Concept Builders: Kinematics (Position-Time Graphs, Velocity-Time Graphs, Free Fall).',
  resources: [
    ['The Physics Classroom: 1-D Kinematics tutorial', 'https://www.physicsclassroom.com/class/1DKin', 'Short readings with checks for every topic in this unit.'],
    ['PhET: The Moving Man', 'https://phet.colorado.edu/en/simulations/moving-man', 'Set position, velocity, and acceleration and watch all three graphs draw live.'],
    ['Khan Academy High School Physics, Unit 1: Motion and forces', 'https://www.khanacademy.org/science/highschool-physics/x6679aa2c65c01e53:motion-and-forces', 'NGSS-aligned videos and practice on position, velocity, speed, and acceleration.'],
    ['OpenStax High School Physics, Chapters 2–3', 'https://openstax.org/details/books/physics', 'Free textbook chapters on motion in one dimension and acceleration.'],
    ['IXL Physics, sections C and D', 'https://www.ixl.com/science/physics', 'Skill practice. Goal: SmartScore 80+ on D.1 to D.4.'],
  ],
  practice: [
    ['A cyclist rides 12 km north, then 5 km south, in 1.0 h. Find the distance, displacement, average speed, and average velocity.', 'Distance 17 km; displacement 7 km north; speed 17 km/h; velocity 7 km/h north.'],
    ['A sprinter accelerates from rest to 9.0 m/s in 3.0 s. Find the acceleration and the distance covered.', 'a = 3.0 m/s²; Δx = ½(3.0)(3.0)² = 13.5 m.'],
    ['A train moving at 30 m/s slows at −1.5 m/s². How long does it take to stop, and how far does it travel?', 't = 20 s; Δx = 300 m.'],
    ['A stone is dropped down a well and hits the water 3.0 s later. How deep is the well, and how fast is the stone moving at impact?', 'Depth = ½(9.8)(3.0)² = 44.1 m; v = 29.4 m/s.'],
    ['A ball is thrown straight up at 19.6 m/s. Find the time to the top and the maximum height.', 't = 2.0 s; height = 19.6 m.'],
    ['A velocity-time graph shows a constant 8.0 m/s for 5.0 s, then a straight-line drop to 0 over the next 4.0 s. Find the total displacement.', '40 m + 16 m = 56 m.'],
  ],
  realWorld: [
    'Stopping distance: why doubling highway speed makes braking distance four times longer, and how speed limits near schools are set.',
    'Sports timing: split times in track and swimming are average velocities; a 100 m sprinter\'s acceleration phase lasts about the first 30 to 60 m.',
    'Phone sensors: the accelerometer in a phone measures acceleration; apps such as phyphox turn it into a lab instrument.',
    'Earth science link: GPS stations measure plate motion as a velocity of a few centimeters per year.',
  ],
  assessment: [
    'Quiz: 80% or higher on the Unit 1 interactive quiz.',
    'Lab: constant-velocity and cart-on-ramp lab report with a graph, slope calculation with units, and a claim-evidence-reasoning conclusion.',
    'Problem set: at least 5 of 6 practice problems correct with GUESS steps shown.',
    'Unit test: graph interpretation, two kinematic-equation problems, one free-fall problem.',
  ],
  quiz: [
    { q: 'A runner completes one full lap of a 400 m track in 100 s, ending where she started. What is her average velocity?',
      choices: ['4.0 m/s', '0 m/s', '0.25 m/s', '40,000 m/s'], a: 1,
      why: 'Average velocity is displacement ÷ time. She ends where she started, so displacement is 0 m and average velocity is 0 m/s. Her average speed is 400 ÷ 100 = 4.0 m/s.',
      trap: 'Using distance (400 m) instead of displacement (0 m). That gives speed, not velocity.', review: 2 },
    { q: 'A ball is thrown straight up. At the very top of its path, what is its acceleration?',
      choices: ['0 m/s²', '9.8 m/s² upward', '9.8 m/s² downward', 'It depends on the mass of the ball'], a: 2,
      why: 'Gravity does not switch off at the top. Velocity is zero for an instant, but it is still changing at 9.8 m/s each second, downward.',
      trap: 'Thinking zero velocity means zero acceleration. Velocity and acceleration are different quantities.', review: 3 },
    { q: 'A car is moving in the negative direction and slowing down. What is the sign of its acceleration?',
      choices: ['Positive', 'Negative', 'Zero', 'Cannot be determined'], a: 0,
      why: 'Slowing down means acceleration points opposite to velocity. Velocity is negative, so acceleration is positive.',
      trap: 'Believing "slowing down" always means negative acceleration.', review: 3 },
    { q: 'On a position-time graph, a horizontal straight line means the object is…',
      choices: ['moving at constant velocity', 'speeding up', 'at rest', 'slowing down'], a: 2,
      why: 'Slope of a position-time graph is velocity. A horizontal line has zero slope, so velocity is zero: the position is not changing.',
      trap: 'Mixing up graph types. A horizontal line means constant velocity only on a velocity-time graph.', review: 4 },
    { q: 'A 1 kg ball and a 10 kg ball are dropped from the same height at the same time. Ignoring air resistance, which lands first?',
      choices: ['The 10 kg ball, about 10 times sooner', 'The 10 kg ball, slightly sooner', 'The 1 kg ball', 'They land at the same time'], a: 3,
      why: 'In free fall every object has the same acceleration, 9.8 m/s². Starting from the same height with the same acceleration gives the same fall time.',
      trap: 'The everyday belief that heavier objects fall faster (true only when air resistance matters).', review: 6 },
    { q: 'A velocity-time graph is a straight line rising from 0 m/s to 10 m/s over 5.0 s. How far does the object travel in those 5.0 s?',
      choices: ['50 m', '25 m', '2.0 m', '10 m'], a: 1,
      why: 'Displacement is the area under the velocity-time graph: a triangle with area ½ × 5.0 s × 10 m/s = 25 m. The average velocity is 5 m/s, not 10 m/s.',
      trap: 'Multiplying the final velocity by the time (10 × 5 = 50 m), which only works at constant velocity.', review: 4 },
    { q: 'A car\'s speed is doubled. With the same braking acceleration, its stopping distance becomes…',
      choices: ['the same', 'twice as long', 'four times as long', 'half as long'], a: 2,
      why: 'From v² = v₀² + 2aΔx with v = 0, Δx = v₀² ÷ (2|a|). Distance depends on speed squared, so doubling speed gives 2² = 4 times the distance.',
      trap: 'Assuming distance is proportional to speed.', review: 5 },
    { q: 'A rock is dropped from rest. Compared with the distance it falls in the first 1 s, how far has it fallen after 3 s?',
      choices: ['3 times as far', '6 times as far', '9 times as far', 'The same distance'], a: 2,
      why: 'Δy = ½gt². After 1 s: 4.9 m. After 3 s: ½(9.8)(3)² = 44.1 m. That is 9 times as far, because distance grows with t².',
      trap: 'Treating falling as constant velocity, where distance would be proportional to time.', review: 6 },
  ],
};
