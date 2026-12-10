// Unit 3: Newton's Laws.
module.exports = {
  id: '03-newtons-laws',
  n: 3,
  title: "Newton's Laws",
  short: "Newton's Laws",
  subtitle: 'Physics | Semester 1, Unit 3 | Forces, free-body diagrams, inertia, F = ma, action-reaction, friction',
  weeks: 'Weeks 8–11',
  ngss: ['HS-PS2-1', 'SEP: Analyzing and Interpreting Data', 'CCC: Cause and Effect'],
  ngssNote: 'HS-PS2-1: Analyze data to support the claim that Newton\'s second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration.',
  essential: 'How do the forces on an object decide how its motion changes?',
  targets: [
    'I can draw a free-body diagram and find the net force.',
    'I can tell mass from weight and calculate weight.',
    'I can use Newton\'s first law to explain motion when forces are balanced.',
    'I can use F_net = m·a to solve for force, mass or acceleration, and support it with lab data.',
    'I can identify action-reaction pairs and explain why they do not cancel.',
    'I can calculate friction and use it in net-force problems.',
  ],
  concepts: [
    'Force types, free-body diagrams and net force',
    'Mass vs weight: F_grav = m·g',
    'First law: inertia; balanced forces mean constant velocity',
    'Second law: a = F_net ÷ m',
    'Third law: forces come in equal and opposite pairs on different objects',
    'Friction: F_frict = μ·F_norm; terminal velocity',
  ],
  sections: [
    {
      title: 'Forces and Free-Body Diagrams',
      kind: 'core',
      cues: [
        { q: 'What is a force, and what are the common forces on a free-body diagram?', n: [
          'A **force** is a push or pull on an object, measured in **newtons (N)**. It is a vector.',
          '**F_grav** (weight, down), **F_norm** (normal, perpendicular to the surface), **F_frict** (friction, along the surface against sliding), **F_app** (applied push or pull), **F_tens** (tension, along a rope), **F_air** (air resistance, against motion).',
          'A **free-body diagram** shows one object as a dot or box with an arrow for each force **on that object**. Longer arrow = bigger force.',
        ]},
        { q: 'Which object exerts the normal force, and in which direction?', n: [
          'The **surface** the object is touching exerts it, **perpendicular** to the surface.',
          'On a level floor with no other vertical forces, F_norm equals the weight. It is not always equal to the weight (for example on a ramp, or when someone pushes down).',
        ]},
        { q: 'What is the difference between mass and weight?', n: [
          '**Mass** = amount of matter, in **kg**. It is the same everywhere.',
          '**Weight** = the force of gravity on the object, in **N**. **F_grav = m·g**.',
          'Worked example: a 50 kg student on Earth weighs 50 × 9.8 = **490 N**. On the Moon the mass is still 50 kg but the weight is about one-sixth.',
        ]},
        { q: 'How do you find the net force?', n: [
          '**Net force** = the vector sum of all forces on the object. Forces in the same direction add; opposite forces subtract.',
          'Worked example: 50 N to the right and 20 N to the left give F_net = **30 N right**.',
          'Balanced forces: F_net = 0. Unbalanced forces: F_net ≠ 0.',
        ]},
      ],
      ixl: [
        ['Grade 8 I.5', 'Balanced and unbalanced forces'],
        ['Grade 8 I.New', 'How does mass affect gravitational force?'],
        ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units'],
      ],
    },
    {
      title: "Newton's First Law: Inertia",
      kind: 'core',
      cues: [
        { q: "What does Newton's first law say?", n: [
          'An object at rest stays at rest, and an object in motion keeps moving at **constant velocity**, unless a **net force** acts on it.',
          '**Inertia** = an object\'s resistance to a change in its motion. More **mass** = more inertia.',
        ]},
        { q: 'If an object moves at constant velocity, what is the net force on it?', n: [
          '**Zero.** Constant velocity (including rest) means the forces are balanced.',
          'Force is not needed to keep an object moving. Force is needed to **change** its velocity.',
          'Worked example: you push a box across the floor at constant speed with 40 N. Friction must be **40 N** the other way so that F_net = 0.',
        ]},
      ],
      ixl: [['Physics F.2', "Newton's first law of motion"]],
    },
    {
      title: "Newton's Second Law: F = ma",
      kind: 'core',
      cues: [
        { q: "What does Newton's second law say, as a sentence and as an equation?", n: [
          'Acceleration is directly proportional to net force and inversely proportional to mass: **a = F_net ÷ m**, or **F_net = m·a**.',
          'Units: 1 N = 1 kg·m/s². The acceleration is in the **same direction** as the net force.',
          'Double the net force → double the acceleration. Double the mass → half the acceleration.',
        ]},
        { q: 'A 10 kg box is pushed with 50 N while 20 N of friction acts. What is its acceleration?', n: [
          'Object: the box. Horizontal forces: F_app = 50 N forward, F_frict = 20 N backward.',
          'F_net = 50 − 20 = **30 N** forward.',
          'a = F_net ÷ m = 30 ÷ 10 = **3 m/s²** forward.',
          'Sense check: use the **net** force, not just the applied force.',
        ]},
        { q: 'What net force is needed to accelerate a 1200 kg car at 2.5 m/s²?', n: [
          'F_net = m·a = 1200 × 2.5 = **3000 N** in the direction of the acceleration.',
        ]},
      ],
      ixl: [
        ['Physics F.3', "Newton's second law of motion"],
        ['Grade 8 I.2', 'How does mass affect force and acceleration?'],
        ['Grade 8 I.3', "Calculate acceleration using Newton’s second law of motion"],
      ],
    },
    {
      title: "Newton's Third Law: Action and Reaction",
      kind: 'core',
      cues: [
        { q: "What does Newton's third law say?", n: [
          'When object A pushes on object B, B pushes back on A with a force that is **equal in size and opposite in direction**.',
          'The two forces are the **same type** and act on **different objects**.',
          'Example: your foot pushes back on the ground; the ground pushes you forward.',
        ]},
        { q: 'Why do action and reaction forces not cancel out?', n: [
          'Forces cancel only when they act on the **same object**. An action-reaction pair acts on two different objects.',
          'Each object\'s motion depends only on the forces **on it**.',
        ]},
        { q: 'A truck hits a bug. Which one feels the bigger force?', n: [
          '**Neither.** The forces are equal in size.',
          'The effects differ because the masses differ: a = F ÷ m, so the bug\'s tiny mass gives it a huge acceleration.',
        ]},
      ],
      ixl: [
        ['Physics F.1', "Newton's laws of motion"],
        ['Grade 8 I.4', "Predict forces using Newton’s third law of motion"],
        ['Grade 8 I.6', "Newton's laws of motion"],
      ],
    },
    {
      title: 'Friction and Air Resistance',
      kind: 'core',
      cues: [
        { q: 'How do you calculate the force of friction?', n: [
          '**F_frict = μ·F_norm**, where μ (mu) is the coefficient of friction (no units).',
          '**Static friction** holds an object at rest, up to a maximum. **Kinetic friction** acts on a sliding object and is usually smaller.',
          'Friction depends on the surfaces and on the normal force. It does not depend on contact area or speed in this model.',
        ]},
        { q: 'A 5 kg box is pulled across a level floor with 30 N. μ_k = 0.2. What is its acceleration?', n: [
          'F_grav = 5 × 9.8 = 49 N, so on a level floor F_norm = **49 N**.',
          'F_frict = 0.2 × 49 = **9.8 N**.',
          'F_net = 30 − 9.8 = 20.2 N. a = 20.2 ÷ 5 = **4.04 m/s²**.',
        ]},
        { q: 'What is terminal velocity?', n: [
          'As a falling object speeds up, **F_air** grows. When F_air equals F_grav, F_net = 0 and the acceleration is zero.',
          'The object then falls at a constant speed called **terminal velocity**.',
        ]},
      ],
      ixl: [['Physics F.3', "Newton's second law of motion"]],
      ixlNote: 'IXL has no skill for friction coefficients or free-body diagrams. Use the Physics Classroom Concept Builders "Free-Body Diagrams" and "Friction".',
    },
    {
      title: 'Labs and Measurement',
      kind: 'lab',
      cues: [
        { q: "In the cart and hanging-mass lab (Newton's second law), what are the variables and what should the graph show?", n: [
          'Procedure: a cart on a track is pulled by a string over a pulley to a hanging mass. Measure the cart\'s acceleration with a motion sensor or photogates.',
          'Part 1: **Independent variable:** net force (weight of the hanging mass, m·g). **Dependent variable:** acceleration. **Controlled:** total mass (move masses from cart to hanger).',
          'Graph acceleration vs net force: a **straight line through the origin**. Slope = 1 ÷ total mass.',
          'Part 2: keep the force the same and change the mass. Acceleration vs mass is a falling curve (inverse relationship).',
          'This data is the evidence for HS-PS2-1.',
        ]},
        { q: 'In the friction lab, how do you find the coefficient of friction?', n: [
          'Pull a block at **constant speed** with a spring scale. The scale reading equals F_frict.',
          'μ = F_frict ÷ F_norm, with F_norm = m·g on a level surface.',
        ]},
      ],
      ixl: [
        ['Physics A.1', 'The process of scientific inquiry'],
        ['Physics A.2', 'Identify independent and dependent variables'],
        ['Physics B.4', 'Calculations with significant figures'],
      ],
    },
  ],
  tricks: [
    ['Draw the free-body diagram first', 'Use before any force calculation: one object, every force on it, then add them up.'],
    ['Net force, not just any force, goes into F = ma', 'Use whenever friction or more than one force is present.'],
    ['Constant velocity means zero net force', 'Use when a problem says "constant speed in a straight line" or "at rest".'],
    ['Third-law pairs: A on B, B on A', 'Use to name the reaction force: swap the two objects in the sentence.'],
    ['Mass is kilograms, weight is newtons', 'Use to decide whether to multiply by 9.8.'],
  ],
  summary: 'Forces are pushes and pulls, and what matters for motion is the net force. With zero net force, velocity does not change (first law). With a net force, the object accelerates in the direction of that force by an amount a = F_net ÷ m (second law). Every force is half of an equal and opposite pair acting on two different objects (third law). A free-body diagram is the tool that turns a situation into a net force, and friction and weight are the forces that most often need calculating first.',
  visuals: [
    { img: 'newt-balanced.png', says: 'A book at rest on a table: the upward normal force and downward gravity are the same size, so the net force is zero.', rule: 'F_net = 0 → constant velocity' },
    { img: 'newt-unbalanced.png', says: 'A pushed box: the applied force is larger than friction, so the box accelerates in the direction of the push.', rule: 'a = F_net ÷ m' },
    { img: 'newt-pairs.png', says: 'A third-law pair: the truck pushes the car and the car pushes the truck with equal force, each on a different object.', rule: 'F(A on B) = −F(B on A)' },
    { img: 'newt-terminal.png', says: 'A skydiver: air resistance grows with speed until it equals gravity, and the speed then stays constant.', rule: 'F_air = F_grav → a = 0' },
  ],
  noIxl: 'Free-body diagrams, friction coefficients and terminal velocity are covered only by physicsclassroom.com Concept Builders (Newton\'s Laws section).',
  objectives: [
    ['N1', 'Draw a correct free-body diagram and calculate the net force, including weight.', 'Quiz Q4, Q5; FBD checks in class'],
    ['N2', 'Explain motion with balanced forces using the first law.', 'Quiz Q1, Q6, Q9, Q10'],
    ['N3', 'Solve F_net = m·a problems and use proportional reasoning.', 'Quiz Q7; practice problems 1–3'],
    ['N4', 'Analyze cart-lab data to support the second law (HS-PS2-1).', 'Lab report: linear a vs F graph with slope interpreted'],
    ['N5', 'Identify action-reaction pairs and explain why they act on different objects.', 'Quiz Q2, Q3, Q8'],
    ['N6', 'Calculate friction and include it in net-force problems.', 'Practice problems 4–5; friction lab'],
  ],
  resources: [
    ["The Physics Classroom: Newton's Laws tutorial", 'https://www.physicsclassroom.com/class/newtlaws', 'Uses the same force labels as these notes (F_app, F_norm, F_grav, F_frict).'],
    ['PhET: Forces and Motion: Basics', 'https://phet.colorado.edu/en/simulations/forces-and-motion-basics', 'Push crates with and without friction and watch net force and speed.'],
    ['OpenStax Physics (high school), Ch. 4', 'https://openstax.org/details/books/physics', "Free textbook: Forces and Newton's Laws of Motion."],
    ['Khan Academy: Physics library', 'https://www.khanacademy.org/science/physics', "Videos and exercises on forces and Newton's laws."],
    ['IXL Physics, section F', 'https://www.ixl.com/science/physics', 'Skill practice; goal is SmartScore 80+.'],
  ],
  practice: [
    ['What is the weight of a 72 kg person on Earth?', 'F_grav = 72 × 9.8 = 706 N.'],
    ['A net force of 18 N acts on a 4.5 kg cart. Find the acceleration.', 'a = 18 ÷ 4.5 = 4 m/s².'],
    ['A 900 kg car speeds up from 10 m/s to 22 m/s in 6 s. What net force acts on it?', 'a = 12 ÷ 6 = 2 m/s²; F_net = 900 × 2 = 1800 N.'],
    ['A 20 kg crate is pushed across a level floor with 100 N. μ_k = 0.30. Find the acceleration.', 'F_norm = 196 N; F_frict = 58.8 N; F_net = 41.2 N; a = 2.06 m/s².'],
    ['A 60 kg skydiver falls at terminal velocity. How large is the air resistance?', 'F_air = F_grav = 60 × 9.8 = 588 N.'],
  ],
  applications: [
    'Seat belts and headrests: your body keeps moving (or stays at rest) when the car does not.',
    'Rocket launches: the engine pushes exhaust down and the exhaust pushes the rocket up.',
    'Anti-lock brakes and tire tread: keeping friction between tire and road.',
    'Elevators: the scale reading changes when the elevator accelerates.',
    'Sports: a heavier lineman is harder to move; a tennis racket and ball push on each other equally.',
  ],
  quiz: [
    { q: 'A hockey puck slides across frictionless ice at constant velocity. What is the net force on it?', c: ['A forward force equal to its weight', 'Zero', 'A small forward force that keeps it moving', 'A backward force'], a: 1, why: 'Constant velocity means zero acceleration, so the net force is zero. No force is needed to keep an object moving.', miss: 'Believing motion requires a force.' },
    { q: 'A large truck collides head-on with a small car. Compared with the force the truck exerts on the car, the force the car exerts on the truck is', c: ['smaller', 'larger', 'the same size', 'zero'], a: 2, why: 'Third law: the two forces are equal in size and opposite in direction. The car is damaged more because its mass is smaller, so its acceleration is larger.', miss: 'Thinking the bigger or faster object pushes harder.' },
    { q: 'A book rests on a table. Earth pulls down on the book. What is the reaction force to this pull?', c: ['The table pushing up on the book', 'The book pulling up on Earth', 'The book pushing down on the table', 'Friction between book and table'], a: 1, why: 'Swap the objects: Earth pulls book ↔ book pulls Earth. The normal force is a different kind of force and acts on the same object, so it cannot be the reaction.', miss: 'Naming the normal force as the reaction to weight.' },
    { q: 'An astronaut travels from Earth to the Moon. What happens to the astronaut\'s mass and weight?', c: ['Both decrease', 'Mass stays the same; weight decreases', 'Mass decreases; weight stays the same', 'Both stay the same'], a: 1, why: 'Mass is the amount of matter and does not change. Weight = m·g, and g is smaller on the Moon.', miss: 'Using mass and weight as the same thing.' },
    { q: 'A ball is tossed straight up. Just after it leaves the hand and is rising, which forces act on it? (Ignore air resistance.)', c: ['Gravity down and the throwing force up', 'Gravity only', 'The throwing force only', 'No forces until it starts to fall'], a: 1, why: 'The hand\'s force ends when contact ends. The ball rises because of the velocity it already has and slows because gravity pulls down.', miss: 'Drawing a force in the direction of motion.' },
    { q: 'You push a crate across a floor at constant speed with a 40 N horizontal force. The friction force on the crate is', c: ['less than 40 N', '40 N', 'more than 40 N', 'zero'], a: 1, why: 'Constant speed means F_net = 0, so friction exactly balances the 40 N push.', miss: 'Thinking the push must be bigger than friction to keep it moving.' },
    { q: 'The net force on a cart is doubled and its mass is also doubled. Its acceleration', c: ['doubles', 'is four times larger', 'stays the same', 'is halved'], a: 2, why: 'a = F_net ÷ m. Doubling both gives 2F ÷ 2m = F ÷ m.', miss: 'Applying only one of the two changes.' },
    { q: 'A horse pulls a cart forward. The cart pulls back on the horse with an equal force. Why can the horse and cart speed up?', c: ['The horse pulls slightly harder than the cart pulls back', 'The two forces act on different objects, and the ground pushes the horse forward with more force than the backward forces on the system', 'The reaction force is delayed', 'They cannot speed up'], a: 1, why: 'Action-reaction forces never act on the same object, so they do not cancel. The horse pushes back on the ground and the ground pushes the horse forward; that outside force gives the net force.', miss: 'Thinking third-law pairs cancel each other.' },
    { q: 'An elevator moves upward at constant speed. Compared with the weight of the elevator, the tension in the cable is', c: ['greater', 'equal', 'less', 'zero'], a: 1, why: 'Constant speed means zero acceleration and zero net force, so tension equals weight. Tension is greater only while the elevator is speeding up.', miss: 'Thinking upward motion needs a net upward force.' },
    { q: 'A spacecraft far from any planet shuts off its engines. What happens to its motion?', c: ['It gradually slows and stops', 'It keeps moving at constant velocity', 'It stops immediately', 'It keeps speeding up'], a: 1, why: 'With no net force, its velocity does not change (first law).', miss: 'Expecting objects to slow down on their own.' },
  ],
};
