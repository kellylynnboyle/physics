module.exports = {
  id: '01-kinematics', num: 1, title: 'Kinematics', short: 'Kinematics',
  subtitle: 'Physics | Semester 1, Unit 1 | Position, velocity, acceleration, motion graphs, free fall',
  weeks: 'Weeks 1–4',
  ngss: [
    ['HS-PS2-1 (foundation)', 'Analyze data to support the claim that Newton\'s second law describes the relationship among net force, mass, and acceleration. Kinematics builds the acceleration half of that claim.'],
    ['SEP 4 and 5', 'Analyzing and interpreting data; using mathematics and computational thinking (graphs, slopes, areas, equations).'],
    ['CCC: Patterns; Scale, Proportion, and Quantity', 'Linear versus squared relationships in motion data.'],
  ],
  targets: [
    'I can tell distance from displacement and speed from velocity.',
    'I can calculate average velocity and acceleration with correct units and signs.',
    'I can read position-time and velocity-time graphs (slope and area).',
    'I can choose and solve the right kinematic equation for constant acceleration.',
    'I can explain and calculate free-fall motion.',
  ],
  eq: 'How can we describe and predict where an object will be and how fast it will be moving?',
  concepts: [
    'Position, distance (scalar) and displacement (vector)',
    'Speed (scalar) and velocity (vector); average versus instantaneous',
    'Acceleration as the rate of change of velocity; meaning of its sign',
    'Position-time graphs (slope = velocity) and velocity-time graphs (slope = acceleration, area = displacement)',
    'The four constant-acceleration (kinematic) equations',
    'Free fall: every object accelerates at 9.8 m/s² downward when air resistance is ignored',
  ],
  sections: [
    { h: '1. Position, Distance, and Displacement', cues: [
      { q: 'What is the difference between distance and displacement?', n: [
        '**Distance** = total path length traveled. It is a **scalar** (size only).',
        '**Displacement** = change in position, Δx = x_final − x_initial. It is a **vector** (size and direction).',
        'Displacement only cares about start and end; distance cares about the whole trip.'] },
      { q: 'You walk 4 m east, then 3 m west. What are your distance and displacement?', n: [
        'Distance = 4 m + 3 m = **7 m**.',
        'Displacement: take east as positive. Δx = (+4 m) + (−3 m) = **+1 m (1 m east)**.',
        'Sense check: you ended 1 m from where you started, so displacement must be small.'] },
      { q: 'What is the difference between a scalar and a vector?', n: [
        '**Scalar**: magnitude only (distance, speed, time, mass).',
        '**Vector**: magnitude and direction (displacement, velocity, acceleration, force).',
        'In one dimension, direction is shown with a + or − sign.'] },
    ], ixl: [['Physics C.1', 'Classify vectors and scalars'], ['Physics D.1', 'Distance and displacement in one dimension']] },

    { h: '2. Speed and Velocity', cues: [
      { q: 'How do you calculate average speed and average velocity?', n: [
        '**Average speed** = total distance ÷ total time.',
        '**Average velocity** = displacement ÷ time: v = Δx / Δt. Units: **m/s**.',
        'Velocity has a direction, so it can be negative. Speed cannot.'] },
      { q: 'A runner finishes one 400 m lap in 80 s. What are the average speed and average velocity?', n: [
        'Average speed = 400 m ÷ 80 s = **5.0 m/s**.',
        'The runner ends at the start, so displacement = 0 and average velocity = **0 m/s**.'] },
      { q: 'What does instantaneous velocity mean?', n: [
        '**Instantaneous velocity** is the velocity at one moment (what a speedometer shows, plus direction).',
        'On a position-time graph it is the slope at that one point.'] },
      { q: 'Why is "average the two speeds" usually the wrong way to find average speed?', n: [
        'You spend more **time** at the slower speed, so it counts more.',
        'Always use total distance ÷ total time. Example: 60 km at 30 km/h (2 h) then 60 km at 60 km/h (1 h) gives 120 km ÷ 3 h = **40 km/h**, not 45.'] },
    ], ixl: [['Physics D.2', 'Speed and velocity in one dimension'], ['Grade 8 H.1', 'Calculate velocity from time and distance'], ['Grade 8 H.2', 'Calculate distance from velocity and time'], ['Grade 8 H.3', 'Calculate time from velocity and distance'], ['Grade 8 H.4', 'Calculate velocity, distance, and time I'], ['Grade 8 H.5', 'Calculate velocity, distance, and time II']] },

    { h: '3. Acceleration', cues: [
      { q: 'What is acceleration and what are its units?', n: [
        '**Acceleration** = rate of change of velocity: a = Δv / Δt = (v − v₀) / t.',
        'Units: **m/s²** ("meters per second, each second").',
        'Speeding up, slowing down, and changing direction are all accelerations.'] },
      { q: 'A car goes from rest to 27 m/s in 9.0 s. What is its acceleration?', n: [
        'Known: v₀ = 0, v = 27 m/s, t = 9.0 s.',
        'a = (27 − 0) ÷ 9.0 = **3.0 m/s²**.',
        'Sense check: the car gains 3 m/s every second, so after 9 s it has 27 m/s.'] },
      { q: 'How do you tell whether an object is speeding up or slowing down?', n: [
        'Velocity and acceleration in the **same direction** (same sign): speeding up.',
        'Velocity and acceleration in **opposite directions** (opposite signs): slowing down.',
        'So negative acceleration does **not** always mean slowing down.'] },
    ], ixl: [['Physics D.3', 'Acceleration in one dimension'], ['Grade 8 I.1', 'Identify whether objects are accelerating']] },

    { h: '4. Motion Graphs', cues: [
      { q: 'What does the slope of a position-time graph tell you?', n: [
        'Slope of position-time = **velocity**.',
        'Straight line: constant velocity. Flat line: at rest. Curve: velocity is changing (acceleration).',
        'Steeper line = faster. Downward slope = moving in the negative direction.'] },
      { q: 'What do the slope and the area of a velocity-time graph tell you?', n: [
        'Slope of velocity-time = **acceleration**.',
        'Area between the line and the time axis = **displacement**.',
        'A flat line on a v-t graph means constant velocity, not "at rest" (unless it sits on v = 0).'] },
      { q: 'A v-t graph rises in a straight line from 0 to 12 m/s in 4.0 s. What are the acceleration and displacement?', n: [
        'Acceleration = slope = 12 ÷ 4.0 = **3.0 m/s²**.',
        'Displacement = area of the triangle = ½ × base × height = ½ × 4.0 s × 12 m/s = **24 m**.'] },
    ], ixl: [['Grade 8 H.6', 'Create a distance-time graph'], ['Grade 8 H.7', 'Interpret distance-time graphs']],
      noIxl: 'Velocity-time graphs: use physicsclassroom.com Concept Builders (Kinematics: graph skills).' },

    { h: '5. Kinematic Equations (constant acceleration)', cues: [
      { q: 'What are the four kinematic equations?', n: [
        '**v = v₀ + at**',
        '**Δx = v₀t + ½at²**',
        '**v² = v₀² + 2aΔx**',
        '**Δx = ½(v₀ + v)t**',
        'They only work when acceleration is **constant**.'] },
      { q: 'How do you choose which equation to use?', n: [
        'List the five variables: Δx, v₀, v, a, t. Mark the three you know and the one you want.',
        'Pick the equation that does **not** contain the variable you neither know nor need.',
        'Look for hidden values: "from rest" means v₀ = 0; "comes to a stop" means v = 0.'] },
      { q: 'A car moving at 20 m/s brakes at −5.0 m/s². How far does it travel before stopping, and how long does it take?', n: [
        'Known: v₀ = 20 m/s, v = 0, a = −5.0 m/s². Want Δx (no time given): use v² = v₀² + 2aΔx.',
        '0 = (20)² + 2(−5.0)Δx, so Δx = 400 ÷ 10 = **40 m**.',
        'Time: v = v₀ + at, so t = (0 − 20) ÷ (−5.0) = **4.0 s**.',
        'Sense check with Δx = ½(v₀ + v)t = ½(20)(4.0) = 40 m. It matches.'] },
      { q: 'If a car\'s speed doubles, what happens to its braking distance?', n: [
        'From v² = v₀² + 2aΔx with v = 0: Δx = v₀² ÷ (2|a|).',
        'Distance depends on speed **squared**, so double the speed gives **four times** the distance.'] },
    ], ixl: [['Physics D.4', 'Solve problems using kinematic equations']] },

    { h: '6. Free Fall', cues: [
      { q: 'What is free fall, and what is the acceleration of a free-falling object?', n: [
        '**Free fall**: motion where gravity is the only force (no air resistance).',
        'Near Earth every free-falling object has a = **9.8 m/s² downward** (often written g).',
        'Mass does not matter: heavy and light objects fall together.'] },
      { q: 'A ball is thrown straight up. What are its velocity and acceleration at the very top?', n: [
        'Velocity at the top = **0** for an instant.',
        'Acceleration at the top is **still 9.8 m/s² downward**. If it were zero the ball would hang there.',
        'Going up, the ball slows by 9.8 m/s each second; coming down, it speeds up by 9.8 m/s each second.'] },
      { q: 'A rock is dropped from rest and falls for 3.0 s. How fast is it going and how far has it fallen?', n: [
        'Take down as positive. Known: v₀ = 0, a = 9.8 m/s², t = 3.0 s.',
        'v = v₀ + at = 0 + (9.8)(3.0) = **29.4 m/s downward**.',
        'Δx = v₀t + ½at² = ½(9.8)(3.0)² = **44.1 m**.',
        'Pattern: distance fallen grows with t². After 1 s: 4.9 m. After 2 s: 19.6 m (four times as far).'] },
    ], ixl: [['Physics D.4', 'Solve problems using kinematic equations']],
      noIxl: 'Free fall has no separate IXL skill; practice it inside Physics D.4 and with physicsclassroom.com Concept Builders (Free Fall).' },

    { h: '7. Labs and Measurement', cues: [
      { q: 'In the constant-velocity lab (battery buggy), what do you measure and what does the graph show?', n: [
        'Mark the buggy\'s position every 1.0 s with a meter stick and stopwatch.',
        '**Independent variable**: time. **Dependent variable**: position.',
        'The position-time graph is a straight line. Its slope is the buggy\'s velocity (v = Δx / Δt).'] },
      { q: 'In the cart-on-a-ramp lab, how do you find the acceleration?', n: [
        'Release the cart from rest and time it over a measured distance (or use a motion sensor / video).',
        'From rest, Δx = ½at², so **a = 2Δx / t²**.',
        'Independent variable: ramp height (or distance). Dependent variable: time, then acceleration.'] },
      { q: 'How many significant figures should a calculated answer have?', n: [
        'Multiply or divide: match the measurement with the **fewest significant figures**.',
        'Add or subtract: match the fewest decimal places.',
        'Always write the unit. A number without a unit is not a measurement.'] },
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics A.3', 'Identify the experimental question'], ['Physics B.1', 'Identify significant figures in measurements'], ['Physics B.3', 'Multiply and divide with significant figures'], ['Grade 8 KK.4', 'Abbreviate time, length, speed, and acceleration units']] },
  ],
  tricks: [
    ['"Slope of p-t is v; slope of v-t is a."', 'Any time a question shows a motion graph.'],
    ['"Area under v-t is displacement."', 'When you need how far from a velocity-time graph.'],
    ['List the "Big Five": Δx, v₀, v, a, t. Know three, find one.', 'Start of every kinematic equation problem.'],
    ['"From rest" means v₀ = 0. "Stops" means v = 0. "Dropped" means v₀ = 0 and a = 9.8 m/s² down.', 'Finding hidden given values in word problems.'],
    ['Same signs speed up; opposite signs slow down.', 'Deciding if an object is speeding up or slowing down.'],
  ],
  summary: 'Kinematics describes motion without asking what causes it. Position changes give displacement, displacement over time gives velocity, and velocity change over time gives acceleration. The same story can be told with words, graphs (slope and area), or the four kinematic equations, as long as acceleration is constant. Free fall is the most important example: every object near Earth accelerates downward at 9.8 m/s², whatever its mass and whichever way it is moving.',
  visuals: [
    { img: 'k1', says: 'A position-time graph: the steeper the line, the greater the velocity; a flat line means at rest.', rule: 'slope = v = Δx / Δt' },
    { img: 'k2', says: 'A velocity-time graph: the slope is the acceleration and the shaded area is the displacement.', rule: 'slope = a;  area = Δx' },
    { img: 'k3', says: 'Motion maps: evenly spaced dots mean constant velocity; spreading dots mean speeding up.', rule: 'equal spacing: a = 0;  growing spacing: a ≠ 0' },
    { img: 'k4', says: 'A ball thrown straight up: velocity shrinks, is zero at the top, then grows downward; acceleration never changes.', rule: 'a = 9.8 m/s² down at every point' },
  ],
  plan: [
    ['Physics A.2', 'Identify independent and dependent variables', '7'],
    ['Physics A.3', 'Identify the experimental question', '7'],
    ['Grade 8 KK.4', 'Abbreviate time, length, speed, and acceleration units', '7'],
    ['Physics B.1', 'Identify significant figures in measurements', '7'],
    ['Physics B.3', 'Multiply and divide with significant figures', '7'],
    ['Physics C.1', 'Classify vectors and scalars', '1'],
    ['Physics D.1', 'Distance and displacement in one dimension', '1'],
    ['Grade 8 H.1', 'Calculate velocity from time and distance', '2'],
    ['Grade 8 H.2', 'Calculate distance from velocity and time', '2'],
    ['Grade 8 H.3', 'Calculate time from velocity and distance', '2'],
    ['Grade 8 H.4', 'Calculate velocity, distance, and time I', '2'],
    ['Grade 8 H.5', 'Calculate velocity, distance, and time II', '2'],
    ['Physics D.2', 'Speed and velocity in one dimension', '2'],
    ['Grade 8 H.6', 'Create a distance-time graph', '4'],
    ['Grade 8 H.7', 'Interpret distance-time graphs', '4'],
    ['Grade 8 I.1', 'Identify whether objects are accelerating', '3'],
    ['Physics D.3', 'Acceleration in one dimension', '3'],
    ['Physics D.4', 'Solve problems using kinematic equations', '5, 6'],
  ],
  noMatch: 'No IXL match: velocity-time graphs (slope and area) and free fall as its own topic. Use physicsclassroom.com Concept Builders for Kinematics graphs and Free Fall.',
  objectives: [
    ['K1', 'Distinguish distance from displacement and speed from velocity, and calculate each for a described trip.', 'SEP 5', 'Exit ticket: 3 trip descriptions, all four quantities correct with units and direction'],
    ['K2', 'Calculate average velocity and acceleration from data, with correct units and signs.', 'SEP 5', 'Practice set items 1–3; IXL Physics D.2, D.3 at 80+'],
    ['K3', 'Interpret position-time and velocity-time graphs using slope and area, and sketch one graph from the other.', 'SEP 4', 'Graph-matching task; quiz items on graphs'],
    ['K4', 'Select and solve the correct kinematic equation for a constant-acceleration problem, showing givens, equation, substitution, units, and a sense check.', 'SEP 5; HS-PS2-1 foundation', 'Unit test free-response; IXL Physics D.4 at 80+'],
    ['K5', 'Explain free fall (constant 9.8 m/s² downward, independent of mass) and solve drop and toss problems.', 'SEP 6', 'Written explanation of the "top of the path" question plus two calculations'],
    ['K6', 'Collect motion data in a lab, graph it, and use the slope to report a velocity or acceleration with units.', 'SEP 3, SEP 4', 'Lab report scored with the lab rubric'],
  ],
  resources: [
    ['The Physics Classroom: 1-D Kinematics tutorial', 'https://www.physicsclassroom.com/class/1DKin', 'Plain-language lessons that match the vocabulary in these notes'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Self-checking practice for graphs and free fall, where IXL has gaps'],
    ['PhET simulation: The Moving Man', 'https://phet.colorado.edu/en/simulations/moving-man', 'Watch position, velocity, and acceleration graphs draw live'],
    ['Khan Academy: One-dimensional motion', 'https://www.khanacademy.org/science/physics/one-dimensional-motion', 'Video walkthroughs of kinematic equation problems'],
    ['OpenStax Physics (free high school textbook), Chapters 2–3', 'https://openstax.org/details/books/physics', 'Reference reading and extra end-of-chapter problems'],
    ['IXL Physics, sections C and D', 'https://www.ixl.com/science/physics', 'Skill practice to SmartScore 80+'],
  ],
  practice: [
    ['A cyclist rides 150 m north in 30 s, then 60 m south in 20 s. Find the distance, displacement, average speed, and average velocity.', 'Distance 210 m; displacement 90 m north; average speed 210 ÷ 50 = 4.2 m/s; average velocity 90 ÷ 50 = 1.8 m/s north.'],
    ['A train speeds up from 10 m/s to 30 m/s in 40 s. Find its acceleration and how far it travels in that time.', 'a = 20 ÷ 40 = 0.50 m/s². Δx = ½(10 + 30)(40) = 800 m.'],
    ['A sprinter starts from rest and accelerates at 2.5 m/s² for 4.0 s. Find the final velocity and the distance covered.', 'v = 10 m/s. Δx = ½(2.5)(4.0)² = 20 m.'],
    ['A car traveling at 30 m/s brakes to a stop in 75 m. Find its acceleration.', '0 = 30² + 2a(75), so a = −900 ÷ 150 = −6.0 m/s².'],
    ['A stone is dropped from a bridge and hits the water 2.0 s later. How high is the bridge and how fast is the stone moving at impact?', 'Height = ½(9.8)(2.0)² = 19.6 m. Speed = 9.8 × 2.0 = 19.6 m/s.'],
    ['A ball is thrown straight up at 14.7 m/s. How long until it reaches the top, and how high does it go?', 't = 14.7 ÷ 9.8 = 1.5 s. Height = (14.7)² ÷ (2 × 9.8) = 11.0 m.'],
  ],
  apps: [
    'Driving safety: why stopping distance quadruples when speed doubles, and why following distance matters.',
    'Sports: a sprinter\'s acceleration phase versus top-speed phase; reading split times as a velocity-time story.',
    'GPS and fitness trackers: how a phone turns position data into speed and pace.',
    'Earth science link: tracking how fast tectonic plates move (cm per year) uses the same v = Δx / Δt.',
    'Crash investigation: skid-mark length used to estimate a car\'s speed before braking.',
  ],
  lab: 'Constant-velocity buggy lab, then cart-on-a-ramp acceleration lab (stopwatch and meter stick, or motion sensor / phone video).',
  quiz: [
    { q: 'A runner completes exactly one lap of a 400 m track in 80 s. What is the runner\'s average velocity?', c: ['5.0 m/s', '0 m/s', '0.2 m/s', '400 m/s'], a: 1,
      why: 'Average velocity uses displacement. The runner finishes where they started, so displacement is 0 and average velocity is 0 m/s. The 5.0 m/s is the average speed.', trap: 'Using distance when the question asks for velocity.' },
    { q: 'A ball is thrown straight up. At the very top of its path, its acceleration is:', c: ['zero, because it has stopped', '9.8 m/s² upward', '9.8 m/s² downward', 'changing from up to down'], a: 2,
      why: 'Gravity never switches off. Velocity is zero for an instant, but it is still changing at 9.8 m/s each second, downward.', trap: 'Thinking zero velocity means zero acceleration.' },
    { q: 'An object has a negative acceleration. Which statement must be true?', c: ['It is slowing down.', 'It is moving in the negative direction.', 'Its velocity is becoming more negative (or less positive).', 'It will stop soon.'], a: 2,
      why: 'Negative acceleration only says the velocity is changing in the negative direction. If the object is already moving in the negative direction, it is speeding up.', trap: 'Treating "negative acceleration" as another way of saying "slowing down".' },
    { q: 'A position-time graph is a horizontal straight line above the time axis. The object is:', c: ['moving at constant velocity', 'at rest', 'accelerating', 'moving backward'], a: 1,
      why: 'Slope of a position-time graph is velocity. A horizontal line has zero slope, so the velocity is zero: the object sits at one position.', trap: 'Reading a position-time graph as if it were a velocity-time graph.' },
    { q: 'A velocity-time graph is a straight line from 0 m/s at t = 0 to 10 m/s at t = 5 s. How far did the object travel?', c: ['50 m', '2 m', '25 m', '10 m'], a: 2,
      why: 'Displacement is the area under the line. The shape is a triangle: ½ × 5 s × 10 m/s = 25 m. Multiplying 10 × 5 uses the final speed for the whole time.', trap: 'Using d = vt with the final velocity instead of the area (or the average velocity).' },
    { q: 'A bowling ball and a tennis ball are dropped from the same height at the same time. Ignoring air resistance, which lands first?', c: ['The bowling ball, because it is heavier', 'The tennis ball, because it is lighter', 'They land at the same time', 'It depends on the height'], a: 2,
      why: 'In free fall every object has the same acceleration, 9.8 m/s² downward, no matter its mass.', trap: 'Believing heavier objects fall faster.' },
    { q: 'You drive 60 km at 30 km/h, then another 60 km at 60 km/h. What is your average speed for the whole trip?', c: ['45 km/h', '40 km/h', '50 km/h', '90 km/h'], a: 1,
      why: 'Total distance = 120 km. Total time = 2 h + 1 h = 3 h. Average speed = 120 ÷ 3 = 40 km/h. You spend more time at the slower speed, so it counts more.', trap: 'Averaging the two speeds instead of dividing total distance by total time.' },
    { q: 'A car\'s speed doubles. With the same braking acceleration, its stopping distance becomes:', c: ['the same', 'twice as long', 'three times as long', 'four times as long'], a: 3,
      why: 'From v² = v₀² + 2aΔx with v = 0, the distance is proportional to v₀². Doubling speed gives 2² = 4 times the distance.', trap: 'Assuming distance grows in step with speed (linear thinking).' },
    { q: 'A car goes around a curve with its speedometer steady at 20 m/s. Is the car accelerating?', c: ['No, its speed is constant', 'Yes, because its direction is changing', 'Only if the road is banked', 'Only if it is going downhill'], a: 1,
      why: 'Velocity is a vector. A change in direction is a change in velocity, and any change in velocity is an acceleration.', trap: 'Thinking acceleration only means a change in speed.' },
    { q: 'A rock dropped from rest falls 4.9 m in the first second. How far has it fallen after 2 seconds in total?', c: ['9.8 m', '14.7 m', '19.6 m', '4.9 m'], a: 2,
      why: 'Δx = ½at². Distance depends on t², so twice the time gives four times the distance: 4 × 4.9 = 19.6 m.', trap: 'Doubling the distance when the time doubles.' },
  ],
};
