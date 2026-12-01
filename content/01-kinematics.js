// Unit 1: Kinematics. Single source for the outline, Cornell notes (.md and .docx) and quiz.
// Text markup: **bold** marks key terms and worked answers.
module.exports = {
  num: 1,
  slug: '01-kinematics',
  title: 'Kinematics',
  subtitle: 'Physics | Semester 1, Unit 1 | Position, velocity, acceleration, motion graphs, free fall',
  weeks: 'Weeks 1–4',
  ngss: ['HS-PS2-1 (foundation)'],
  ngssNote:
    'Kinematics has no performance expectation of its own. It supplies the motion data and math (a = Δv/Δt, graphs) that HS-PS2-1 needs. Practices: Analyzing and Interpreting Data; Using Mathematics and Computational Thinking. Crosscutting concept: Patterns.',
  essentialQuestion: 'How can we describe and predict where an object will be and how fast it will be moving?',
  targets: [
    'I can tell distance from displacement and speed from velocity, and calculate each.',
    'I can calculate acceleration and say whether an object is speeding up or slowing down from the signs of v and a.',
    'I can read position-time and velocity-time graphs using slope and area.',
    'I can choose and solve the right kinematic equation for constant acceleration.',
    'I can solve free-fall problems using g = 9.8 m/s² downward.',
  ],
  concepts: [
    'Scalars vs vectors; reference point and positive direction',
    'Distance vs displacement; speed vs velocity (average and instantaneous)',
    'Acceleration as the rate of change of velocity; meaning of its sign',
    'Position-time and velocity-time graphs (slope and area)',
    'The four constant-acceleration (kinematic) equations',
    'Free fall: every object accelerates at g = 9.8 m/s² downward when only gravity acts',
  ],
  sections: [
    {
      title: 'Describing Motion: Distance and Displacement',
      rows: [
        {
          cue: 'What is the difference between distance and displacement?',
          notes: [
            '**Distance** = total length of the path traveled. Scalar, never negative.',
            '**Displacement** = change in position, **Δx = x_final − x_initial**. Vector: it has a size and a direction (sign).',
            'Worked: walk 4 m east, then 3 m west. Distance = 4 + 3 = **7 m**. Displacement = +4 − 3 = **1 m east**.',
          ],
        },
        {
          cue: 'Which motion quantities are scalars and which are vectors?',
          notes: [
            '**Scalars** (size only): distance, speed, time, mass.',
            '**Vectors** (size and direction): displacement, velocity, acceleration, force.',
          ],
        },
        {
          cue: 'Why do you choose a reference point and a positive direction first?',
          notes: [
            'Position is measured from a **reference point** (origin). The sign of a vector tells its direction, so pick + (for example right or up) before you start and keep it for the whole problem.',
          ],
        },
      ],
      ixl: [['Physics', 'C.1', 'Classify vectors and scalars'], ['Physics', 'D.1', 'Distance and displacement in one dimension']],
    },
    {
      title: 'Speed and Velocity',
      rows: [
        {
          cue: 'How do you calculate average speed and average velocity?',
          notes: [
            '**Average speed = distance ÷ time.** **Average velocity = displacement ÷ time (v = Δx/Δt).** Units: m/s.',
            'Worked: a runner does one lap of a 400 m track in 80 s. Speed = 400 ÷ 80 = **5.0 m/s**. Displacement is 0 (back at the start), so average velocity = **0 m/s**.',
          ],
        },
        {
          cue: 'Why is average speed not the average of the two speeds?',
          notes: [
            'Average speed is **total distance ÷ total time**. The slower part of a trip takes more time, so it counts more.',
            'Worked: 60 km at 30 km/h (2 h), then 60 km at 60 km/h (1 h). Average = 120 km ÷ 3 h = **40 km/h**, not 45.',
          ],
        },
        {
          cue: 'What does constant velocity mean?',
          notes: [
            'Same speed **and** same direction. Equal displacements every second. Acceleration = 0.',
            '**Instantaneous velocity** is the velocity at one moment (what a speedometer plus a compass would show).',
          ],
        },
      ],
      ixl: [
        ['Grade 8', 'H.1', 'Calculate velocity from time and distance'],
        ['Grade 8', 'H.2', 'Calculate distance from velocity and time'],
        ['Grade 8', 'H.3', 'Calculate time from velocity and distance'],
        ['Grade 8', 'H.4', 'Calculate velocity, distance, and time I'],
        ['Grade 8', 'H.5', 'Calculate velocity, distance, and time II'],
        ['Physics', 'D.2', 'Speed and velocity in one dimension'],
      ],
    },
    {
      title: 'Acceleration',
      rows: [
        {
          cue: 'What is acceleration and what are its units?',
          notes: [
            '**Acceleration = change in velocity ÷ time, a = Δv/Δt.** Units: **m/s²** (meters per second, each second).',
            'Worked: a car goes from 0 to 20 m/s in 5.0 s. a = (20 − 0) ÷ 5.0 = **4.0 m/s²**.',
          ],
        },
        {
          cue: 'Does negative acceleration always mean slowing down?',
          notes: [
            '**No.** The sign of a gives its direction, not whether the object slows.',
            '**Same signs (v and a) = speeding up. Opposite signs = slowing down.**',
            'Example: v = −5 m/s and a = −2 m/s². Both negative, so the object speeds up in the negative direction.',
          ],
        },
        {
          cue: 'Can an object have zero velocity and still be accelerating?',
          notes: [
            '**Yes.** A ball at the top of a toss has v = 0 for an instant, but a = **9.8 m/s² downward** the whole time. If a were 0 there, the ball would stay at the top.',
          ],
        },
      ],
      ixl: [['Grade 8', 'I.1', 'Identify whether objects are accelerating'], ['Physics', 'D.3', 'Acceleration in one dimension']],
    },
    {
      title: 'Motion Graphs',
      rows: [
        {
          cue: 'What does the slope of a position-time graph tell you?',
          notes: [
            '**Slope of position-time = velocity.**',
            'Straight sloped line = constant velocity. Curve = changing velocity (acceleration). Horizontal line = at rest.',
          ],
        },
        {
          cue: 'What do the slope and the area of a velocity-time graph tell you?',
          notes: [
            '**Slope of velocity-time = acceleration. Area under velocity-time = displacement.**',
            'Worked: v rises steadily from 0 to 12 m/s in 4.0 s. Slope = 12 ÷ 4.0 = **3.0 m/s²**. Area = ½ × 4.0 × 12 = **24 m**.',
          ],
        },
        {
          cue: 'How does "at rest" look on each graph?',
          notes: [
            'Position-time: a **horizontal line** (position not changing).',
            'Velocity-time: a line **on the time axis** (v = 0). A horizontal line above the axis is constant velocity, not rest.',
          ],
        },
      ],
      ixl: [['Grade 8', 'H.6', 'Create a distance-time graph'], ['Grade 8', 'H.7', 'Interpret distance-time graphs']],
    },
    {
      title: 'Kinematic Equations',
      rows: [
        {
          cue: 'What are the four kinematic equations, and when do they work?',
          notes: [
            'They work only when **acceleration is constant**.',
            '**v = v₀ + at**',
            '**Δx = v₀t + ½at²**',
            '**v² = v₀² + 2aΔx**',
            '**Δx = ½(v₀ + v)t**',
          ],
        },
        {
          cue: 'How do you choose which equation to use?',
          notes: [
            'List the five variables (v₀, v, a, t, Δx). Write the three you know and the one you want. Pick the equation that **leaves out the variable you neither know nor need**.',
          ],
        },
        {
          cue: 'A car starts from rest and accelerates at 3.0 m/s² for 6.0 s. How fast and how far?',
          notes: [
            'Known: v₀ = 0, a = 3.0 m/s², t = 6.0 s.',
            'v = v₀ + at = 0 + 3.0 × 6.0 = **18 m/s**.',
            'Δx = v₀t + ½at² = 0 + ½ × 3.0 × 6.0² = **54 m**.',
            'Sense check: average velocity 9 m/s for 6 s is 54 m.',
          ],
        },
        {
          cue: 'How does doubling your speed change braking distance?',
          notes: [
            'From v² = v₀² + 2aΔx with v = 0: Δx = v₀² ÷ (2 × braking rate). Distance depends on **speed squared**.',
            'Worked: 20 m/s, braking at 5.0 m/s². Δx = 400 ÷ 10 = **40 m**. At 40 m/s: 1600 ÷ 10 = **160 m**. **Double the speed, four times the distance.**',
          ],
        },
      ],
      ixl: [['Physics', 'D.4', 'Solve problems using kinematic equations']],
    },
    {
      title: 'Free Fall',
      rows: [
        {
          cue: 'What is free fall, and what is the acceleration?',
          notes: [
            '**Free fall** = motion with only gravity acting (air resistance ignored).',
            'Every object in free fall accelerates at **g = 9.8 m/s² downward**, whether moving up, moving down, or at the top.',
          ],
        },
        {
          cue: 'Do heavier objects fall faster?',
          notes: [
            '**No.** Without air resistance all masses fall with the same acceleration and land together when dropped from the same height. A feather falls slowly in air only because of air resistance.',
          ],
        },
        {
          cue: 'A rock is dropped from rest. How fast is it moving and how far has it fallen after 2.0 s?',
          notes: [
            'v = gt = 9.8 × 2.0 = **19.6 m/s downward**.',
            'd = ½gt² = ½ × 9.8 × 2.0² = **19.6 m**.',
            'Distance grows with t²: after 3 s it has fallen 9 times as far as after 1 s.',
          ],
        },
        {
          cue: 'A ball is thrown straight up at 14.7 m/s. How long to the top, and how high?',
          notes: [
            'At the top v = 0. t = v₀ ÷ g = 14.7 ÷ 9.8 = **1.5 s**.',
            'Height = v₀² ÷ (2g) = 216.1 ÷ 19.6 = **11.0 m**.',
            'Symmetry: it takes 1.5 s to come back down and returns to the hand at **14.7 m/s downward**.',
          ],
        },
      ],
      ixl: [['Physics', 'D.4', 'Solve problems using kinematic equations']],
      ixlNote: 'IXL has no separate free-fall skill. Use D.4 and The Physics Classroom Concept Builder "Free Fall".',
    },
    {
      title: 'Labs and Measurement',
      rows: [
        {
          cue: 'In a constant-velocity cart (buggy) lab, what are the variables and what does the graph show?',
          notes: [
            '**Independent variable:** time. **Dependent variable:** position. Keep the same cart and surface.',
            'Plot position vs time. A straight line means constant velocity, and **the slope is the cart\'s velocity**.',
          ],
        },
        {
          cue: 'How can you measure g in class?',
          notes: [
            'Drop an object from a measured height h and time the fall (video or photogate). Use **g = 2h ÷ t²**.',
            'Record measurements with units and the correct significant figures, and repeat trials to reduce timing error.',
          ],
        },
      ],
      ixl: [
        ['Physics', 'A.2', 'Identify independent and dependent variables'],
        ['Physics', 'B.1', 'Identify significant figures in measurements'],
        ['Grade 8', 'KK.4', 'Abbreviate time, length, speed, and acceleration units'],
      ],
    },
  ],
  tricks: [
    '**Slope of position-time = velocity. Slope of velocity-time = acceleration. Area under velocity-time = displacement.**',
    '**Same signs speed up, opposite signs slow down** (compare v and a).',
    '**GUESS:** Givens, Unknown, Equation, Substitute, Solve.',
    '**At the top: v = 0, a = 9.8 m/s² down.**',
    '**Double the speed, four times the braking distance.**',
  ],
  mnemonics: [
    ['GUESS (Givens, Unknown, Equation, Substitute, Solve)', 'Use on every calculation problem so no step or unit is skipped.'],
    ['Slope and area rules for graphs', 'Use whenever a question shows a position-time or velocity-time graph.'],
    ['Same signs speed up, opposite signs slow down', 'Use when a question asks whether an object is speeding up or slowing down.'],
    ['Pick the equation missing the variable you do not need', 'Use to choose among the four kinematic equations.'],
    ['g = 9.8 m/s² down, always', 'Use for anything dropped or thrown once it leaves the hand.'],
  ],
  summary:
    'Kinematics describes motion without asking what causes it. Displacement, velocity and acceleration are vectors, so direction and sign matter. Velocity is how fast position changes and acceleration is how fast velocity changes. Those two ideas appear as slopes on motion graphs, and the area under a velocity-time graph gives displacement. When acceleration is constant, four equations connect v₀, v, a, t and Δx. Free fall is the most important case: every object accelerates at 9.8 m/s² downward.',
  visuals: [
    { img: 'pt-graph.png', says: 'On a position-time graph a straight line is constant velocity and a curve is acceleration.', rule: 'Slope = velocity' },
    { img: 'vt-graph.png', says: 'On a velocity-time graph the steepness is the acceleration and the shaded area is the displacement.', rule: 'Slope = a, area = Δx' },
    { img: 'motion-map.png', says: 'Dots at equal time intervals: even spacing is constant velocity, growing spacing is speeding up.', rule: 'v = Δx/Δt, a = Δv/Δt' },
    { img: 'freefall.png', says: 'A dropped ball covers more distance each second because its speed grows by 9.8 m/s every second.', rule: 'v = gt, d = ½gt²' },
  ],
  noIxl: 'Velocity-time graphs and free fall have no dedicated IXL skill. Use The Physics Classroom Concept Builders "Graph That Motion", "Name That Motion" and "Free Fall".',
  resources: [
    ['The Physics Classroom: 1-D Kinematics tutorial', 'https://www.physicsclassroom.com/class/1DKin', 'Short lessons with checks for every topic in this unit.'],
    ['The Physics Classroom Concept Builders: Kinematics', 'https://www.physicsclassroom.com/Concept-Builders/Kinematics', 'Self-checking practice on graphs, motion maps and free fall.'],
    ['PhET simulation: The Moving Man', 'https://phet.colorado.edu/en/simulations/moving-man', 'Move a figure and watch position, velocity and acceleration graphs draw live.'],
    ['OpenStax High School Physics, chapters 2–3', 'https://openstax.org/details/books/physics', 'Free textbook reading and extra problems.'],
    ['Khan Academy: One-dimensional motion', 'https://www.khanacademy.org/science/physics/one-dimensional-motion', 'Video walk-throughs of the kinematic equations.'],
  ],
  practice: [
    ['A hiker walks 5.0 km east, then 2.0 km west, in 2.0 h. Find the distance, displacement, average speed and average velocity.', 'Distance 7.0 km; displacement 3.0 km east; average speed 3.5 km/h; average velocity 1.5 km/h east.'],
    ['A cyclist speeds up from 4.0 m/s to 10.0 m/s in 3.0 s. Find the acceleration and the distance covered.', 'a = 6.0 ÷ 3.0 = 2.0 m/s²; Δx = ½(4.0 + 10.0)(3.0) = 21 m.'],
    ['A plane starts from rest and needs 60 m/s to take off. It accelerates at 3.0 m/s². How long a runway does it need, and how long does it take?', 'Δx = 60² ÷ (2 × 3.0) = 600 m; t = 60 ÷ 3.0 = 20 s.'],
    ['A rock dropped from a bridge hits the water 2.5 s later. How high is the bridge and how fast is the rock moving at impact?', 'h = ½ × 9.8 × 2.5² = 30.6 m (about 31 m); v = 9.8 × 2.5 = 24.5 m/s.'],
    ['A ball is thrown straight up at 19.6 m/s. Find the time to the top, the maximum height and the total time in the air.', 't = 19.6 ÷ 9.8 = 2.0 s; h = 19.6² ÷ 19.6 = 19.6 m; total time 4.0 s.'],
  ],
  realWorld: [
    'Driving safety: following distance and why braking distance quadruples when speed doubles.',
    'Sports: sprint split times (average vs instantaneous speed) and reaction time at the start.',
    'GPS and fitness trackers: how distance, pace and displacement are computed from position data.',
    'Amusement park drop towers: free-fall time and speed from a known height.',
  ],
  objectives: [
    ['K1', 'Distinguish and calculate distance, displacement, speed and velocity.', 'Cues in sections 1–2; quiz Q1, Q8; practice 1'],
    ['K2', 'Calculate acceleration and interpret the signs of v and a.', 'Cues in section 3; quiz Q2, Q3; practice 2'],
    ['K3', 'Interpret position-time and velocity-time graphs using slope and area.', 'Cues in section 4; quiz Q4, Q7; buggy lab graph'],
    ['K4', 'Select and solve kinematic equations for constant acceleration.', 'Cues in section 5; quiz Q6; practice 2–3; IXL D.4'],
    ['K5', 'Solve free-fall problems and explain why mass does not matter.', 'Cues in section 6; quiz Q5, Q9, Q10; practice 4–5'],
  ],
  quiz: [
    {
      q: 'A runner completes exactly one lap of a 400 m track. What is the runner\'s displacement?',
      choices: ['0 m', '400 m', '200 m', '800 m'],
      why: 'Displacement is the change in position. The runner ends where they started, so it is 0 m. The 400 m is the distance.',
      miss: 'Treating distance and displacement as the same thing.',
    },
    {
      q: 'A ball is thrown straight up. At the very top of its path, what is its acceleration? (Ignore air resistance.)',
      choices: ['9.8 m/s² downward', '0 m/s²', '9.8 m/s² upward', 'It depends on how hard it was thrown'],
      why: 'Gravity keeps acting at the top. Velocity is zero for an instant, but it is still changing at 9.8 m/s every second, downward.',
      miss: 'Thinking zero velocity means zero acceleration.',
    },
    {
      q: 'A car is moving in the negative direction and has a negative acceleration. What is the car doing?',
      choices: ['Speeding up', 'Slowing down', 'Moving at constant speed', 'Turning around'],
      why: 'Velocity and acceleration have the same sign, so the speed increases. Negative acceleration only tells the direction of the acceleration.',
      miss: 'Believing negative acceleration always means slowing down.',
    },
    {
      q: 'A velocity-time graph is a horizontal line at +4 m/s. What is the object doing?',
      choices: ['Moving at a constant 4 m/s', 'Sitting at rest', 'Speeding up steadily', 'Moving back toward the start'],
      why: 'A horizontal line on a velocity-time graph means velocity is not changing. Since it sits at +4 m/s, the object moves steadily at 4 m/s. Rest would be a line at v = 0.',
      miss: 'Reading a velocity-time graph as if it were a position-time graph.',
    },
    {
      q: 'A 1 kg ball and a 10 kg ball are dropped from the same height at the same time. Ignoring air resistance, which lands first?',
      choices: ['They land at the same time', 'The 10 kg ball', 'The 1 kg ball', 'The 10 kg ball lands 10 times sooner'],
      why: 'Without air resistance every object falls with the same acceleration, 9.8 m/s², so they land together.',
      miss: 'Thinking heavier objects fall faster.',
    },
    {
      q: 'A car traveling at 20 m/s needs 40 m to brake to a stop. With the same brakes, how far does it need at 40 m/s?',
      choices: ['160 m', '80 m', '40 m', '120 m'],
      why: 'Stopping distance depends on speed squared (Δx = v₀² ÷ 2a). Twice the speed gives four times the distance: 4 × 40 = 160 m.',
      miss: 'Assuming braking distance doubles when speed doubles.',
    },
    {
      q: 'An object speeds up steadily from 0 to 10 m/s in 5 s. How far does it travel in that time?',
      choices: ['25 m', '50 m', '10 m', '2 m'],
      why: 'Displacement is the area under the velocity-time graph: ½ × 5 s × 10 m/s = 25 m. Using 10 m/s for the whole time gives 50 m, which is too much because the object was slower earlier.',
      miss: 'Using the final velocity instead of the average velocity.',
    },
    {
      q: 'You drive 60 km at 30 km/h, then another 60 km at 60 km/h. What is your average speed for the trip?',
      choices: ['40 km/h', '45 km/h', '50 km/h', '90 km/h'],
      why: 'Average speed is total distance ÷ total time: 120 km ÷ (2 h + 1 h) = 40 km/h. You spend more time at the slower speed.',
      miss: 'Averaging the two speeds instead of dividing total distance by total time.',
    },
    {
      q: 'A rock is dropped from rest. Compared with how far it falls in the first 1 s, how far has it fallen after 3 s?',
      choices: ['9 times as far', '3 times as far', '6 times as far', 'The same distance each second'],
      why: 'Distance fallen is d = ½gt², which grows with time squared. 3² = 9, so it has fallen 9 times as far (44.1 m vs 4.9 m).',
      miss: 'Thinking a falling object covers equal distances each second.',
    },
    {
      q: 'A ball is thrown straight up at 15 m/s and caught at the same height. Ignoring air resistance, how fast is it moving when caught?',
      choices: ['15 m/s', 'Less than 15 m/s', 'More than 15 m/s', '0 m/s'],
      why: 'The trip is symmetric. Gravity removes 9.8 m/s each second on the way up and adds it back on the way down, so the speed at the same height is the same.',
      miss: 'Thinking the ball loses speed for good on the way up or gains extra on the way down.',
    },
  ],
};
