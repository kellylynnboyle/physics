module.exports = {
  num: 1, slug: '01-kinematics', title: 'Kinematics', pacing: 'Weeks 1–4',
  subtitle: '11th Grade Physics | Semester 1, Unit 1 | Position, velocity, acceleration, motion graphs, free fall',
  eq: 'How can we describe and predict the motion of an object using words, graphs, and equations?',
  ngss: [
    ['HS-PS2-1', 'Builds the tools this standard depends on: tables and graphs of position and velocity as a function of time for objects such as a falling object or a cart on a ramp.'],
    ['SEP: Analyzing and Interpreting Data; Using Mathematics', 'Read slope and area from motion graphs and use algebra to predict motion.'],
  ],
  objectives: [
    ['K1', 'Distinguish scalars from vectors, distance from displacement, and speed from velocity.'],
    ['K2', 'Define acceleration and tell from the signs of velocity and acceleration whether an object is speeding up or slowing down.'],
    ['K3', 'Interpret position-time and velocity-time graphs using slope and area.'],
    ['K4', 'Choose and solve the correct kinematic equation for constant acceleration.'],
    ['K5', 'Analyze free fall, including the top of the path for an object thrown upward.'],
    ['K6', 'Collect and graph motion data in the lab, identifying variables and using correct units and significant figures.'],
  ],
  concepts: [
    ['Scalar / vector', 'A scalar has size only (distance, speed, time, mass). A vector has size and direction (displacement, velocity, acceleration).'],
    ['Distance / displacement', 'Distance is the total path length. Displacement is the straight-line change in position, with direction.'],
    ['Speed / velocity', 'Average speed = distance ÷ time. Average velocity = displacement ÷ time.'],
    ['Acceleration', 'The rate at which velocity changes: a = Δv ÷ t, measured in m/s².'],
    ['Slope and area', 'Slope of position-time = velocity. Slope of velocity-time = acceleration. Area under velocity-time = displacement.'],
    ['Kinematic equations', 'Four equations linking d, vi, vf, a and t when acceleration is constant.'],
    ['Free fall', 'Motion under gravity alone: a = 9.8 m/s² downward for every object, whatever its mass.'],
  ],
  sections: [
    { title: 'Describing Motion', group: 'core', rows: [
      ['What is the difference between a scalar and a vector?', [
        'A **scalar** has magnitude (size) only: distance, speed, time, mass.',
        'A **vector** has magnitude and direction: displacement, velocity, acceleration, force.',
        'In one dimension, direction is shown with a sign: + for right or up, − for left or down.']],
      ['How is distance different from displacement?', [
        '**Distance** is the total length of the path traveled. It is never negative.',
        '**Displacement** is the change in position, Δx = final position − starting position, with direction.',
        '**Worked example:** Walk 4 m east, then 3 m west. Distance = 4 + 3 = **7 m**. Displacement = 4 − 3 = **1 m east**.']],
      ['How is average speed different from average velocity?', [
        '**Average speed** = distance ÷ time. **Average velocity** = displacement ÷ time.',
        '**Worked example:** One lap of a 400 m track in 80 s. Speed = 400 ÷ 80 = **5.0 m/s**. Displacement is 0, so average velocity = **0 m/s**.',
        'Sense check: the two are equal only when the object moves in a straight line without turning around.']],
    ], ixl: [['Physics C.1', 'Classify vectors and scalars'], ['Physics D.1', 'Distance and displacement in one dimension'], ['Physics D.2', 'Speed and velocity in one dimension'], ['Grade 8 H.1', 'Calculate velocity from time and distance'], ['Grade 8 H.2', 'Calculate distance from velocity and time'], ['Grade 8 H.3', 'Calculate time from velocity and distance'], ['Grade 8 H.4', 'Calculate velocity, distance, and time I'], ['Grade 8 H.5', 'Calculate velocity, distance, and time II']] },
    { title: 'Acceleration', group: 'core', rows: [
      ['What is acceleration, and what are its units?', [
        '**Acceleration** is how fast velocity changes: **a = Δv ÷ t = (vf − vi) ÷ t**. Units: m/s² (meters per second, each second).',
        'It is a vector. Speeding up, slowing down, and changing direction are all accelerations.',
        '**Worked example:** A car goes from rest to 27 m/s in 9.0 s. a = (27 − 0) ÷ 9.0 = **3.0 m/s²**. Each second it gains 3.0 m/s.']],
      ['How can you tell if an object is speeding up or slowing down?', [
        'Compare the signs of velocity and acceleration.',
        '**Same sign** (both + or both −): speeding up. **Opposite signs:** slowing down.',
        'So a negative acceleration does not always mean slowing down. A car moving in the − direction with a − acceleration is speeding up.']],
      ['Can an object have zero velocity and still be accelerating?', [
        'Yes. A ball thrown straight up has **v = 0** at the top, but its acceleration is still **9.8 m/s² downward**.',
        'If acceleration were zero at the top, the ball would stay there.']],
    ], ixl: [['Physics D.3', 'Acceleration in one dimension'], ['Grade 8 I.1', 'Identify whether objects are accelerating']] },
    { title: 'Motion Graphs', group: 'core', rows: [
      ['What does the slope of a position-time graph tell you?', [
        'The slope is the **velocity**.',
        'Flat line: at rest. Straight sloped line: constant velocity. Curve getting steeper: speeding up.',
        'A line sloping downward means negative velocity (moving back toward the start).']],
      ['What does the slope of a velocity-time graph tell you?', [
        'The slope is the **acceleration**.',
        'A flat line above zero is **constant velocity**, not rest. The object is at rest only when the line sits on v = 0.',
        'A line crossing the time axis means the object changed direction.']],
      ['What does the area under a velocity-time graph tell you?', [
        'The area between the line and the time axis is the **displacement**.',
        '**Worked example:** Velocity rises steadily from 0 to 12 m/s in 4.0 s. The shape is a triangle: area = ½ × base × height = ½ × 4.0 × 12 = **24 m**.',
        'Slope check on the same graph: 12 ÷ 4.0 = 3.0 m/s².']],
    ], ixl: [['Grade 8 H.6', 'Create a distance-time graph'], ['Grade 8 H.7', 'Interpret distance-time graphs']] },
    { title: 'Kinematic Equations', group: 'core', rows: [
      ['What are the four kinematic equations?', [
        '**vf = vi + a·t**',
        '**d = vi·t + ½·a·t²**',
        '**vf² = vi² + 2·a·d**',
        '**d = ½(vi + vf)·t**',
        'They work only when acceleration is constant.']],
      ['How do you choose which equation to use?', [
        'List the five variables: d, vi, vf, a, t. Write the three you know and the one you want.',
        'Pick the equation that **leaves out** the variable you neither know nor want.',
        'Watch for hidden values: "from rest" means vi = 0; "comes to a stop" means vf = 0.']],
      ['A car starts from rest and accelerates at 3.0 m/s² for 6.0 s. How far does it go and how fast is it moving?', [
        'Known: vi = 0, a = 3.0 m/s², t = 6.0 s.',
        'd = vi·t + ½·a·t² = 0 + ½ × 3.0 × 6.0² = **54 m**.',
        'vf = vi + a·t = 0 + 3.0 × 6.0 = **18 m/s**.',
        'Sense check: average velocity is 9 m/s for 6 s, which gives 54 m.']],
      ['A car moving at 30 m/s brakes at −6.0 m/s². How far does it travel before stopping?', [
        'Known: vi = 30 m/s, vf = 0, a = −6.0 m/s². Time is not given or wanted, so use vf² = vi² + 2·a·d.',
        '0 = 30² + 2(−6.0)d, so d = 900 ÷ 12 = **75 m**.']],
    ], ixl: [['Physics D.4', 'Solve problems using kinematic equations']] },
    { title: 'Free Fall', group: 'core', rows: [
      ['What is free fall, and what is the acceleration of a falling object?', [
        '**Free fall** is motion with gravity as the only force (air resistance ignored).',
        'Every object in free fall accelerates at **g = 9.8 m/s² downward**, whatever its mass. A heavy ball and a light ball dropped together land together.',
        'Use the kinematic equations with a = −9.8 m/s² when up is positive.']],
      ['How fast and how far does an object fall from rest in 3.0 s?', [
        'vf = vi + a·t = 0 + 9.8 × 3.0 = **29.4 m/s** downward.',
        'd = ½·a·t² = ½ × 9.8 × 3.0² = **44.1 m**.']],
      ['A ball is thrown straight up at 19.6 m/s. How long does it take to reach the top, and how high does it go?', [
        'At the top vf = 0. Time up: t = (0 − 19.6) ÷ (−9.8) = **2.0 s**.',
        'Height: d = (vf² − vi²) ÷ (2a) = (0 − 19.6²) ÷ (2 × −9.8) = **19.6 m**.',
        'The trip is symmetric: 2.0 s up, 2.0 s down, and it returns to the hand at 19.6 m/s downward.']],
    ], ixlNote: 'No dedicated IXL free-fall skill. Free-fall problems use the same equations as Physics D.4; for concept practice use The Physics Classroom Concept Builders (Free Fall).' },
    { title: 'Labs and Measurement', group: 'lab', rows: [
      ['In a motion lab, which variable is independent and which is dependent?', [
        'The **independent variable** is the one you set or choose (usually time, or ramp height). It goes on the x-axis.',
        'The **dependent variable** is the one you measure as a result (position or velocity). It goes on the y-axis.',
        'Keep everything else the same (same cart, same ramp surface): these are controlled variables.']],
      ['Which formulas does a cart-on-a-ramp or ticker-tape lab use?', [
        'Average velocity for each interval: **v = Δd ÷ Δt**.',
        'Acceleration from the slope of the velocity-time graph, or from rest: **a = 2d ÷ t²**.',
        'For a free-fall lab the expected value is 9.8 m/s². Percent error = |measured − accepted| ÷ accepted × 100.']],
      ['How do you convert km/h to m/s?', [
        'Divide by 3.6 (because 1 km = 1000 m and 1 h = 3600 s).',
        '**Worked example:** 90 km/h ÷ 3.6 = **25 m/s**.',
        'Round answers to the same number of significant figures as the least precise measurement.']],
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics B.1', 'Identify significant figures in measurements'], ['Physics B.4', 'Calculations with significant figures'], ['Grade 8 KK.4', 'Abbreviate time, length, speed, and acceleration units']] },
  ],
  tricks: [
    ['Slope of position-time = velocity; slope of velocity-time = acceleration.', 'Any time a question shows a motion graph.'],
    ['Area under velocity-time = displacement.', 'When a graph question asks "how far".'],
    ['Same signs speed up, opposite signs slow down.', 'Deciding whether an object is speeding up from the signs of v and a.'],
    ['GUESS: Givens, Unknown, Equation, Substitute, Solve.', 'Every word problem, before touching the calculator.'],
    ['"From rest" means vi = 0; "stops" means vf = 0; "dropped" means vi = 0 and a = 9.8 m/s² down.', 'Finding hidden givens in word problems.'],
  ],
  summary: 'Kinematics describes motion without asking what causes it. Position, velocity, and acceleration are linked: velocity is how fast position changes and acceleration is how fast velocity changes. Graphs show this through slope and area, and when acceleration is constant the four kinematic equations predict where an object will be and how fast it will move. Free fall is the most important case: every object accelerates downward at 9.8 m/s², even at the top of its path.',
  visuals: [
    ['k-pt.png', 'Position-time graph: the steeper the line, the faster the object.', 'Slope = velocity'],
    ['k-vt.png', 'Velocity-time graph for an object speeding up steadily from rest.', 'Slope = acceleration; area = displacement'],
    ['k-map.png', 'Motion maps: one dot per second. Even spacing is constant velocity; growing spacing is speeding up.', 'Spacing between dots shows speed'],
    ['k-fall.png', 'Velocity-time graph for a ball thrown straight up at 19.6 m/s.', 'At the top v = 0 but a = −9.8 m/s²'],
  ],
  noIxl: 'Free fall concepts, motion maps (dot diagrams), and velocity-time graph slope and area.',
  resources: [
    ['The Physics Classroom: 1-D Kinematics tutorial', 'https://www.physicsclassroom.com/class/1DKin', 'Short readable lessons that match the vocabulary used in most classes.'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Interactive concept checks for graphs, dot diagrams, and free fall.'],
    ['PhET: The Moving Man', 'https://phet.colorado.edu/en/simulations/moving-man', 'Move a character and watch position, velocity, and acceleration graphs draw live.'],
    ['Khan Academy: High school physics', 'https://www.khanacademy.org/science/highschool-physics', 'Video lessons and practice sets on one-dimensional motion.'],
    ['OpenStax Physics (free textbook)', 'https://openstax.org/details/books/physics', 'Chapters 2 and 3 cover motion in one dimension and acceleration.'],
    ['IXL Physics', 'https://www.ixl.com/science/physics', 'Skills C.1 and D.1–D.4; aim for SmartScore 80+.'],
  ],
  practice: [
    ['A runner goes 100 m east, then 40 m west, in 20 s total. Find the distance, displacement, average speed, and average velocity.', 'Distance 140 m; displacement 60 m east; average speed 140 ÷ 20 = 7.0 m/s; average velocity 60 ÷ 20 = 3.0 m/s east.'],
    ['A car speeds up from 12 m/s to 30 m/s in 6.0 s. Find its acceleration and the distance covered.', 'a = (30 − 12) ÷ 6.0 = 3.0 m/s². d = ½(12 + 30)(6.0) = 126 m.'],
    ['A plane starts from rest and accelerates at 4.0 m/s². It needs 80 m/s to take off. How long a runway does it need, and how long does it take?', 'd = vf² ÷ (2a) = 6400 ÷ 8.0 = 800 m. t = vf ÷ a = 80 ÷ 4.0 = 20 s.'],
    ['A stone dropped from a bridge hits the water 2.5 s later. How high is the bridge and how fast is the stone moving at impact?', 'h = ½(9.8)(2.5²) = 30.6 m. v = 9.8 × 2.5 = 24.5 m/s downward.'],
    ['A ball is thrown straight up at 14.7 m/s. How long until it reaches the top, and how high does it go?', 't = 14.7 ÷ 9.8 = 1.5 s. h = 14.7² ÷ (2 × 9.8) = 11.0 m.'],
    ['A velocity-time graph shows a constant 10 m/s for 4 s, then a steady decrease to 0 over the next 2 s. Find the total displacement and the acceleration in the second part.', 'Area = (10 × 4) + ½(2)(10) = 40 + 10 = 50 m. a = (0 − 10) ÷ 2 = −5.0 m/s².'],
  ],
  realWorld: [
    'Stopping distance: why doubling your speed makes braking distance four times as long (d = v² ÷ 2a).',
    'Sports timing: how a 100 m sprint splits into an acceleration phase and a constant-velocity phase.',
    'Phone and car sensors: accelerometers measure acceleration and software works backward to speed and position.',
    'Amusement park drop towers: a few seconds of true free fall at 9.8 m/s².',
    'Traffic engineering: yellow-light timing is set from kinematic equations and typical braking acceleration.',
  ],
  quiz: [
    { q: 'A ball is thrown straight up. At its highest point, what is its acceleration? (Ignore air resistance.)', c: ['9.8 m/s² downward', 'Zero, because it has stopped', '9.8 m/s² upward', 'It depends on how hard it was thrown'], trap: 'Many students say zero because the velocity is zero at the top.', why: 'Gravity never switches off. Velocity is zero for an instant, but it is still changing at 9.8 m/s² downward, which is why the ball comes back down.' },
    { q: 'A runner completes exactly one lap of a 400 m track in 80 s. What is the runner\'s average velocity?', c: ['0 m/s', '5 m/s', '10 m/s', '0.2 m/s'], trap: 'Students divide the 400 m distance by time, which gives average speed.', why: 'Velocity uses displacement. After one full lap the runner is back at the start, so displacement is 0 and average velocity is 0 m/s. The average speed is 5 m/s.' },
    { q: 'A car is moving in the negative direction and has a negative acceleration. What is the car doing?', c: ['Speeding up', 'Slowing down', 'Moving at constant velocity', 'Stopped'], trap: '"Negative acceleration" is often read as "slowing down".', why: 'When velocity and acceleration have the same sign, the object speeds up. Negative acceleration only slows an object that is moving in the positive direction.' },
    { q: 'On a position-time graph, a horizontal (flat) line means the object is:', c: ['At rest', 'Moving at constant velocity', 'Speeding up', 'Slowing down'], trap: 'Students mix up position-time and velocity-time graphs.', why: 'The slope of a position-time graph is velocity. A flat line has zero slope, so velocity is zero: the position is not changing.' },
    { q: 'On a velocity-time graph, a horizontal line above the time axis means the object is:', c: ['Moving at constant velocity', 'At rest', 'Speeding up', 'Returning to the start'], trap: 'A flat line looks like "nothing is happening", so students choose "at rest".', why: 'The line shows the velocity is steady and not zero. The object is at rest only if the line lies on v = 0. Zero slope means zero acceleration.' },
    { q: 'A bowling ball and a tennis ball are dropped from the same height at the same time. Ignoring air resistance, which lands first?', c: ['They land at the same time', 'The bowling ball', 'The tennis ball', 'It depends on the height'], trap: 'Everyday experience suggests heavier objects fall faster.', why: 'All objects in free fall accelerate at 9.8 m/s² whatever their mass. Differences seen in daily life come from air resistance.' },
    { q: 'A velocity-time graph is a straight line from 0 m/s to 12 m/s over 4 s. How far did the object travel?', c: ['24 m', '48 m', '3 m', '12 m'], trap: 'Students multiply 12 × 4 = 48, treating the final velocity as if it lasted the whole time.', why: 'Displacement is the area under the line. The shape is a triangle: ½ × 4 × 12 = 24 m. (3 is the slope, which is the acceleration.)' },
    { q: 'A car starts from rest and accelerates at 2.0 m/s² for 5.0 s. How far does it travel?', c: ['25 m', '50 m', '10 m', '20 m'], trap: 'Students forget the ½, or compute the final velocity (10 m/s) instead of the distance.', why: 'd = vi·t + ½·a·t² = 0 + ½ × 2.0 × 5.0² = 25 m.' },
    { q: 'A rock is dropped from rest. Ignoring air resistance, how fast is it moving after 3.0 s?', c: ['29.4 m/s', '9.8 m/s', '44.1 m/s', '3.3 m/s'], trap: 'Students answer 9.8 (confusing acceleration with speed) or 44.1 (the distance fallen).', why: 'vf = vi + a·t = 0 + 9.8 × 3.0 = 29.4 m/s. The speed grows by 9.8 m/s every second.' },
    { q: 'A ball is thrown straight up at 20 m/s and caught at the same height. Ignoring air resistance, its velocity just before it is caught is:', c: ['20 m/s downward', '0 m/s', 'Less than 20 m/s downward', 'More than 20 m/s downward'], trap: 'Students think the ball "uses up" speed on the way.', why: 'The motion is symmetric. Gravity removes 9.8 m/s each second going up and adds 9.8 m/s each second coming down, so the ball returns with the same speed in the opposite direction.' },
  ],
};
