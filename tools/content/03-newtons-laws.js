module.exports = {
  id: '03-newtons-laws', num: 3, title: "Newton's Laws", short: "Newton's Laws",
  subtitle: 'Physics | Semester 1, Unit 3 | Forces, free-body diagrams, inertia, F = ma, action-reaction',
  weeks: 'Weeks 8–11',
  ngss: [
    ['HS-PS2-1', 'Analyze data to support the claim that Newton\'s second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration.'],
    ['SEP 4', 'Analyzing and interpreting data (graphs of acceleration versus force and acceleration versus mass).'],
    ['CCC: Cause and Effect', 'Net force causes acceleration, not motion itself.'],
  ],
  targets: [
    'I can draw a free-body diagram and find the net force.',
    'I can use Newton\'s first law to explain why objects keep doing what they are doing.',
    'I can use a = F_net / m to solve for acceleration, force, or mass.',
    'I can identify action-reaction force pairs.',
    'I can tell mass from weight and calculate friction and normal force.',
  ],
  eq: 'What makes an object change its motion, and how much does it change?',
  concepts: [
    'Force as a push or pull; contact and at-a-distance forces; the newton (N)',
    'Free-body diagrams and net force',
    'Newton\'s first law: inertia and balanced forces',
    'Newton\'s second law: a = F_net / m',
    'Newton\'s third law: equal and opposite forces on two different objects',
    'Mass versus weight (F_grav = mg), normal force, and friction (F_frict = μ F_norm)',
  ],
  sections: [
    { h: '1. Forces and Free-Body Diagrams', cues: [
      { q: 'What is a force and what unit measures it?', n: [
        'A **force** is a push or pull on an object from its interaction with another object. It is a vector.',
        'Unit: the **newton (N)**. 1 N = 1 kg·m/s².',
        'Common forces: **F_grav** (weight), **F_norm** (normal, from a surface), **F_frict** (friction), **F_tens** (tension), **F_app** (applied), **F_air** (air resistance).'] },
      { q: 'How do you draw a free-body diagram?', n: [
        'Draw the object as a box or dot. Draw one arrow for each force acting **on that object**, starting at the object and pointing in the force\'s direction.',
        'Label each arrow. Make arrow length match force size.',
        'Do not draw forces the object exerts on other things, and do not draw velocity.'] },
      { q: 'What is net force?', n: [
        '**Net force (F_net)** = the vector sum of all forces on the object.',
        'Opposite directions subtract; same direction adds.',
        'F_net = 0 means **balanced** forces. F_net ≠ 0 means **unbalanced** forces.'] },
      { q: 'What is the difference between mass and weight?', n: [
        '**Mass** (kg) = amount of matter and of inertia. It is the same everywhere.',
        '**Weight** (N) = force of gravity on the object: **F_grav = mg**, with g = 9.8 N/kg on Earth.',
        'Example: a 5.0 kg bag weighs 5.0 × 9.8 = **49 N** on Earth. On the Moon its mass is still 5.0 kg but its weight is about one-sixth as much.'] },
    ], ixl: [['Grade 8 I.5', 'Balanced and unbalanced forces'], ['Grade 8 I (New!)', 'How does mass affect gravitational force?'], ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units']],
      noIxl: 'Drawing free-body diagrams: use physicsclassroom.com Concept Builders (Newton\'s Laws: free-body diagrams).' },

    { h: "2. Newton's First Law (Inertia)", cues: [
      { q: "What does Newton's first law say?", n: [
        'An object at rest stays at rest, and an object in motion stays in motion at **constant velocity**, unless an **unbalanced force** acts on it.',
        'Forces are not needed to keep something moving. They are needed to **change** its motion.'] },
      { q: 'What is inertia and what measures it?', n: [
        '**Inertia** = an object\'s resistance to changes in its motion.',
        '**Mass** measures inertia. More mass means harder to start, stop, or turn.'] },
      { q: 'If an object moves at constant velocity, what is the net force on it?', n: [
        '**Zero.** Constant velocity means no acceleration, so the forces are balanced.',
        'Example: you push a crate at steady speed with 40 N. Friction must also be 40 N, backward.'] },
    ], ixl: [['Physics F.2', "Newton's first law of motion"], ['Grade 8 I.5', 'Balanced and unbalanced forces']] },

    { h: "3. Newton's Second Law (a = F_net / m)", cues: [
      { q: "What does Newton's second law say?", n: [
        '**a = F_net / m** (or F_net = ma).',
        'Acceleration is **directly proportional** to net force and **inversely proportional** to mass.',
        'The acceleration points in the same direction as the net force.'] },
      { q: 'A 10 kg crate is pushed with 50 N to the right against 20 N of friction. What is its acceleration?', n: [
        'Object: the crate. Horizontal forces: F_app = 50 N right, F_frict = 20 N left.',
        'F_net = 50 − 20 = **30 N right**.',
        'a = F_net ÷ m = 30 ÷ 10 = **3.0 m/s² right**.',
        'Sense check: vertical forces (F_grav and F_norm) cancel, so they do not affect a.'] },
      { q: 'What happens to acceleration if the net force doubles? If the mass doubles?', n: [
        'Double the net force (same mass): acceleration **doubles**.',
        'Double the mass (same net force): acceleration is **cut in half**.'] },
      { q: 'Why do heavy and light objects fall with the same acceleration?', n: [
        'A heavier object has more gravitational force but also more inertia.',
        'a = F_grav ÷ m = mg ÷ m = **g**. The mass cancels.'] },
    ], ixl: [['Physics F.3', "Newton's second law of motion"], ['Grade 8 I.2', 'How does mass affect force and acceleration?'], ['Grade 8 I.3', "Calculate acceleration using Newton's second law of motion"]] },

    { h: "4. Newton's Third Law (Action-Reaction)", cues: [
      { q: "What does Newton's third law say?", n: [
        'When object A pushes on object B, B pushes back on A with a force that is **equal in size and opposite in direction**.',
        'The two forces are always the **same type** and act on **two different objects**.'] },
      { q: 'Why don\'t action and reaction forces cancel each other out?', n: [
        'Forces can only cancel if they act on the **same object**.',
        'An action-reaction pair acts on two different objects, so each object feels only one of them.'] },
      { q: 'A truck hits a bug. Which one feels the larger force?', n: [
        'The forces are **equal**.',
        'The bug has far less mass, so the same force gives it a huge acceleration (a = F / m). The truck barely changes.'] },
      { q: 'A book rests on a table. What is the reaction to Earth\'s gravitational pull on the book?', n: [
        '**The book\'s gravitational pull on Earth.**',
        'It is not the normal force. The normal force and gravity both act on the book, so they are not a third-law pair. They are equal here only because the book is not accelerating.'] },
    ], ixl: [['Grade 8 I.4', "Predict forces using Newton's third law of motion"], ['Physics F.1', "Newton's laws of motion"], ['Grade 8 I.6', "Newton's laws of motion"]] },

    { h: '5. Friction, Normal Force, and Applications', cues: [
      { q: 'How do you calculate the friction force?', n: [
        '**F_frict = μ × F_norm**, where μ (mu) is the coefficient of friction.',
        '**Static friction** holds an object still (up to a maximum). **Kinetic friction** acts on a sliding object and is usually smaller.',
        'Friction acts along the surface, opposite to the sliding (or attempted sliding).'] },
      { q: 'A 10 kg box slides on a level floor with μ = 0.30. What is the friction force?', n: [
        'On a level floor with no other vertical forces, F_norm = F_grav = mg = 10 × 9.8 = 98 N.',
        'F_frict = 0.30 × 98 = **29.4 N**, opposite the motion.'] },
      { q: 'A 60 kg person stands on a scale in an elevator accelerating upward at 2.0 m/s². What does the scale read?', n: [
        'Object: the person. Forces: F_norm up (what the scale reads), F_grav = 60 × 9.8 = 588 N down.',
        'F_net = ma: F_norm − 588 = 60 × 2.0 = 120.',
        'F_norm = **708 N** (more than their 588 N weight, so they feel heavier).',
        'At constant speed (a = 0) the scale would read exactly 588 N.'] },
      { q: 'What is terminal velocity?', n: [
        'As a falling object speeds up, **F_air** grows until it equals **F_grav**.',
        'Then F_net = 0, acceleration is zero, and the object falls at a constant **terminal velocity**.'] },
    ], ixl: [['Physics F.3', "Newton's second law of motion"]],
      noIxl: 'Friction with μ, elevator problems, and terminal velocity: use physicsclassroom.com Concept Builders and Calculator Pad (Newton\'s Laws).' },

    { h: '6. Labs and Measurement', cues: [
      { q: 'In the cart-and-hanging-mass lab, how do you test Newton\'s second law?', n: [
        'Part 1: keep the total mass constant, change the net force (move masses from cart to hanger), measure acceleration.',
        'Part 2: keep the net force constant, change the cart\'s mass, measure acceleration.',
        '**Independent variable**: net force (Part 1) or mass (Part 2). **Dependent variable**: acceleration.'] },
      { q: 'What should the two graphs look like?', n: [
        'Acceleration versus net force: a **straight line through the origin** (direct proportion). Slope = 1 / mass.',
        'Acceleration versus mass: a **curve that falls** (inverse proportion). Plot a versus 1/m to get a straight line.',
        'This data is the evidence asked for in NGSS HS-PS2-1.'] },
    ], ixl: [['Physics A.1', 'The process of scientific inquiry'], ['Physics A.2', 'Identify independent and dependent variables'], ['Physics B.4', 'Calculations with significant figures']] },
  ],
  tricks: [
    ['First law = "law of inertia". Second law = "F = ma". Third law = "action-reaction".', 'Naming which law explains a situation.'],
    ['"Net force causes acceleration, not motion."', 'Any question about a moving object with constant velocity.'],
    ['Free-body diagram first, equation second.', 'Start of every force problem.'],
    ['Third-law pairs: "A on B, B on A". Swap the two nouns.', 'Finding the reaction force.'],
    ['Mass in kilograms never changes; weight in newtons depends on g.', 'Mass versus weight questions.'],
  ],
  summary: 'Forces are interactions between objects, and the net force on an object decides what its motion does next. With zero net force the object keeps its velocity (first law). With a net force it accelerates in the direction of that force, by an amount a = F_net / m (second law). Forces always come in equal and opposite pairs acting on two different objects (third law). A free-body diagram is the tool that turns any situation into a net force, and from there into an acceleration you can use with the kinematic equations.',
  visuals: [
    { img: 'n1', says: 'A book at rest on a table: the upward normal force balances the downward force of gravity, so the net force is zero.', rule: 'F_net = 0  →  a = 0' },
    { img: 'n2', says: 'A crate pushed to the right against friction: the applied arrow is longer than the friction arrow, so there is a net force to the right.', rule: 'a = F_net / m' },
    { img: 'n3', says: 'A third-law pair: the hand pushes the wall and the wall pushes the hand with equal force in the opposite direction, on different objects.', rule: 'F(A on B) = −F(B on A)' },
    { img: 'n4', says: 'Lab graphs for the second law: acceleration rises in a straight line with net force and falls along a curve as mass increases.', rule: 'a ∝ F_net;  a ∝ 1/m' },
  ],
  plan: [
    ['Physics A.1', 'The process of scientific inquiry', '6'],
    ['Physics A.2', 'Identify independent and dependent variables', '6'],
    ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units', '1'],
    ['Physics B.4', 'Calculations with significant figures', '6'],
    ['Grade 8 I.5', 'Balanced and unbalanced forces', '1, 2'],
    ['Grade 8 I (New!)', 'How does mass affect gravitational force?', '1'],
    ['Grade 8 I.2', 'How does mass affect force and acceleration?', '3'],
    ['Grade 8 I.3', "Calculate acceleration using Newton's second law of motion", '3'],
    ['Grade 8 I.4', "Predict forces using Newton's third law of motion", '4'],
    ['Grade 8 I.6', "Newton's laws of motion", '4'],
    ['Physics F.2', "Newton's first law of motion", '2'],
    ['Physics F.3', "Newton's second law of motion", '3, 5'],
    ['Physics F.1', "Newton's laws of motion", '4'],
  ],
  noMatch: 'No IXL match: drawing free-body diagrams, friction with a coefficient, elevator (apparent weight) problems, and terminal velocity. Use physicsclassroom.com Concept Builders and Calculator Pad for Newton\'s Laws.',
  objectives: [
    ['N1', 'Draw a correct free-body diagram for an object and determine the net force.', 'SEP 2', 'Free-body diagram check: 5 situations, all forces labeled and sized'],
    ['N2', 'Use Newton\'s first law to explain the motion of objects with balanced forces, including constant-velocity motion.', 'SEP 6; CCC Cause and Effect', 'Written explanation; quiz items on constant velocity'],
    ['N3', 'Apply a = F_net / m to solve for acceleration, net force, or mass, showing the full method.', 'HS-PS2-1; SEP 5', 'Unit test free-response; IXL Physics F.3 at 80+'],
    ['N4', 'Identify the action-reaction pair in an interaction and explain why the forces do not cancel.', 'SEP 6', 'Pair-identification task (A on B, B on A)'],
    ['N5', 'Distinguish mass from weight and calculate weight, normal force, and friction.', 'SEP 5', 'Practice set items 4–6'],
    ['N6', 'Analyze lab data to support the claim that acceleration is proportional to net force and inversely proportional to mass.', 'HS-PS2-1; SEP 4', 'Second-law lab report with both graphs and a claim-evidence-reasoning conclusion'],
  ],
  resources: [
    ['The Physics Classroom: Newton\'s Laws tutorial', 'https://www.physicsclassroom.com/class/newtlaws', 'Uses the same force labels as these notes (F_grav, F_norm, F_frict)'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Free-body diagram and net force practice'],
    ['PhET simulation: Forces and Motion: Basics', 'https://phet.colorado.edu/en/simulations/forces-and-motion-basics', 'Net force, friction, and acceleration with live force arrows'],
    ['Khan Academy: Forces and Newton\'s laws of motion', 'https://www.khanacademy.org/science/physics/forces-newtons-laws', 'Videos on each law, normal force, and friction'],
    ['OpenStax Physics (free high school textbook), Chapter 4', 'https://openstax.org/details/books/physics', 'Reference reading and extra problems'],
    ['IXL Physics section F; Grade 8 section I', 'https://www.ixl.com/science/physics', 'Skill practice to SmartScore 80+'],
  ],
  practice: [
    ['A 4.0 kg cart has a 12 N force pulling it right and a 4.0 N friction force pulling it left. Find its acceleration.', 'F_net = 8.0 N right. a = 8.0 ÷ 4.0 = 2.0 m/s² right.'],
    ['What net force is needed to accelerate a 1,200 kg car at 2.5 m/s²?', 'F_net = 1,200 × 2.5 = 3,000 N.'],
    ['A 30 N net force gives an object an acceleration of 6.0 m/s². What is its mass?', 'm = 30 ÷ 6.0 = 5.0 kg.'],
    ['An astronaut has a mass of 70 kg. Find their weight on Earth (g = 9.8 N/kg) and on the Moon (g = 1.6 N/kg).', 'Earth: 686 N. Moon: 112 N. Mass is 70 kg in both places.'],
    ['A 20 kg sled is pulled at constant velocity across snow with μ = 0.10. How hard is the horizontal pull?', 'F_norm = 196 N. F_frict = 0.10 × 196 = 19.6 N. Constant velocity means pull = friction = 19.6 N.'],
    ['A 50 kg student stands on a scale in an elevator accelerating downward at 1.0 m/s². What does the scale read?', '490 − F_norm = 50 × 1.0, so F_norm = 440 N.'],
  ],
  apps: [
    'Seat belts and headrests: first law in a sudden stop or a rear-end collision.',
    'Rockets and swimming: third-law pairs explain how pushing gas or water backward moves you forward.',
    'Car design: more engine force or less mass both raise acceleration (second law).',
    'Skydiving: air resistance, terminal velocity, and why a parachute works.',
    'Earth science link: friction along a locked fault holds until the force exceeds static friction, then the fault slips as an earthquake.',
  ],
  lab: 'Cart and hanging mass (modified Atwood) lab: acceleration versus net force and acceleration versus mass.',
  quiz: [
    { q: 'A box slides across a floor at constant velocity while you push it with 40 N. What is the net force on the box?', c: ['40 N forward', 'More than 40 N forward', 'Zero', '40 N backward'], a: 2,
      why: 'Constant velocity means zero acceleration, and zero acceleration means zero net force. Friction is exactly 40 N backward.', trap: 'Believing a moving object must have a net force in its direction of motion.' },
    { q: 'A large truck collides head-on with a small car. During the collision, the force of the truck on the car is:', c: ['greater than the force of the car on the truck', 'less than the force of the car on the truck', 'equal to the force of the car on the truck', 'zero, because the truck keeps moving'], a: 2,
      why: 'Third law: the two forces are equal in size and opposite in direction. The car is damaged more because its smaller mass gives it a larger acceleration.', trap: 'Thinking the bigger or faster object exerts the bigger force.' },
    { q: 'A book rests on a table. The reaction force to Earth\'s gravitational pull on the book is:', c: ['the normal force of the table on the book', 'the book\'s gravitational pull on Earth', 'the book pushing down on the table', 'friction between the book and table'], a: 1,
      why: 'Third-law pairs swap the two objects: Earth pulls book, book pulls Earth. The normal force acts on the same object (the book), so it cannot be the reaction.', trap: 'Picking the normal force because it is equal and opposite to gravity here.' },
    { q: 'An astronaut travels from Earth to the Moon. What happens to their mass and weight?', c: ['Both decrease', 'Mass stays the same; weight decreases', 'Mass decreases; weight stays the same', 'Both stay the same'], a: 1,
      why: 'Mass is the amount of matter and does not depend on location. Weight is F_grav = mg, and g is smaller on the Moon.', trap: 'Using "mass" and "weight" as the same thing.' },
    { q: 'You stand on a scale in an elevator that is moving upward at constant speed. The scale reads:', c: ['more than your weight', 'less than your weight', 'exactly your weight', 'zero'], a: 2,
      why: 'Constant speed means zero acceleration, so the normal force equals your weight. The reading only changes while the elevator speeds up or slows down.', trap: 'Linking the scale reading to direction of motion instead of acceleration.' },
    { q: 'A ball is thrown straight up. Ignoring air resistance, which forces act on it while it is rising?', c: ['Gravity down and the throwing force up', 'Gravity down only', 'The throwing force up only', 'No forces until it starts falling'], a: 1,
      why: 'Once the ball leaves the hand, the hand no longer touches it. It rises because of its inertia and slows because gravity pulls down.', trap: 'Drawing a "force of motion" on the free-body diagram.' },
    { q: 'The same net force acts on a 2 kg cart and then on a 4 kg cart. Compared with the 2 kg cart, the 4 kg cart\'s acceleration is:', c: ['twice as large', 'the same', 'half as large', 'one-fourth as large'], a: 2,
      why: 'a = F_net / m. With the same force and double the mass, the acceleration is halved.', trap: 'Confusing direct and inverse proportion.' },
    { q: 'If action and reaction forces are always equal and opposite, why can anything ever accelerate?', c: ['The action force is always slightly bigger', 'The two forces act on different objects, so they do not cancel', 'The reaction force arrives a moment later', 'They only cancel for objects at rest'], a: 1,
      why: 'To find an object\'s acceleration you add only the forces acting on that object. A third-law pair is split across two objects.', trap: 'Adding both forces of a third-law pair on one free-body diagram.' },
    { q: 'A hockey puck is hit and then slides across perfectly frictionless ice. After the stick loses contact, the puck:', c: ['slows down and stops', 'keeps moving at constant velocity', 'speeds up', 'keeps moving only while the force of the hit lasts'], a: 1,
      why: 'With no net force, an object in motion keeps the same velocity (first law). No force is needed to keep it moving.', trap: 'Thinking objects naturally slow down without a force to keep them going.' },
    { q: 'A rock falls at terminal velocity. The net force on it is:', c: ['equal to its weight', 'zero', 'upward', 'increasing'], a: 1,
      why: 'At terminal velocity air resistance equals the force of gravity. The forces balance, so the velocity stays constant.', trap: 'Assuming a falling object always has a net downward force.' },
  ],
};
