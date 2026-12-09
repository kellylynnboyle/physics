// Unit 5: Work and Energy.
module.exports = {
  num: 5,
  slug: "05-work-energy",
  key: "work-energy",
  title: "Work & Energy",
  subtitle: "Physics (Grade 11) | Semester 1, Unit 5 | Work, energy, and power",
  weeks: "Weeks 15–18",
  ngss: ["HS-PS3-1", "HS-PS3-2", "HS-PS3-3", "HS-ETS1-1", "SEP: Developing and Using Models", "CCC: Energy and Matter"],
  essentialQuestion: "How does energy move and change form, and why does the total never change?",
  targets: [
    "I can calculate the work done by a force, including zero and negative work.",
    "I can calculate kinetic energy and use the work-energy theorem.",
    "I can calculate gravitational and elastic potential energy.",
    "I can use conservation of energy to find speeds and heights, with and without friction (HS-PS3-1).",
    "I can model energy storage and transfer with energy bar charts (HS-PS3-2).",
    "I can calculate power and explain how it differs from energy.",
    "I can design, build, and refine a device that converts energy from one form to another (HS-PS3-3).",
  ],
  concepts: [
    ["Work", "Energy transferred by a force acting through a distance: W = Fd cos θ, in joules."],
    ["Kinetic energy", "Energy of motion: KE = ½mv². It depends on the square of speed."],
    ["Work-energy theorem", "The net work done on an object equals its change in kinetic energy."],
    ["Potential energy", "Stored energy of position: gravitational (PE_g = mgh) and elastic (PE_s = ½kx²)."],
    ["Conservation of energy", "Energy is never created or destroyed. It is transferred between objects or transformed between forms."],
    ["Mechanical energy and friction", "KE + PE stays constant without friction. With friction, some becomes thermal energy."],
    ["Power", "The rate of doing work or transferring energy: P = W / t, in watts."],
  ],
  sections: [
    {
      title: "Work",
      rows: [
        {
          cue: "What is work in physics, and how is it calculated?",
          notes: [
            "**Work** is energy transferred when a force moves an object: **W = Fd cos θ**, where θ is the angle between the force and the displacement.",
            "Units: **joule (J)**, where 1 J = 1 N·m. Work is a scalar.",
            "Only the part of the force **along the direction of motion** does work.",
          ],
        },
        {
          cue: "When does a force do zero work or negative work?",
          notes: [
            "**Zero work:** no displacement (holding a heavy box still), or force perpendicular to the motion (carrying a box horizontally at constant velocity: the upward force does no work).",
            "**Negative work:** the force points opposite to the motion (friction, or brakes). It removes energy from the object.",
          ],
        },
        {
          cue: "A sled is pulled 10 m along level snow by a 50 N force angled 37° above horizontal. How much work does the pull do?",
          notes: [
            "Givens: F = 50 N, d = 10 m, θ = 37°.",
            "W = Fd cos θ = (50)(10)(cos 37°) = (500)(0.80) = **400 J**.",
            "Sense check: less than 500 J, because part of the pull is upward and does no work.",
            "On a force-displacement graph, work is the **area under the line**.",
          ],
        },
      ],
      ixl: [
        ["Physics H.1", "Calculate work"],
        ["Physics H (New!)", "Calculate work from force-displacement graphs"],
      ],
    },
    {
      title: "Kinetic Energy and the Work-Energy Theorem",
      rows: [
        {
          cue: "What is kinetic energy, and how does it depend on speed?",
          notes: [
            "**KE = ½mv²** (joules). It is never negative.",
            "Worked example: a 1000 kg car at 20 m/s has KE = ½(1000)(20)² = **200,000 J**.",
            "Because of v², **doubling the speed gives four times the kinetic energy**. At 40 m/s the car has 800,000 J.",
          ],
        },
        {
          cue: "What does the work-energy theorem say?",
          notes: [
            "**W_net = ΔKE = KE_f − KE_i.**",
            "Positive net work speeds an object up. Negative net work slows it down.",
          ],
        },
        {
          cue: "Brakes apply 8000 N to stop that 1000 kg car from 20 m/s. How far does it travel while stopping?",
          notes: [
            "The brakes must remove all 200,000 J: W = Fd, so d = 200,000 ÷ 8000 = **25 m**.",
            "From 40 m/s: d = 800,000 ÷ 8000 = **100 m**.",
            "Double the speed, four times the stopping distance. This matches the kinematics result from Unit 1.",
          ],
        },
      ],
      ixl: [["Grade 8 J.2", "Use tables and graphs to identify patterns about kinetic energy"]],
    },
    {
      title: "Potential Energy",
      rows: [
        {
          cue: "How do you calculate gravitational potential energy?",
          notes: [
            "**PE_g = mgh**, where h is the height above a reference level that you choose (floor, ground, lowest point).",
            "Worked example: a 2.0 kg book on a shelf 1.5 m above the floor has PE_g = (2.0)(9.8)(1.5) = **29 J** relative to the floor.",
            "Only **changes** in height matter, so any reference level gives the same final answers.",
          ],
        },
        {
          cue: "How do you calculate the energy stored in a spring?",
          notes: [
            "**PE_s = ½kx²**, where k is the spring constant (N/m) and x is the stretch or compression from the relaxed length.",
            "Worked example: a spring with k = 200 N/m compressed 0.10 m stores ½(200)(0.10)² = **1.0 J**.",
            "The spring force itself follows Hooke's law: F = kx.",
          ],
        },
        {
          cue: "Does the path an object takes change its gravitational potential energy?",
          notes: [
            "**No.** PE_g depends only on the height change, not on the path.",
            "A ball dropped straight down and a ball sliding down a frictionless ramp from the same height lose the same PE_g and reach the bottom with the **same speed**.",
          ],
        },
      ],
      ixl: [
        ["Grade 8 J.1", "Identify changes in gravitational potential energy"],
        ["Physics K.1", "Hooke's law"],
      ],
    },
    {
      title: "Conservation of Energy",
      rows: [
        {
          cue: "What does conservation of mechanical energy say, and when does it apply?",
          notes: [
            "When friction and air resistance can be ignored: **KE_i + PE_i = KE_f + PE_f**.",
            "Energy changes form (potential to kinetic and back) but the total stays the same.",
            "An **energy bar chart** shows this: the bars change height but always add to the same total.",
          ],
        },
        {
          cue: "A roller coaster starts from rest at the top of a 20 m hill. How fast is it going at the bottom, ignoring friction?",
          notes: [
            "Top: all PE_g. Bottom: all KE. So mgh = ½mv².",
            "Mass cancels: v = √(2gh) = √(2 × 9.8 × 20) = √392 = **20 m/s** (19.8).",
            "Because mass cancels, a heavy car and a light car reach the same speed.",
          ],
        },
        {
          cue: "The 500 kg coaster car actually reaches the bottom at 18 m/s. Where did the rest of the energy go?",
          notes: [
            "Start: PE_g = (500)(9.8)(20) = 98,000 J. Bottom: KE = ½(500)(18)² = 81,000 J.",
            "**17,000 J** was transformed into **thermal energy** (and some sound) by friction and air resistance.",
            "Energy is not destroyed. With friction: **KE_i + PE_i = KE_f + PE_f + E_thermal**.",
          ],
        },
      ],
      ixl: [
        ["Physics H.2", "Conservation of mechanical energy"],
        ["Grade 8 J.3", "Explore energy transformations: roller coaster ride"],
        ["Grade 8 J.4", "Explore energy transformations: bike ride"],
      ],
    },
    {
      title: "Power",
      rows: [
        {
          cue: "What is power, and what are its units?",
          notes: [
            "**Power** is how fast work is done or energy is transferred: **P = W / t**. Units: **watt (W)**, where 1 W = 1 J/s.",
            "For an object moving at constant velocity against a force, P = Fv.",
            "A kilowatt-hour (kWh) on an electric bill is a unit of **energy**, not power: 1 kWh = 3,600,000 J.",
          ],
        },
        {
          cue: "A 60 kg student climbs a 3.0 m staircase in 4.0 s. What is the student's power output?",
          notes: [
            "Work against gravity: W = mgh = (60)(9.8)(3.0) = 1764 J.",
            "P = W / t = 1764 ÷ 4.0 = **440 W**.",
            "Climbing the same stairs in 2.0 s takes the **same work** but **twice the power** (880 W).",
          ],
        },
      ],
      ixl: [],
      ixlNote: "No IXL Physics skill covers power. Use The Physics Classroom Concept Builders (Work and Energy set) and the practice problems in this unit.",
    },
    {
      title: "Labs and Engineering Design",
      rows: [
        {
          cue: "In the stair-climb power lab, what do you measure and calculate?",
          notes: [
            "Measure your **mass** (or weight), the **vertical height** of the stairs, and the **time** to climb.",
            "Calculate W = mgh and P = W / t.",
            "**Independent variable:** climbing time (walk vs. run). **Dependent variable:** power. Work stays the same.",
          ],
        },
        {
          cue: "In a cart-on-a-ramp energy lab, how do you test conservation of energy?",
          notes: [
            "Measure the release height and the speed at the bottom (photogate or motion sensor).",
            "Compare mgh at the top with ½mv² at the bottom. The difference is the energy transformed to thermal energy by friction.",
            "Build the calculation in a spreadsheet to make a **computational model** (NGSS HS-PS3-1).",
          ],
        },
        {
          cue: "In the energy-conversion design challenge, what must your device do?",
          notes: [
            "Convert one form of energy into another within given **constraints** (materials, size, cost, time). Examples: a mousetrap car, a marble roller coaster, a small wind turbine.",
            "Identify each energy transformation, measure the useful output, and **refine** the design to waste less. This is NGSS HS-PS3-3.",
          ],
        },
      ],
      ixl: [
        ["Physics A.2", "Identify independent and dependent variables"],
        ["Grade 8 KK.6", "Abbreviate force, energy, and electricity units"],
      ],
    },
  ],
  mnemonics: [
    ["Work = force × distance in the direction of the force", "Deciding whether a force does work. No motion or a perpendicular force means zero work."],
    ["Double the speed, four times the kinetic energy", "Questions about speed, braking distance, and crash energy."],
    ["Total energy before = total energy after", "Every conservation problem. List the energy forms at the start and at the end."],
    ["Energy bar charts (LOL diagrams)", "Keeping track of where energy is stored before and after, and what crosses the system boundary."],
    ["A watt is a joule per second", "Telling power from energy."],
  ],
  summary:
    "Work is energy transferred by a force acting along a displacement, W = Fd cos θ. Net work changes an object's kinetic energy, ½mv², which grows with the square of speed. Energy can also be stored as gravitational potential energy, mgh, or elastic potential energy, ½kx². Without friction, kinetic plus potential energy stays constant, so you can find speeds and heights without knowing the path. With friction, the 'missing' mechanical energy has become thermal energy, and the total is still conserved. Power is the rate at which energy is transferred, measured in watts.",
  visuals: [
    ["barchart.png", "Energy bar charts", "A roller coaster at the top, halfway down, and at the bottom of a hill with no friction. The bars change but the total stays the same.", "KE + PE_g = constant"],
    ["work_area.png", "Work on a force-displacement graph", "The shaded area under a force-displacement graph is the work done.", "W = Fd (area)"],
    ["ke_v.png", "Kinetic energy vs. speed", "Kinetic energy curves upward as speed increases. Twice the speed gives four times the energy.", "KE = ½mv²"],
    ["pendulum.png", "Pendulum energy", "A swinging pendulum trades potential energy at the ends for kinetic energy at the bottom.", "Highest point: all PE_g.  Lowest point: all KE"],
  ],
  quiz: [
    {
      q: "You carry a 100 N box 5.0 m across a level room at constant velocity. How much work does your upward supporting force do on the box?",
      choices: ["0 J", "500 J", "20 J", "100 J"],
      why: "The supporting force is vertical and the displacement is horizontal. A force perpendicular to the motion does no work (cos 90° = 0).",
      trap: "Multiplying any force by any distance, and mixing up 'feeling tired' with doing work in the physics sense.",
    },
    {
      q: "A car's speed doubles. What happens to its kinetic energy?",
      choices: ["It becomes four times as large", "It doubles", "It stays the same", "It becomes eight times as large"],
      why: "KE = ½mv². Doubling v multiplies v² by four.",
      trap: "Assuming kinetic energy is directly proportional to speed.",
    },
    {
      q: "With the same braking force, a car traveling twice as fast needs how much distance to stop?",
      choices: ["Four times the distance", "Twice the distance", "The same distance", "Half the distance"],
      why: "The brakes must remove four times the kinetic energy. With the same force, W = Fd requires four times the distance.",
      trap: "Scaling the distance in direct proportion to speed.",
    },
    {
      q: "One ball is dropped from a height h. An identical ball slides down a frictionless ramp from the same height. How do their speeds at the bottom compare?",
      choices: ["They are equal", "The dropped ball is faster", "The ball on the ramp is faster", "It depends on the angle of the ramp"],
      why: "Both lose the same gravitational potential energy, mgh, so both gain the same kinetic energy. The ramp changes the direction and the time, not the speed.",
      trap: "Thinking a longer or gentler path gives a lower final speed.",
    },
    {
      q: "A roller coaster starts from rest at the top of a 20 m hill. Ignoring friction, about how fast is it moving at the bottom?",
      choices: ["20 m/s", "14 m/s", "196 m/s", "9.8 m/s"],
      why: "mgh = ½mv² gives v = √(2gh) = √(2 × 9.8 × 20) = √392, about 20 m/s.",
      trap: "Forgetting the square root or the factor of 2.",
    },
    {
      q: "A heavy sled and a light sled start from rest at the top of the same frictionless hill. How do their speeds at the bottom compare?",
      choices: ["They are equal", "The heavy sled is faster", "The light sled is faster", "The heavy sled is twice as fast"],
      why: "In mgh = ½mv² the mass cancels, so v = √(2gh) for both. The heavy sled has more kinetic energy, but the same speed.",
      trap: "Confusing more energy with more speed.",
    },
    {
      q: "A block slides across a rough floor and comes to rest. What happened to its kinetic energy?",
      choices: ["It was transformed into thermal energy", "It was destroyed", "It became gravitational potential energy", "It is still in the block as kinetic energy"],
      why: "Friction transforms kinetic energy into thermal energy: the block and floor get slightly warmer. Total energy is conserved.",
      trap: "Saying energy is 'used up' or 'lost' with nowhere to go.",
    },
    {
      q: "Two students with the same mass climb the same staircase. Ana takes 4 s and Ben takes 8 s. Which statement is correct?",
      choices: ["They do the same work, and Ana has twice the power", "Ana does twice the work and has the same power", "They do the same work and have the same power", "Ben does more work because he climbs for longer"],
      why: "Work is mgh, the same for both. Power = work ÷ time, so half the time means twice the power.",
      trap: "Mixing up work (how much energy) with power (how fast).",
    },
    {
      q: "At which point in its swing does a pendulum have the greatest kinetic energy?",
      choices: ["At the lowest point", "At the highest points", "Halfway between the highest and lowest points", "It is the same everywhere"],
      why: "At the lowest point the potential energy is smallest, so the kinetic energy (and the speed) is greatest.",
      trap: "Mixing up where the pendulum is fastest with where it turns around.",
    },
    {
      q: "A sled is pulled 10 m along level ground by a 50 N force angled 37° above the horizontal. About how much work does the force do?",
      choices: ["400 J", "500 J", "300 J", "0 J"],
      why: "W = Fd cos θ = (50)(10)(cos 37°) = 500 × 0.80 = 400 J. Only the horizontal part of the force does work.",
      trap: "Ignoring the angle (500 J) or using sine in place of cosine (300 J).",
    },
  ],
  resources: [
    ["The Physics Classroom: Work, Energy, and Power tutorial", "https://www.physicsclassroom.com/class/energy", "Lessons on work, energy forms, conservation, and power."],
    ["The Physics Classroom: Concept Builders", "https://www.physicsclassroom.com/Concept-Builders", "Self-checking practice. Use the Work and Energy set."],
    ["PhET simulation: Energy Skate Park: Basics", "https://phet.colorado.edu/en/simulations/energy-skate-park-basics", "Watch energy bar charts change as a skater moves, with and without friction."],
    ["OpenStax Physics (high school), Ch. 9", "https://openstax.org/details/books/physics", "Free textbook: Work, Energy, and Simple Machines."],
    ["Khan Academy: High School Physics", "https://www.khanacademy.org/science/highschool-physics", "Video walk-throughs for work and energy."],
    ["IXL Physics, section H", "https://www.ixl.com/science/physics", "Skill practice. Goal: SmartScore 80+."],
  ],
  practice: [
    ["How much work is done lifting a 20 kg box straight up 1.5 m at constant velocity?", "W = mgh = 20 × 9.8 × 1.5 = 294 J."],
    ["Find the kinetic energy of a 0.145 kg baseball moving at 40 m/s.", "KE = ½(0.145)(40)² = 116 J."],
    ["A 2.0 kg ball is dropped from 5.0 m. Ignoring air resistance, how fast is it moving just before it lands?", "v = √(2 × 9.8 × 5.0) = √98 = 9.9 m/s."],
    ["A 0.50 kg cart is pushed against a spring (k = 400 N/m), compressing it 0.10 m, and released on a level frictionless track. How fast does it leave the spring?", "½kx² = ½(400)(0.10)² = 2.0 J = ½(0.50)v², so v = √8.0 = 2.8 m/s."],
    ["A 40 kg child starts from rest at the top of a 3.0 m high slide and reaches the bottom at 6.0 m/s. How much energy was transformed to thermal energy?", "PE = 40 × 9.8 × 3.0 = 1176 J. KE = ½(40)(6.0)² = 720 J. Thermal: 456 J, about 460 J."],
    ["A motor lifts a 500 N load 12 m in 8.0 s. What power does it deliver?", "W = 500 × 12 = 6000 J. P = 6000 ÷ 8.0 = 750 W."],
  ],
  realworld: [
    "**Roller coasters:** the first hill is the tallest because the ride can never regain the thermal energy lost to friction.",
    "**Hydroelectric power in California:** water stored behind dams such as Shasta and Oroville converts gravitational potential energy to electrical energy.",
    "**Regenerative braking:** electric and hybrid cars turn kinetic energy back into stored electrical energy instead of wasting it as heat.",
    "**Speed limits and crash severity:** crash energy grows with the square of speed, so a small speed increase matters a lot.",
    "**Renewable energy design:** wind turbines and solar panels are energy-conversion devices judged by their power output and efficiency (a link to Semester 2).",
  ],
  labs: [
    "Stair-climb power lab.",
    "Cart on a ramp or pendulum: compare mgh with ½mv² and build a spreadsheet model (HS-PS3-1).",
    "Energy-conversion design challenge: mousetrap car, marble roller coaster, or small wind turbine (HS-PS3-3).",
  ],
};
