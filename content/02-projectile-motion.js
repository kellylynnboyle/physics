// Unit 2: Projectile Motion.
module.exports = {
  num: 2,
  slug: "02-projectile-motion",
  key: "projectile-motion",
  title: "Projectile Motion",
  subtitle: "Physics (Grade 11) | Semester 1, Unit 2 | Vectors and motion in two dimensions",
  weeks: "Weeks 5–7",
  ngss: ["HS-PS2-1 (foundation)", "SEP: Using Mathematics and Computational Thinking", "SEP: Developing and Using Models", "CCC: Cause and Effect"],
  essentialQuestion: "How can we predict where and when a launched object will land?",
  targets: [
    "I can break a velocity vector into horizontal and vertical components and put components back together.",
    "I can explain why horizontal and vertical motions are independent and share only time.",
    "I can solve horizontal-launch problems for time of flight, range, and final velocity.",
    "I can solve angled-launch problems on level ground for time, maximum height, and range.",
    "I can describe the velocity and acceleration of a projectile at any point, including the top.",
    "I can predict a landing spot in a lab and compare my prediction with the measurement.",
  ],
  concepts: [
    ["Vector components", "Any vector can be split into a horizontal part (v_x = v cos θ) and a vertical part (v_y = v sin θ)."],
    ["Projectile", "An object moving through the air with gravity as the only force acting on it."],
    ["Independence of motion", "Horizontal motion (constant velocity) and vertical motion (free fall) do not affect each other. They share only time."],
    ["Horizontal launch", "Starts with v_y = 0. The vertical drop sets the time in the air."],
    ["Angled launch", "Symmetric on level ground: time up equals time down, and landing speed equals launch speed."],
    ["Range and launch angle", "Without air resistance, 45° gives the greatest range, and complementary angles (such as 30° and 60°) give the same range."],
  ],
  sections: [
    {
      title: "Vectors and Components",
      rows: [
        {
          cue: "How do you break a launch velocity into horizontal and vertical components?",
          notes: [
            "With the angle θ measured from the horizontal: **v_x = v cos θ** and **v_y = v sin θ**.",
            "Worked example: a ball is launched at 20 m/s, 30° above horizontal.",
            "v_x = 20 cos 30° = **17.3 m/s**. v_y = 20 sin 30° = **10.0 m/s**.",
            "Sense check: 17.3² + 10.0² = 399, and √399 is about 20. Set the calculator to degree mode.",
          ],
        },
        {
          cue: "How do you combine two components into one vector?",
          notes: [
            "Magnitude from the Pythagorean theorem: **v = √(v_x² + v_y²)**. Direction: **θ = tan⁻¹(v_y / v_x)**.",
            "Worked example: v_x = 12 m/s and v_y = 5.0 m/s give v = √(144 + 25) = **13 m/s** at tan⁻¹(5.0 ÷ 12) = **23° above horizontal**.",
          ],
        },
        {
          cue: "Which trig function goes with which component?",
          notes: [
            "**SOH-CAH-TOA.** The component next to the angle (adjacent) uses cosine. The component across from the angle (opposite) uses sine.",
            "If the angle is measured from the horizontal, cosine gives the horizontal part.",
          ],
        },
      ],
      ixl: [
        ["Physics C.2", "Decompose and compose two-dimensional vectors"],
        ["Physics C.3", "Add and subtract two-dimensional vectors: component form"],
        ["Precalculus Y.1", "Find the magnitude of a vector"],
        ["Precalculus Y.3", "Find the direction angle of a vector"],
        ["Precalculus Y.4", "Find the component form of a vector from its magnitude and direction angle"],
        ["Precalculus Y.9", "Find the magnitude and direction of a vector sum"],
      ],
    },
    {
      title: "Independence of Horizontal and Vertical Motion",
      rows: [
        {
          cue: "What is a projectile, and what force acts on it during flight?",
          notes: [
            "A **projectile** is any object moving through the air with **gravity as the only force** on it (we ignore air resistance).",
            "The push from the throw or launcher ends the moment the object leaves it. Nothing pushes the projectile forward during flight.",
          ],
        },
        {
          cue: "What happens to the horizontal and vertical velocities during the flight?",
          notes: [
            "**Horizontal:** no horizontal force, so a_x = 0 and **v_x stays constant**.",
            "**Vertical:** gravity only, so **a_y = 9.8 m/s² downward** and v_y changes by 9.8 m/s every second.",
            "The path that results is a curve called a **parabola**.",
          ],
        },
        {
          cue: "What is the one quantity the horizontal and vertical motions share?",
          notes: [
            "**Time.** The projectile moves sideways for exactly as long as it is in the air.",
            "A ball dropped and a ball fired horizontally from the same height **land at the same time**, because both start with v_y = 0 and fall the same distance.",
          ],
        },
      ],
      ixl: [],
      ixlNote: "No IXL skill covers this idea on its own. Use The Physics Classroom Concept Builders (Vectors and Projectiles set).",
    },
    {
      title: "Horizontal Launch",
      rows: [
        {
          cue: "What are the steps for solving a horizontal-launch problem?",
          notes: [
            "1. Make two columns of givens: x (v_x, Δx, a_x = 0) and y (v_iy = 0, Δy, a_y = 9.8 m/s² down).",
            "2. Use the **vertical** column to find the time: **Δy = ½gΔt²**.",
            "3. Use that time in the **horizontal** column: **Δx = v_xΔt**.",
          ],
        },
        {
          cue: "A ball rolls off a 1.25 m high table at 3.0 m/s. How long is it in the air, and how far from the table does it land?",
          notes: [
            "y column: v_iy = 0, Δy = 1.25 m, a = 9.8 m/s². x column: v_x = 3.0 m/s.",
            "Time: 1.25 = ½(9.8)Δt², so Δt² = 0.255 and Δt = **0.51 s**.",
            "Range: Δx = (3.0)(0.505) = **1.5 m**.",
            "Sense check: about half a second to fall from table height is reasonable.",
          ],
        },
        {
          cue: "How fast is that ball moving just before it lands?",
          notes: [
            "v_x is still 3.0 m/s. v_y = gΔt = (9.8)(0.505) = 4.95 m/s downward.",
            "Speed = √(3.0² + 4.95²) = √33.5 = **5.8 m/s**.",
            "Rolling off faster changes the range but **not the time in the air**, because the time depends only on the height.",
          ],
        },
      ],
      ixl: [["Physics E.1", "Solve projectile motion problems given components of velocity"]],
    },
    {
      title: "Angled Launch on Level Ground",
      rows: [
        {
          cue: "A ball is kicked at 20 m/s, 30° above level ground. How long is it in the air, how high does it go, and how far does it travel?",
          notes: [
            "Components: v_x = 17.3 m/s, v_iy = 10.0 m/s (from section 1).",
            "Time to the top (v_y = 0): 0 = 10.0 − 9.8Δt, so Δt = 1.02 s. Total time = **2.04 s**.",
            "Maximum height: 0 = 10.0² − 2(9.8)Δy, so Δy = 100 ÷ 19.6 = **5.1 m**.",
            "Range: Δx = v_xΔt = (17.3)(2.04) = **35 m**.",
          ],
        },
        {
          cue: "What are the velocity and acceleration of a projectile at the top of its path?",
          notes: [
            "**Velocity is not zero.** Only v_y is zero. The ball still moves horizontally at v_x (17.3 m/s in the example).",
            "**Acceleration is still 9.8 m/s² downward**, the same as everywhere else on the path.",
          ],
        },
        {
          cue: "What is symmetric about a launch that lands at the same height it started from?",
          notes: [
            "**Time up = time down.**",
            "**Landing speed = launch speed** (the vertical velocity is the same size, pointing down).",
            "At equal heights on the way up and the way down, the speeds are equal.",
          ],
        },
      ],
      ixl: [["Physics E.2", "Solve projectile motion problems given magnitude and direction of velocity"]],
    },
    {
      title: "Range and Launch Angle",
      rows: [
        {
          cue: "Which launch angle gives the greatest range on level ground without air resistance?",
          notes: [
            "**45°.** It is the best balance between time in the air (needs v_y) and horizontal speed (needs v_x).",
            "Range on level ground: **R = v² sin(2θ) / g**. Check with the example: (20²)(sin 60°) ÷ 9.8 = 35 m.",
          ],
        },
        {
          cue: "Which pairs of launch angles give the same range?",
          notes: [
            "**Complementary angles** (they add to 90°): 30° and 60°, 20° and 70°, 15° and 75°.",
            "The steeper angle goes higher and stays in the air longer. The shallower angle is lower and quicker. They land at the same spot.",
          ],
        },
        {
          cue: "How does air resistance change a real projectile's path?",
          notes: [
            "The path is no longer a symmetric parabola: the ball comes down more steeply than it went up.",
            "Range and maximum height are smaller, and the best angle is usually a little less than 45°.",
          ],
        },
      ],
      ixl: [["Physics E.2", "Solve projectile motion problems given magnitude and direction of velocity"]],
    },
    {
      title: "Labs and Measurement",
      rows: [
        {
          cue: "In a 'hit the target' launch lab, which measurements do you need to predict the landing spot?",
          notes: [
            "The **launch height** (meter stick) and the **launch speed** (photogate, or distance ÷ time along the table).",
            "Use the height to find the time (Δy = ½gΔt²), then Δx = v_xΔt for the predicted landing spot.",
            "Compare prediction and measurement with **percent error = (difference ÷ predicted) × 100%**.",
          ],
        },
        {
          cue: "In a launch-angle investigation, what are the independent, dependent, and controlled variables?",
          notes: [
            "**Independent:** launch angle. **Dependent:** range.",
            "**Controlled:** launch speed, launch height, the projectile, and the landing surface.",
            "The PhET Projectile Motion simulation lets you run the same investigation with and without air resistance.",
          ],
        },
      ],
      ixl: [["Physics A.2", "Identify independent and dependent variables"]],
    },
  ],
  mnemonics: [
    ["SOH-CAH-TOA", "Splitting a velocity into components or finding an angle."],
    ["Horizontal: constant velocity. Vertical: free fall", "Starting any projectile problem. Write an x column and a y column."],
    ["Time is the bridge between x and y", "When you are stuck. Find the time from one column and use it in the other."],
    ["At the top, v_y = 0 (but v_x is not)", "Finding maximum height or time to the top."],
    ["45° for maximum range; complementary angles tie", "Conceptual questions about launch angle (level ground, no air)."],
  ],
  summary:
    "A projectile moves under gravity alone. Its motion is two simple motions happening at once: constant velocity horizontally and free fall vertically. The two share only time. To solve a problem, split the launch velocity into components, put the givens into an x column and a y column, find the time from one column, and use it in the other. At the top of the path only the vertical velocity is zero, and the acceleration is 9.8 m/s² downward at every point. On level ground the flight is symmetric, 45° gives the greatest range, and complementary angles give equal ranges.",
  visuals: [
    ["components.png", "Vector components", "A launch velocity split into horizontal and vertical components.", "v_x = v cos θ     v_y = v sin θ"],
    ["trajectory.png", "Velocity along the path", "The horizontal velocity arrow stays the same length. The vertical arrow shrinks, is zero at the top, then grows downward.", "v_x constant.  a_y = 9.8 m/s² down"],
    ["dropfire.png", "Dropped vs. fired horizontally", "Positions at equal time intervals. Both balls are at the same height at every instant.", "Same height, same fall time"],
    ["angles.png", "Launch angle and range", "Paths for 30°, 45°, and 60° at the same launch speed.", "45° goes farthest. 30° and 60° tie"],
  ],
  quiz: [
    {
      q: "One ball is dropped from a table edge. At the same instant an identical ball is fired horizontally from the same height. Ignoring air resistance, which hits the floor first?",
      choices: ["They hit at the same time", "The dropped ball", "The fired ball", "It depends on how fast the second ball was fired"],
      why: "Both start with zero vertical velocity and fall the same height with the same acceleration. Horizontal motion does not change the fall time.",
      trap: "Thinking the fired ball takes longer because its path is longer.",
    },
    {
      q: "A ball is kicked at an angle. At the highest point of its path, what is its velocity?",
      choices: ["Horizontal, equal to its horizontal launch velocity", "Zero", "9.8 m/s downward", "Equal to its full launch velocity"],
      why: "Only the vertical velocity is zero at the top. The horizontal velocity never changes during the flight.",
      trap: "Carrying over 'velocity is zero at the top' from a straight-up toss.",
    },
    {
      q: "At the highest point of a projectile's path, what is its acceleration?",
      choices: ["9.8 m/s² downward", "Zero", "9.8 m/s² upward", "It points along the direction of motion"],
      why: "Gravity is the only force during the whole flight, so the acceleration is 9.8 m/s² downward at every point, including the top.",
      trap: "Assuming acceleration is zero wherever the vertical velocity is zero.",
    },
    {
      q: "Ignoring air resistance, what happens to a projectile's horizontal velocity during its flight?",
      choices: ["It stays constant", "It decreases steadily", "It increases as the ball falls", "It drops to zero at the top"],
      why: "There is no horizontal force, so there is no horizontal acceleration. Horizontal velocity stays the same from launch to landing.",
      trap: "Believing the 'force of the throw' runs out during the flight.",
    },
    {
      q: "A ball rolls off a 1.25 m high table at 3.0 m/s. About how far from the base of the table does it land?",
      choices: ["1.5 m", "3.8 m", "0.51 m", "3.0 m"],
      why: "Time from the vertical motion: 1.25 = ½(9.8)t² gives t = 0.51 s. Range = 3.0 m/s × 0.51 s = 1.5 m.",
      trap: "Multiplying speed by height, or stopping after finding the time.",
    },
    {
      q: "The same ball rolls off the same table twice as fast. How does its time in the air change?",
      choices: ["It stays the same", "It doubles", "It is cut in half", "It is four times as long"],
      why: "Time in the air depends only on the height of the fall (and g). A faster roll changes the range, not the time.",
      trap: "Letting horizontal speed leak into the vertical motion.",
    },
    {
      q: "A plane flying level at constant velocity drops a package. Ignoring air resistance, where is the package when it lands?",
      choices: ["Directly below the plane", "Far behind the plane", "Ahead of the plane", "Directly below the point where it was released"],
      why: "The package keeps the plane's horizontal velocity while it falls, so it stays directly under the plane the whole way down.",
      trap: "Picturing the package falling straight down from the release point, as if it lost its forward motion.",
    },
    {
      q: "A ball is launched at 20 m/s, 30° above the horizontal. What is the vertical component of its launch velocity?",
      choices: ["10 m/s", "17 m/s", "20 m/s", "6.7 m/s"],
      why: "The vertical component is opposite the angle, so v_y = v sin θ = 20 sin 30° = 10 m/s.",
      trap: "Swapping sine and cosine (20 cos 30° = 17 m/s is the horizontal component).",
    },
    {
      q: "On level ground without air resistance, which launch angle gives the same range as 30° at the same launch speed?",
      choices: ["60°", "45°", "15°", "No other angle gives the same range"],
      why: "Complementary angles (adding to 90°) give equal ranges. The 60° launch goes higher and stays up longer but lands at the same spot.",
      trap: "Assuming a higher angle always sends the ball farther, or always less far.",
    },
    {
      q: "A ball is thrown at an angle and lands at the same height it was thrown from. Ignoring air resistance, how does its landing speed compare with its launch speed?",
      choices: ["They are equal", "The landing speed is greater", "The landing speed is smaller", "The landing speed is zero"],
      why: "The horizontal velocity is unchanged, and the vertical velocity has the same size pointing down. So the speed is the same.",
      trap: "Thinking gravity 'adds speed' overall, forgetting it removed the same amount on the way up.",
    },
  ],
  resources: [
    ["The Physics Classroom: Vectors and Projectiles tutorial", "https://www.physicsclassroom.com/class/vectors", "Lessons on components, horizontal launches, and angled launches."],
    ["The Physics Classroom: Concept Builders", "https://www.physicsclassroom.com/Concept-Builders", "Self-checking practice. Use the Vectors and Projectiles set."],
    ["PhET simulation: Projectile Motion", "https://phet.colorado.edu/en/simulations/projectile-motion", "Change speed, angle, and air resistance, and watch the velocity components."],
    ["OpenStax Physics (high school), Ch. 5", "https://openstax.org/details/books/physics", "Free textbook: Motion in Two Dimensions."],
    ["Khan Academy: High School Physics", "https://www.khanacademy.org/science/highschool-physics", "Video walk-throughs for two-dimensional motion."],
    ["IXL Physics, sections C and E", "https://www.ixl.com/science/physics", "Skill practice. Goal: SmartScore 80+."],
  ],
  practice: [
    ["A soccer ball is kicked at 15 m/s, 40° above horizontal. Find v_x and v_y.", "v_x = 15 cos 40° = 11.5 m/s. v_y = 15 sin 40° = 9.6 m/s."],
    ["A marble rolls off a 0.80 m high desk and lands 0.60 m from its base. How fast was it rolling?", "Time: 0.80 = ½(9.8)t² gives t = 0.404 s. v_x = 0.60 ÷ 0.404 = 1.5 m/s."],
    ["A stone is thrown horizontally at 12 m/s from a 20 m cliff. Find the time in the air and the range.", "t = √(2 × 20 ÷ 9.8) = 2.02 s. Range = 12 × 2.02 = 24 m."],
    ["A golf ball leaves the ground at 30 m/s, 45° above horizontal. Find the time in the air, maximum height, and range.", "v_x = v_y = 21.2 m/s. Total time = 2(21.2) ÷ 9.8 = 4.33 s. Height = 21.2² ÷ 19.6 = 23 m. Range = 21.2 × 4.33 = 92 m."],
    ["For the golf ball above, what are its velocity and acceleration at the top of its path?", "Velocity 21.2 m/s horizontal. Acceleration 9.8 m/s² downward."],
    ["Two launches use the same speed, one at 25° and one at 65°. Compare their ranges and times in the air.", "Same range (complementary angles). The 65° launch is in the air longer and goes higher."],
  ],
  realworld: [
    "**Sports:** basketball arcs, soccer free kicks, the long jump, and why a shot put is released a little below 45°.",
    "**Firefighting and irrigation:** aiming a water stream to reach a target.",
    "**Wildfire air drops in California:** pilots release water or retardant before reaching the target because the load keeps the aircraft's forward velocity.",
    "**Video game and animation physics:** game engines update horizontal and vertical motion separately, the same way you solve these problems.",
    "**Space launches from Vandenberg:** an orbit is a projectile moving sideways so fast that it keeps missing the Earth.",
  ],
  labs: [
    "Hit the target: predict where a marble rolling off a table will land, then test with a cup.",
    "Launch angle vs. range with a spring launcher or the PhET Projectile Motion simulation.",
    "Video analysis of a thrown ball: plot horizontal and vertical position vs. time on separate graphs.",
  ],
};
