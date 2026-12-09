// Unit 1: Kinematics. Single source for the unit README, Cornell notes (.md and .docx), and quiz.
module.exports = {
  num: 1,
  slug: "01-kinematics",
  key: "kinematics",
  title: "Kinematics",
  subtitle: "Physics (Grade 11) | Semester 1, Unit 1 | Motion in one dimension",
  weeks: "Weeks 1–4",
  ngss: ["HS-PS2-1 (foundation)", "SEP: Analyzing and Interpreting Data", "SEP: Using Mathematics and Computational Thinking", "CCC: Patterns"],
  essentialQuestion: "How can we describe and predict the motion of an object using words, numbers, graphs, and equations?",
  targets: [
    "I can tell distance from displacement and speed from velocity, and say which are vectors.",
    "I can calculate average speed, average velocity, and acceleration with correct units.",
    "I can read position-time and velocity-time graphs: slope, area, and what the shape means.",
    "I can choose and solve the right kinematic equation for constant acceleration.",
    "I can solve free-fall problems using g = 9.8 m/s² downward.",
    "I can collect motion data in a lab, graph it, and explain what the slope means.",
  ],
  concepts: [
    ["Position, distance, displacement", "Where an object is, how far it traveled along its path, and its change in position (with direction)."],
    ["Scalar vs. vector", "Scalars have size only (distance, speed, time). Vectors have size and direction (displacement, velocity, acceleration)."],
    ["Speed and velocity", "Rate of covering distance vs. rate of change of position. Average vs. instantaneous."],
    ["Acceleration", "Rate of change of velocity, in m/s². Its sign gives direction, not 'speeding up' or 'slowing down'."],
    ["Motion graphs", "Slope of position-time = velocity. Slope of velocity-time = acceleration. Area under velocity-time = displacement."],
    ["Kinematic equations", "Four equations linking v_i, v_f, a, Δt, and Δx when acceleration is constant."],
    ["Free fall", "Motion under gravity alone: a = 9.8 m/s² downward for every mass, on the way up, at the top, and on the way down."],
  ],
  sections: [
    {
      title: "Position, Distance, and Displacement",
      rows: [
        {
          cue: "What is the difference between distance and displacement?",
          notes: [
            "**Distance** is the total length of the path traveled. It is a **scalar** (size only) and is never negative.",
            "**Displacement** is the change in position: **Δx = x_f − x_i**. It is a **vector** (size and direction).",
            "Worked example: You walk 8 m east, then 3 m west. Distance = 8 + 3 = **11 m**. Displacement = 8 − 3 = **5 m east**.",
            "Sense check: displacement can never be larger than distance.",
          ],
        },
        {
          cue: "Which motion quantities are scalars and which are vectors?",
          notes: [
            "**Scalars:** distance, speed, time, mass.",
            "**Vectors:** position, displacement, velocity, acceleration.",
            "In one dimension we show direction with a sign. Choose a positive direction first (usually right or up) and keep it for the whole problem.",
          ],
        },
        {
          cue: "What does a negative sign on a displacement or velocity mean?",
          notes: [
            "It means **direction** (the negative direction you chose). It does not mean 'small' or 'slowing down'.",
            "A velocity of −20 m/s is faster than a velocity of +5 m/s. The speeds are 20 m/s and 5 m/s.",
          ],
        },
      ],
      ixl: [
        ["Physics C.1", "Classify vectors and scalars"],
        ["Physics D.1", "Distance and displacement in one dimension"],
      ],
    },
    {
      title: "Speed and Velocity",
      rows: [
        {
          cue: "How do you calculate average speed and average velocity?",
          notes: [
            "**Average speed = distance ÷ time.** **Average velocity = displacement ÷ time: v = Δx / Δt.** Both use m/s.",
            "Worked example: A runner finishes one 400 m lap of a track in 80 s and ends where she started.",
            "Average speed = 400 m ÷ 80 s = **5.0 m/s**. Displacement = 0 m, so average velocity = **0 m/s**.",
          ],
        },
        {
          cue: "How is instantaneous velocity different from average velocity?",
          notes: [
            "**Instantaneous velocity** is the velocity at one moment (what a speedometer shows, plus direction).",
            "**Average velocity** covers a whole time interval.",
            "On a position-time graph, instantaneous velocity is the slope at that one point.",
          ],
        },
        {
          cue: "Why can't you just average the two speeds of a two-part trip?",
          notes: [
            "Because you spend **more time** at the slower speed. Always use total distance ÷ total time.",
            "Worked example: 60 km at 30 km/h takes 2.0 h. The next 60 km at 60 km/h takes 1.0 h.",
            "Average speed = 120 km ÷ 3.0 h = **40 km/h** (not 45 km/h).",
          ],
        },
      ],
      ixl: [
        ["Physics D.2", "Speed and velocity in one dimension"],
        ["Grade 8 H.1", "Calculate velocity from time and distance"],
        ["Grade 8 H.2", "Calculate distance from velocity and time"],
        ["Grade 8 H.3", "Calculate time from velocity and distance"],
        ["Grade 8 H.4", "Calculate velocity, distance, and time I"],
        ["Grade 8 H.5", "Calculate velocity, distance, and time II"],
      ],
    },
    {
      title: "Acceleration",
      rows: [
        {
          cue: "What is acceleration, and what are its units?",
          notes: [
            "**Acceleration** is how fast velocity changes: **a = Δv / Δt = (v_f − v_i) / Δt**. Units: **m/s²** (meters per second, each second).",
            "Worked example: A car goes from rest to 20 m/s in 8.0 s. a = (20 − 0) ÷ 8.0 = **2.5 m/s²**.",
            "Sense check: the car gains 2.5 m/s of velocity every second, and 8 × 2.5 = 20.",
          ],
        },
        {
          cue: "How can you tell whether an object is speeding up or slowing down?",
          notes: [
            "Compare the **signs of velocity and acceleration**.",
            "**Same sign: speeding up.** **Opposite signs: slowing down.**",
            "So negative acceleration does not always mean slowing down. A car with v = −10 m/s and a = −2 m/s² is speeding up in the negative direction.",
          ],
        },
        {
          cue: "Can an object have zero velocity and still be accelerating?",
          notes: [
            "**Yes.** A ball tossed straight up has v = 0 at the top, but its acceleration is still 9.8 m/s² downward.",
            "If the acceleration were zero at the top, the velocity would stop changing and the ball would hang there.",
          ],
        },
      ],
      ixl: [
        ["Physics D.3", "Acceleration in one dimension"],
        ["Grade 8 I.1", "Identify whether objects are accelerating"],
      ],
    },
    {
      title: "Motion Graphs and Motion Maps",
      rows: [
        {
          cue: "What does the slope of a position-time graph tell you?",
          notes: [
            "**Slope of position-time = velocity.**",
            "Flat line: at rest. Straight sloped line: constant velocity. Curve: velocity is changing (accelerating).",
            "A straight line sloping **down** means constant velocity in the negative direction. It does not mean slowing down.",
          ],
        },
        {
          cue: "What do the slope and the area of a velocity-time graph tell you?",
          notes: [
            "**Slope of velocity-time = acceleration.** **Area under velocity-time = displacement.**",
            "A flat line above the axis means constant velocity (moving), not at rest.",
            "Worked example: velocity rises steadily from 0 to 12 m/s in 4.0 s, then stays at 12 m/s for 6.0 s.",
            "Acceleration in the first part = 12 ÷ 4.0 = **3.0 m/s²**.",
            "Displacement = triangle + rectangle = ½(4.0)(12) + (6.0)(12) = 24 + 72 = **96 m**.",
          ],
        },
        {
          cue: "How do you read a motion map (dot diagram)?",
          notes: [
            "Each dot shows the position after equal time intervals.",
            "**Evenly spaced dots: constant velocity.** Spacing growing: speeding up. Spacing shrinking: slowing down.",
          ],
        },
      ],
      ixl: [
        ["Grade 8 H.6", "Create a distance-time graph"],
        ["Grade 8 H.7", "Interpret distance-time graphs"],
      ],
      ixlNote: "No IXL skill covers velocity-time graphs. Use The Physics Classroom Concept Builders (Kinematics set).",
    },
    {
      title: "Kinematic Equations (Constant Acceleration)",
      rows: [
        {
          cue: "What are the four kinematic equations, and when do they work?",
          notes: [
            "They work **only when acceleration is constant**.",
            "**v_f = v_i + aΔt** (no Δx)",
            "**Δx = v_iΔt + ½aΔt²** (no v_f)",
            "**v_f² = v_i² + 2aΔx** (no Δt)",
            "**Δx = ½(v_i + v_f)Δt** (no a)",
          ],
        },
        {
          cue: "How do you choose which kinematic equation to use?",
          notes: [
            "Use **GUESS**: **G**ivens, **U**nknown, **E**quation, **S**ubstitute, **S**olve.",
            "List the five variables (v_i, v_f, a, Δt, Δx). You need three knowns. Pick the equation that leaves out the variable you neither know nor want.",
            "Watch for hidden givens: 'from rest' means v_i = 0, 'comes to a stop' means v_f = 0.",
          ],
        },
        {
          cue: "A car moving at 24 m/s brakes at 6.0 m/s². How far and how long does it take to stop?",
          notes: [
            "Givens: v_i = 24 m/s, v_f = 0, a = −6.0 m/s² (opposite to the motion). Unknown: Δx, then Δt.",
            "No time given, so use v_f² = v_i² + 2aΔx: 0 = 24² + 2(−6.0)Δx, so Δx = 576 ÷ 12 = **48 m**.",
            "Time: v_f = v_i + aΔt gives 0 = 24 − 6.0Δt, so Δt = **4.0 s**.",
            "Sense check: average velocity 12 m/s × 4.0 s = 48 m. The two answers agree.",
            "Doubling the starting speed makes the stopping distance **four times** as long, because distance depends on v_i².",
          ],
        },
      ],
      ixl: [["Physics D.4", "Solve problems using kinematic equations"]],
    },
    {
      title: "Free Fall",
      rows: [
        {
          cue: "What is free fall, and what is the acceleration of every object in free fall?",
          notes: [
            "**Free fall** is motion with gravity as the only force (no air resistance).",
            "Every object in free fall near Earth accelerates at **g = 9.8 m/s² downward**, whatever its mass.",
            "A 1 kg ball and a 5 kg ball dropped together land together.",
            "The acceleration is the same going up, at the top, and coming down.",
          ],
        },
        {
          cue: "A rock is dropped from rest. How fast is it moving and how far has it fallen after 3.0 s?",
          notes: [
            "Givens: v_i = 0, a = 9.8 m/s² (taking down as positive), Δt = 3.0 s.",
            "v_f = v_i + aΔt = 0 + (9.8)(3.0) = **29 m/s downward**.",
            "Δy = ½aΔt² = ½(9.8)(3.0)² = **44 m**.",
            "Sense check: speed grows by about 10 m/s each second, so about 30 m/s after 3 s.",
          ],
        },
        {
          cue: "A ball is thrown straight up at 19.6 m/s. How high does it go, and how long is it in the air?",
          notes: [
            "Take up as positive: v_i = +19.6 m/s, a = −9.8 m/s². At the top v_f = 0.",
            "Time to the top: 0 = 19.6 − 9.8Δt, so Δt = **2.0 s**. Total time in the air = **4.0 s** (same time up as down).",
            "Maximum height: 0 = 19.6² + 2(−9.8)Δy, so Δy = 384.16 ÷ 19.6 = **19.6 m**.",
            "It returns to your hand at 19.6 m/s downward: same speed, opposite direction.",
          ],
        },
      ],
      ixl: [
        ["Physics D.3", "Acceleration in one dimension"],
        ["Physics D.4", "Solve problems using kinematic equations"],
      ],
    },
    {
      title: "Labs and Measurement",
      rows: [
        {
          cue: "In a constant-velocity (buggy) lab, what are the independent and dependent variables, and what does the slope mean?",
          notes: [
            "**Independent variable:** time (s). **Dependent variable:** position (m).",
            "Mark the buggy's position every second, then graph position vs. time.",
            "The graph is a straight line, and its **slope is the buggy's velocity**.",
          ],
        },
        {
          cue: "In a cart-on-a-ramp lab, how do you find the acceleration from your data?",
          notes: [
            "Measure velocity at several times (motion sensor, photogates, or video analysis).",
            "Graph velocity vs. time. The **slope of the best-fit line is the acceleration**.",
            "A steeper ramp gives a steeper velocity-time line.",
          ],
        },
        {
          cue: "How many significant figures should a calculated answer keep?",
          notes: [
            "For multiplying and dividing, keep as many significant figures as the **least precise measurement**.",
            "Example: 4.0 m ÷ 1.25 s = 3.2 m/s (two significant figures, because 4.0 has two).",
            "Always write the unit. A number without a unit is not a measurement.",
          ],
        },
      ],
      ixl: [
        ["Physics A.2", "Identify independent and dependent variables"],
        ["Physics B.1", "Identify significant figures in measurements"],
        ["Physics B.3", "Multiply and divide with significant figures"],
        ["Grade 8 KK.4", "Abbreviate time, length, speed, and acceleration units"],
      ],
    },
  ],
  mnemonics: [
    ["GUESS: Givens, Unknown, Equation, Substitute, Solve", "Every calculation problem. Write the givens with units before touching the calculator."],
    ["Slope of position-time is velocity; slope of velocity-time is acceleration", "Any graph question. Read the axis labels first."],
    ["Area under velocity-time is displacement", "When a graph question asks 'how far'."],
    ["Same signs speed up, opposite signs slow down", "When asked whether an object is speeding up. Compare the signs of v and a."],
    ["'From rest' means v_i = 0; 'stops' means v_f = 0", "Finding hidden givens in word problems."],
  ],
  summary:
    "Kinematics describes motion without asking what causes it. Position, velocity, and acceleration are vectors, so their signs show direction. Velocity is the rate of change of position (slope of a position-time graph), and acceleration is the rate of change of velocity (slope of a velocity-time graph). The area under a velocity-time graph is displacement. When acceleration is constant, four kinematic equations connect v_i, v_f, a, Δt, and Δx. Free fall is the most important case: every object accelerates at 9.8 m/s² downward the whole time it is in the air, including at the top of its flight.",
  visuals: [
    ["xt.png", "Position-time graphs", "Three position-time graphs: at rest, constant velocity, and speeding up.", "Slope of position-time = velocity"],
    ["vt.png", "Velocity-time graph", "The slope of the line gives acceleration and the shaded area gives displacement.", "Slope = a.  Area = Δx"],
    ["motionmap.png", "Motion maps", "Dots are positions at equal time intervals. Wider spacing means faster.", "Even spacing = constant velocity"],
    ["freefall.png", "Free fall", "A ball thrown upward: velocity changes by 9.8 m/s every second and is zero at the top.", "a = 9.8 m/s² downward, always"],
  ],
  quiz: [
    {
      q: "A ball is thrown straight up. At the very top of its flight, what is its acceleration? (Ignore air resistance.)",
      choices: ["9.8 m/s² downward", "Zero", "9.8 m/s² upward", "It depends on the mass of the ball"],
      why: "Gravity keeps pulling at the top. Velocity is zero for an instant, but it is still changing at 9.8 m/s every second, so the acceleration is 9.8 m/s² downward.",
      trap: "Mixing up velocity and acceleration: 'it stopped, so acceleration must be zero.'",
    },
    {
      q: "A car has a velocity of −10 m/s and an acceleration of −2 m/s². What is the car doing?",
      choices: ["Speeding up", "Slowing down", "Moving at constant velocity", "Sitting at rest"],
      why: "Velocity and acceleration have the same sign, so the speed is increasing (10, 12, 14 m/s...) in the negative direction.",
      trap: "Believing negative acceleration always means slowing down.",
    },
    {
      q: "A runner completes exactly one lap of a 400 m track in 80 s. What is her average velocity?",
      choices: ["0 m/s", "5.0 m/s", "0.20 m/s", "10 m/s"],
      why: "She ends where she started, so displacement is 0 and average velocity = 0 ÷ 80 s = 0 m/s. Her average speed is 5.0 m/s.",
      trap: "Using distance (400 m) where displacement is needed.",
    },
    {
      q: "A position-time graph is a straight line sloping downward. What is the object doing?",
      choices: ["Moving at constant velocity in the negative direction", "Slowing down", "Speeding up", "Rolling down a hill"],
      why: "A straight line has a constant slope, and slope of position-time is velocity. A negative constant slope means constant negative velocity.",
      trap: "Reading the graph as a picture of the path, or reading 'going down' as 'slowing down'.",
    },
    {
      q: "On a velocity-time graph, the line rises steadily from 0 m/s to 12 m/s in 4.0 s. What is the displacement during those 4.0 s?",
      choices: ["24 m", "48 m", "3.0 m", "12 m"],
      why: "Displacement is the area under the line. Here that is a triangle: ½ × 4.0 s × 12 m/s = 24 m.",
      trap: "Multiplying final velocity by time (12 × 4 = 48) as if the object moved at 12 m/s the whole time.",
    },
    {
      q: "You drive 60 km at 30 km/h, then another 60 km at 60 km/h. What is your average speed for the whole trip?",
      choices: ["40 km/h", "45 km/h", "50 km/h", "30 km/h"],
      why: "Total distance 120 km ÷ total time (2.0 h + 1.0 h) = 40 km/h. You spend twice as long at the slower speed.",
      trap: "Averaging the two speeds: (30 + 60) ÷ 2 = 45.",
    },
    {
      q: "A 1 kg ball and a 5 kg ball are dropped from the same height at the same time. Ignoring air resistance, which hits the ground first?",
      choices: ["They hit at the same time", "The 5 kg ball", "The 1 kg ball", "The 5 kg ball, five times sooner"],
      why: "In free fall every object has the same acceleration, 9.8 m/s² downward, whatever its mass.",
      trap: "The everyday idea that heavier objects fall faster.",
    },
    {
      q: "A car moving at 24 m/s brakes with a constant acceleration of 6.0 m/s² opposite to its motion. How far does it travel before stopping?",
      choices: ["48 m", "96 m", "4.0 m", "144 m"],
      why: "v_f² = v_i² + 2aΔx gives 0 = 24² + 2(−6.0)Δx, so Δx = 576 ÷ 12 = 48 m.",
      trap: "Using v × t with the starting speed (24 × 4 = 96) and forgetting the car is slowing the whole time.",
    },
    {
      q: "If the same car starts at twice the speed and brakes the same way, how does its stopping distance change?",
      choices: ["It is four times as long", "It is twice as long", "It stays the same", "It is half as long"],
      why: "With v_f = 0, Δx = v_i² ÷ (2a). Distance depends on the square of speed, so 2 × speed gives 4 × distance.",
      trap: "Assuming everything scales in direct proportion.",
    },
    {
      q: "A velocity-time graph shows a flat horizontal line at +5 m/s. What is the object doing?",
      choices: ["Moving at a constant 5 m/s", "Sitting at rest", "Speeding up steadily", "Slowing down steadily"],
      why: "The graph shows velocity. A constant value of 5 m/s means the object moves at a steady 5 m/s. Zero slope means zero acceleration.",
      trap: "Reading a velocity-time graph as if it were a position-time graph, where flat means at rest.",
    },
  ],
  resources: [
    ["The Physics Classroom: 1-D Kinematics tutorial", "https://www.physicsclassroom.com/class/1DKin", "Short lessons with animations for each idea in this unit."],
    ["The Physics Classroom: Concept Builders", "https://www.physicsclassroom.com/Concept-Builders", "Self-checking practice. Start with the Kinematics set."],
    ["PhET simulation: The Moving Man", "https://phet.colorado.edu/en/simulations/moving-man", "Move a character and watch position, velocity, and acceleration graphs draw live."],
    ["OpenStax Physics (high school), Ch. 2 and 3", "https://openstax.org/details/books/physics", "Free textbook: Motion in One Dimension, and Acceleration."],
    ["Khan Academy: High School Physics", "https://www.khanacademy.org/science/highschool-physics", "Video walk-throughs for one-dimensional motion."],
    ["IXL Physics, sections C and D", "https://www.ixl.com/science/physics", "Skill practice. Goal: SmartScore 80+."],
  ],
  practice: [
    ["A cyclist rides 300 m north, then 100 m south, in 80 s. Find the distance, displacement, average speed, and average velocity.", "Distance 400 m. Displacement 200 m north. Average speed 400 ÷ 80 = 5.0 m/s. Average velocity 200 ÷ 80 = 2.5 m/s north."],
    ["A sprinter goes from rest to 9.0 m/s in 3.0 s. What is the acceleration, and how far does the sprinter travel?", "a = 9.0 ÷ 3.0 = 3.0 m/s². Δx = ½(3.0)(3.0)² = 13.5 m, about 14 m."],
    ["A train moving at 30 m/s slows at 1.5 m/s² (opposite to its motion). How long does it take to stop, and how far does it go?", "Δt = 30 ÷ 1.5 = 20 s. Δx = 30² ÷ (2 × 1.5) = 300 m."],
    ["A stone is dropped from a bridge and hits the water 2.0 s later. How high is the bridge, and how fast is the stone moving at impact?", "Δy = ½(9.8)(2.0)² = 19.6 m, about 20 m. v = 9.8 × 2.0 = 19.6 m/s, about 20 m/s downward."],
    ["A velocity-time graph is a flat line at 8 m/s for 5 s, then drops steadily to 0 m/s over the next 4 s. Find the total displacement.", "Rectangle 8 × 5 = 40 m plus triangle ½ × 4 × 8 = 16 m. Total 56 m."],
    ["A ball is thrown straight up at 14.7 m/s. How long until it returns to the thrower's hand?", "Time up = 14.7 ÷ 9.8 = 1.5 s. Total = 3.0 s."],
  ],
  realworld: [
    "**Driving and stopping distance:** why doubling your speed quadruples braking distance, and why following distance matters.",
    "**Sports timing:** sprint splits, pitch speed, and how coaches use video analysis to measure acceleration.",
    "**Phone sensors:** the accelerometer in a phone measures acceleration for step counts, screen rotation, and crash detection.",
    "**Earthquake early warning:** ShakeAlert in California uses the difference between fast and slow wave speeds to estimate arrival times (a link to Semester 2).",
    "**Amusement park drop towers:** riders are close to free fall, so the ride time can be predicted from the height.",
  ],
  labs: [
    "Buggy lab: position vs. time for a constant-velocity car; slope = velocity.",
    "Cart on a ramp: velocity vs. time; slope = acceleration.",
    "Free-fall lab: measure g with a picket fence and photogate, or with slow-motion phone video.",
  ],
};
