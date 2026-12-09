// Unit 4: Momentum.
module.exports = {
  num: 4,
  slug: "04-momentum",
  key: "momentum",
  title: "Momentum",
  subtitle: "Physics (Grade 11) | Semester 1, Unit 4 | Momentum, impulse, and collisions",
  weeks: "Weeks 12–14",
  ngss: ["HS-PS2-2", "HS-PS2-3", "HS-ETS1-2", "HS-ETS1-3", "SEP: Using Mathematics and Computational Thinking", "CCC: Systems and System Models"],
  essentialQuestion: "Why is momentum conserved in collisions, and how can we use that to make collisions safer?",
  targets: [
    "I can calculate momentum and treat it as a vector with a sign.",
    "I can use impulse (FΔt = Δp) to relate force, time, and change in momentum.",
    "I can explain how increasing collision time reduces force.",
    "I can use conservation of momentum to solve collision and recoil problems in one dimension (HS-PS2-2).",
    "I can classify collisions as elastic, inelastic, or perfectly inelastic.",
    "I can design, test, and refine a device that reduces the force on an object in a collision (HS-PS2-3).",
  ],
  concepts: [
    ["Momentum", "p = mv, in kg·m/s. A vector in the direction of the velocity."],
    ["Impulse", "Force multiplied by the time it acts, FΔt. It equals the change in momentum, Δp."],
    ["Impulse and safety", "For the same change in momentum, a longer stopping time means a smaller force."],
    ["System", "The set of objects you choose to track. Forces between them are internal; forces from outside are external."],
    ["Conservation of momentum", "With no net external force, the total momentum of a system before an interaction equals the total after."],
    ["Collision types", "Elastic (kinetic energy conserved), inelastic (some kinetic energy transformed), perfectly inelastic (objects stick together)."],
  ],
  sections: [
    {
      title: "Momentum",
      rows: [
        {
          cue: "What is momentum, and what are its units?",
          notes: [
            "**Momentum = mass × velocity: p = mv.** Units: **kg·m/s**.",
            "It is a **vector** with the same direction as the velocity, so in one dimension it carries a sign.",
            "Worked example: a 0.145 kg baseball at 40 m/s has p = (0.145)(40) = **5.8 kg·m/s**.",
          ],
        },
        {
          cue: "Can a small object have more momentum than a large one?",
          notes: [
            "**Yes**, if it moves fast enough. Momentum depends on both mass and velocity.",
            "Worked example: a 1000 kg car creeping at 0.004 m/s has p = 4.0 kg·m/s, less than the baseball's 5.8 kg·m/s.",
            "An object at rest has zero momentum, whatever its mass.",
          ],
        },
        {
          cue: "How do you find a change in momentum when an object reverses direction?",
          notes: [
            "**Δp = p_f − p_i**, and the signs matter.",
            "Worked example: a 0.50 kg ball hits a wall at +6.0 m/s and rebounds at −4.0 m/s.",
            "Δp = (0.50)(−4.0) − (0.50)(+6.0) = −2.0 − 3.0 = **−5.0 kg·m/s** (size 5.0 kg·m/s, away from the wall).",
            "Sense check: the wall must first stop the ball (3.0) and then send it back (2.0).",
          ],
        },
      ],
      ixl: [["Physics G (New!)", "Calculate linear momentum and impulse"]],
    },
    {
      title: "Impulse",
      rows: [
        {
          cue: "What is impulse, and how is it related to momentum?",
          notes: [
            "**Impulse = force × time = FΔt.** Units: N·s, which is the same as kg·m/s.",
            "**Impulse-momentum theorem: FΔt = Δp = mv_f − mv_i.**",
            "On a force-time graph, the **area under the curve** is the impulse.",
          ],
        },
        {
          cue: "A bat reverses a 0.145 kg ball from 40 m/s to 50 m/s the other way in 0.0020 s. What average force acts on the ball?",
          notes: [
            "Take the incoming direction as positive: v_i = +40 m/s, v_f = −50 m/s.",
            "Δp = (0.145)(−50 − 40) = −13 kg·m/s.",
            "F = Δp / Δt = −13.05 ÷ 0.0020 = **−6500 N** (6500 N in the outgoing direction).",
            "Sense check: a large force for a very short time is typical of a bat hit.",
          ],
        },
        {
          cue: "Why do airbags, crumple zones, and bending your knees reduce injury?",
          notes: [
            "The change in momentum is fixed (you go from moving to stopped). Since FΔt = Δp, **more time means less force**.",
            "Airbags do not reduce the impulse. They spread it over a longer time.",
            "A ball that **bounces** has a larger change in momentum than one that sticks, so it receives a larger impulse.",
          ],
        },
      ],
      ixl: [
        ["Physics G (New!)", "Calculate linear momentum and impulse"],
        ["Grade 8 I.7", "Collisions and car safety features"],
      ],
    },
    {
      title: "Conservation of Momentum",
      rows: [
        {
          cue: "What does the law of conservation of momentum say?",
          notes: [
            "If no **net external force** acts on a system, its **total momentum stays constant**: **p_before = p_after**.",
            "For two objects: **m_1v_1i + m_2v_2i = m_1v_1f + m_2v_2f**.",
          ],
        },
        {
          cue: "Why is momentum conserved in a collision?",
          notes: [
            "By Newton's third law the two objects push on each other with **equal and opposite forces** for the **same time**.",
            "So they receive equal and opposite impulses. One object's gain in momentum equals the other's loss.",
            "This is true even when the masses are very different: a truck and a car have equal and opposite changes in momentum.",
          ],
        },
        {
          cue: "A 2.0 kg cart moving at 3.0 m/s hits a 1.0 kg cart at rest and they stick together. What is their velocity afterward?",
          notes: [
            "System: both carts. Before: p = (2.0)(3.0) + (1.0)(0) = 6.0 kg·m/s.",
            "After: they move together with total mass 3.0 kg, so 6.0 = (3.0)v_f.",
            "v_f = **2.0 m/s** in the original direction.",
            "Sense check: more mass shares the same momentum, so the speed must drop.",
          ],
        },
      ],
      ixl: [["Physics G.1", "Conservation of momentum"]],
    },
    {
      title: "Types of Collisions",
      rows: [
        {
          cue: "What is the difference between elastic, inelastic, and perfectly inelastic collisions?",
          notes: [
            "**Elastic:** objects bounce apart and total kinetic energy is conserved (billiard balls, nearly).",
            "**Inelastic:** some kinetic energy becomes heat, sound, and deformation (most real collisions).",
            "**Perfectly inelastic:** the objects stick together and move as one. The most kinetic energy is transformed.",
            "**Momentum is conserved in all three.**",
          ],
        },
        {
          cue: "How much kinetic energy was transformed in the sticking-cart collision above?",
          notes: [
            "Before: KE = ½(2.0)(3.0)² = 9.0 J. After: KE = ½(3.0)(2.0)² = 6.0 J.",
            "**3.0 J** became heat, sound, and deformation. Momentum stayed at 6.0 kg·m/s.",
            "Total energy is still conserved. Only the kinetic part went down.",
          ],
        },
        {
          cue: "Two carts move toward each other: 3.0 kg at +4.0 m/s and 2.0 kg at −6.0 m/s. They stick. What is the final velocity?",
          notes: [
            "p_before = (3.0)(+4.0) + (2.0)(−6.0) = 12 − 12 = 0 kg·m/s.",
            "0 = (5.0)v_f, so v_f = **0 m/s**. Both carts stop.",
            "A system can have zero total momentum while its objects are moving and have kinetic energy (60 J here).",
          ],
        },
      ],
      ixl: [["Physics G.1", "Conservation of momentum"]],
    },
    {
      title: "Explosions and Recoil",
      rows: [
        {
          cue: "How does conservation of momentum apply when objects push apart from rest?",
          notes: [
            "The total momentum starts at **zero**, so it must still be zero afterward.",
            "The two objects get equal amounts of momentum in opposite directions: **m_1v_1 = −m_2v_2**.",
            "The lighter object moves away faster.",
          ],
        },
        {
          cue: "A 60 kg skater and a 40 kg skater push off each other from rest. The 40 kg skater moves at 3.0 m/s. How fast does the 60 kg skater move?",
          notes: [
            "p_before = 0. After: (40)(+3.0) + (60)v = 0.",
            "v = −120 ÷ 60 = **−2.0 m/s** (2.0 m/s in the opposite direction).",
            "Sense check: the heavier skater moves more slowly.",
          ],
        },
      ],
      ixl: [["Physics G.1", "Conservation of momentum"]],
    },
    {
      title: "Labs and Engineering Design",
      rows: [
        {
          cue: "In a cart-collision lab, what do you measure to test conservation of momentum?",
          notes: [
            "The **mass** of each cart and the **velocity** of each cart just before and just after the collision (motion sensors, photogates, or video).",
            "Calculate total momentum before and after, with signs, and compare using percent difference.",
            "**Independent variable:** cart masses or collision type. **Dependent variable:** velocities after the collision.",
          ],
        },
        {
          cue: "In the egg-drop (or crash-cushion) design challenge, what are you trying to change, and why?",
          notes: [
            "You cannot change the egg's change in momentum, so the design must **increase the stopping time** to reduce the force (FΔt = Δp).",
            "State the **criteria** (egg survives, lands on target) and **constraints** (mass, size, materials, cost) before building.",
            "Test, record what failed, and **refine** the design. This is NGSS HS-PS2-3.",
          ],
        },
      ],
      ixl: [
        ["Physics A.2", "Identify independent and dependent variables"],
        ["Grade 8 I.7", "Collisions and car safety features"],
      ],
    },
  ],
  mnemonics: [
    ["p = mv", "Any momentum calculation. Give velocity a sign first."],
    ["Impulse = FΔt = Δp", "Problems that connect force, time, and a change in velocity."],
    ["More time, less force", "Explaining airbags, crumple zones, helmets, and catching with 'soft hands'."],
    ["Total momentum before = total momentum after", "Every collision or recoil problem with no net external force."],
    ["Sticky = perfectly inelastic; bouncy = elastic", "Classifying collisions. Momentum is conserved in both."],
  ],
  summary:
    "Momentum, p = mv, is a vector that measures how hard it is to stop a moving object. A force acting for a time delivers an impulse, FΔt, that equals the object's change in momentum. Stretching out the time of a collision lowers the force, which is how safety equipment works. When two objects interact, Newton's third law gives them equal and opposite impulses, so the total momentum of the system is conserved whenever there is no net external force. Momentum is conserved in every kind of collision. Kinetic energy is conserved only in elastic ones.",
  visuals: [
    ["collision.png", "Perfectly inelastic collision", "Before and after diagram: a moving cart hits a cart at rest and they stick.", "m_1v_1 + m_2v_2 = (m_1 + m_2)v_f"],
    ["recoil.png", "Recoil from rest", "Two skaters push apart. Total momentum is zero before and after.", "m_1v_1 = −m_2v_2"],
    ["impulse_area.png", "Impulse on a force-time graph", "The shaded area under a force-time graph is the impulse.", "Area = FΔt = Δp"],
    ["time_force.png", "More time, less force", "Two stops with the same impulse (equal areas): a short hard stop and a long gentle stop.", "Same Δp: larger Δt gives smaller F"],
  ],
  quiz: [
    {
      q: "A ball of clay and a rubber ball have the same mass and hit a wall at the same speed. The clay sticks and the rubber ball bounces back. Which receives the larger impulse from the wall?",
      choices: ["The rubber ball", "The clay", "They receive the same impulse", "Neither receives an impulse"],
      why: "The clay only has to be stopped. The rubber ball has to be stopped and then sent back, so its change in momentum (and impulse) is larger, up to twice as large.",
      trap: "Thinking the object that stops completely must have 'absorbed' more.",
    },
    {
      q: "How does an airbag reduce injury in a crash?",
      choices: ["It increases the stopping time, which reduces the force", "It reduces the passenger's change in momentum", "It reduces the impulse on the passenger", "It increases the force so the passenger stops sooner"],
      why: "The passenger's change in momentum is the same with or without the airbag. Since FΔt = Δp, a longer stopping time means a smaller force.",
      trap: "Saying the airbag reduces the impulse or the momentum change. Only force and time trade off.",
    },
    {
      q: "A 2.0 kg cart moving at 3.0 m/s collides with a 1.0 kg cart at rest. They stick together. What is their speed afterward?",
      choices: ["2.0 m/s", "3.0 m/s", "1.5 m/s", "1.0 m/s"],
      why: "Momentum before = 2.0 × 3.0 = 6.0 kg·m/s. After, 3.0 kg moves together: v = 6.0 ÷ 3.0 = 2.0 m/s.",
      trap: "Forgetting to add the masses after they stick, or averaging the two speeds.",
    },
    {
      q: "Two cars collide and lock together (a perfectly inelastic collision). Which is conserved for the two-car system?",
      choices: ["Momentum, but not kinetic energy", "Kinetic energy, but not momentum", "Both momentum and kinetic energy", "Neither momentum nor kinetic energy"],
      why: "Momentum is conserved in every collision without a net external force. In an inelastic collision some kinetic energy becomes heat, sound, and deformation.",
      trap: "Assuming momentum is 'lost' whenever kinetic energy is.",
    },
    {
      q: "A heavy truck collides with a small car. How do the sizes of their changes in momentum compare?",
      choices: ["They are equal", "The truck's is larger", "The car's is larger", "It depends on which was moving faster"],
      why: "The forces on each are equal and opposite and act for the same time, so the impulses, and therefore the momentum changes, are equal in size. The car's velocity changes more because its mass is smaller.",
      trap: "Confusing change in momentum with change in velocity.",
    },
    {
      q: "A 3.0 kg cart moving at +4.0 m/s and a 2.0 kg cart moving at −6.0 m/s collide and stick. What is their velocity afterward?",
      choices: ["0 m/s", "+4.8 m/s", "−1.0 m/s", "+2.0 m/s"],
      why: "Total momentum = (3.0)(4.0) + (2.0)(−6.0) = 12 − 12 = 0. With zero total momentum, the joined carts are at rest.",
      trap: "Ignoring direction and adding 12 + 12 = 24 kg·m/s.",
    },
    {
      q: "A 60 kg skater and a 40 kg skater stand at rest on ice and push off each other. The 40 kg skater moves away at 3.0 m/s. How fast does the 60 kg skater move?",
      choices: ["2.0 m/s the opposite way", "3.0 m/s the opposite way", "4.5 m/s the opposite way", "2.0 m/s the same way"],
      why: "Total momentum stays zero: (40)(3.0) = (60)v, so v = 2.0 m/s in the opposite direction.",
      trap: "Giving both skaters the same speed, or putting the larger speed with the larger mass.",
    },
    {
      q: "A 0.50 kg ball hits a wall at 6.0 m/s and rebounds at 4.0 m/s. What is the size of its change in momentum?",
      choices: ["5.0 kg·m/s", "1.0 kg·m/s", "3.0 kg·m/s", "2.0 kg·m/s"],
      why: "Velocities are in opposite directions: Δp = (0.50)(−4.0) − (0.50)(+6.0) = −5.0 kg·m/s, so the size is 5.0 kg·m/s.",
      trap: "Subtracting the speeds (6 − 4 = 2) and ignoring the change of direction.",
    },
    {
      q: "Can a system of two moving objects have zero total momentum but kinetic energy that is not zero?",
      choices: ["Yes, if their momenta are equal and opposite", "No, zero momentum means nothing is moving", "Only if the objects have the same mass", "Only after an elastic collision"],
      why: "Momentum is a vector, so equal and opposite momenta add to zero. Kinetic energy is a scalar and never negative, so it adds up.",
      trap: "Treating momentum as a scalar that can only add.",
    },
    {
      q: "Starting from rest, one cart is pushed with 10 N for 3.0 s. An identical cart is pushed with 30 N for 1.0 s. How do their final momenta compare?",
      choices: ["They are equal", "The 30 N cart has more", "The 10 N cart has more", "It depends on the mass of the carts"],
      why: "Impulse = FΔt = 30 N·s for both, so both gain 30 kg·m/s of momentum.",
      trap: "Looking only at the force and ignoring the time it acts.",
    },
  ],
  resources: [
    ["The Physics Classroom: Momentum and Its Conservation tutorial", "https://www.physicsclassroom.com/class/momentum", "Lessons on impulse, conservation, and collision types."],
    ["The Physics Classroom: Concept Builders", "https://www.physicsclassroom.com/Concept-Builders", "Self-checking practice. Use the Momentum and Collisions set."],
    ["PhET simulation: Collision Lab", "https://phet.colorado.edu/en/simulations/collision-lab", "Set masses, velocities, and elasticity, and watch momentum before and after."],
    ["OpenStax Physics (high school), Ch. 8", "https://openstax.org/details/books/physics", "Free textbook: Momentum."],
    ["Khan Academy: High School Physics", "https://www.khanacademy.org/science/highschool-physics", "Video walk-throughs for impulse and momentum."],
    ["IXL Physics, section G", "https://www.ixl.com/science/physics", "Skill practice. Goal: SmartScore 80+."],
  ],
  practice: [
    ["Find the momentum of a 70 kg sprinter running at 9.0 m/s.", "p = 70 × 9.0 = 630 kg·m/s in the direction of the run."],
    ["A 1200 kg car moving at 15 m/s is brought to rest in 0.50 s by a barrier. What average force acts on the car? What if a crumple zone stretches the stop to 1.5 s?", "Δp = 18,000 kg·m/s. F = 18,000 ÷ 0.50 = 36,000 N. With 1.5 s: 12,000 N."],
    ["A 0.060 kg tennis ball arrives at 30 m/s and leaves the racket at 40 m/s in the opposite direction. Find the impulse on the ball.", "Δp = 0.060 × (40 + 30) = 4.2 kg·m/s in the outgoing direction."],
    ["A 4.0 kg cart at 5.0 m/s hits a 6.0 kg cart at rest and they stick. Find the final velocity and the kinetic energy transformed.", "20 = 10 v, so v = 2.0 m/s. KE before 50 J, after 20 J: 30 J transformed."],
    ["A 0.010 kg bullet leaves a 4.0 kg rifle at 400 m/s. What is the rifle's recoil velocity?", "0 = (0.010)(400) + (4.0)v, so v = −1.0 m/s (1.0 m/s backward)."],
    ["A 1500 kg car moving east at 20 m/s collides with a 1000 kg car moving west at 30 m/s. They lock together. What is the velocity afterward?", "p = 30,000 − 30,000 = 0, so the wreck is at rest."],
  ],
  realworld: [
    "**Car safety:** airbags, seat belts, crumple zones, and highway crash barrels all lengthen the stopping time.",
    "**Sports:** following through on a swing lengthens contact time for more impulse, and catching with 'soft hands' reduces force.",
    "**Helmets and packaging:** foam liners and padding lengthen impact time for a head or a fragile item.",
    "**Rockets and jets:** exhaust gas goes one way and the vehicle gains equal momentum the other way.",
    "**Crash reconstruction:** investigators use conservation of momentum and skid marks to work out speeds before a collision.",
  ],
  labs: [
    "Cart collisions on a track: compare total momentum before and after elastic and sticky collisions (HS-PS2-2).",
    "Egg drop or crash-cushion engineering challenge: design, test, and refine (HS-PS2-3).",
    "Impulse with a force sensor: compare the area under the force-time graph with the cart's change in momentum.",
  ],
};
