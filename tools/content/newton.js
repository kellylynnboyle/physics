const X = require('./ixl');

module.exports = {
  id: 'newton',
  num: 3,
  dir: '03-newtons-laws',
  title: "Newton's Laws",
  subtitle: "Physics | Semester 1, Unit 3 | Forces, free-body diagrams, inertia, F = ma, action-reaction, friction",
  pacing: '4 weeks',
  ngss: ['HS-PS2-1'],
  ngssNote: 'HS-PS2-1: analyze data to support the claim that Newton\'s second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration. This unit is the main home of that standard.',
  essentialQuestion: 'How do the forces on an object decide what its motion will do next?',
  targets: [
    'I can name the forces on an object and draw its free-body diagram.',
    'I can use Newton\'s first law to explain why objects keep doing what they are doing.',
    'I can find net force and use F_net = ma to solve for force, mass or acceleration.',
    'I can identify action-reaction force pairs and explain why they do not cancel.',
    'I can tell mass from weight and calculate weight and friction.',
  ],
  concepts: [
    ['Force', 'A push or pull from an interaction between two objects, measured in newtons (N).'],
    ['Free-body diagram', 'A sketch of one object with an arrow for every force acting on it.'],
    ['Net force', 'The vector sum of all forces on one object.'],
    ['Inertia (first law)', 'Objects resist changes in motion; more mass means more inertia.'],
    ['Second law', 'Acceleration = net force ÷ mass, in the direction of the net force.'],
    ['Third law', 'Forces come in equal, opposite pairs that act on two different objects.'],
    ['Mass vs. weight', 'Mass is the amount of matter (kg); weight is the force of gravity (N), F_grav = mg.'],
    ['Friction', 'A force that opposes sliding: F_frict = μ F_norm.'],
  ],
  objectives: [
    ['N1', 'Identify forces and draw a correct free-body diagram.', 'Diagram shows every real force, correctly named and sized, with no extra "force of motion".'],
    ['N2', 'Apply the first law to balanced-force situations.', 'Explains that constant velocity (including rest) means zero net force.'],
    ['N3', 'Calculate net force and apply F_net = ma.', 'Solves 4 of 5 problems for acceleration, force or mass, starting from a free-body diagram.'],
    ['N4', 'Identify third-law pairs.', 'Names both forces as "A on B" and "B on A" and states that they act on different objects.'],
    ['N5', 'Distinguish mass and weight; calculate weight, normal force and friction.', 'Computes F_grav = mg and F_frict = μ F_norm with units.'],
    ['N6', 'Analyze lab data to support Newton\'s second law (HS-PS2-1).', 'Graph of acceleration vs. net force is linear; student interprets the slope as 1 ÷ mass.'],
  ],
  sections: [
    {
      title: 'Forces and Free-Body Diagrams',
      rows: [
        { cue: 'What is a force, and what unit measures it?', notes: [
          'A **force** is a push or pull that comes from an **interaction between two objects**. It is a vector.',
          'Unit: the **newton (N)**. 1 N = 1 kg·m/s².',
          '**Contact forces:** applied (F_app), normal (F_norm), friction (F_frict), tension (F_tens), air resistance (F_air), spring (F_spring). **At a distance:** gravity (F_grav).',
        ] },
        { cue: 'How do you draw a free-body diagram?', notes: [
          'Draw **one object** as a box or dot. Draw an arrow for **each force acting on that object**, pointing away from it.',
          'Label each arrow and make its **length match its size**.',
          'Only include forces with a source you can name. There is **no "force of motion"**.',
        ] },
        { cue: 'Which object exerts the normal force, and in which direction?', notes: [
          'The **surface** the object touches exerts F_norm. It points **perpendicular to the surface**, away from it.',
          'On a level surface with no other vertical forces, F_norm equals F_grav in size.',
        ] },
        { cue: 'What is the difference between mass and weight?', notes: [
          '**Mass** = amount of matter, in **kg**. It is the same everywhere.',
          '**Weight** = force of gravity on the object, in **N**: **F_grav = mg**, with g = 9.8 N/kg on Earth.',
          'Worked: a 60 kg student weighs (60)(9.8) = **588 N** on Earth. On the Moon the mass is still 60 kg, but the weight is about one sixth as much.',
        ] },
      ],
      ixl: [X.pF1, X.kk6],
    },
    {
      title: "Newton's First Law (Inertia)",
      rows: [
        { cue: "What does Newton's first law say?", notes: [
          'An object at rest stays at rest, and an object in motion stays in motion **at the same speed and in the same direction**, unless an **unbalanced force** acts on it.',
          '**Inertia** is the tendency to resist changes in motion. **More mass means more inertia.**',
        ] },
        { cue: 'What is true about the forces on an object moving at constant velocity?', notes: [
          'The forces are **balanced**: **F_net = 0**. Rest and constant velocity are both called **equilibrium**.',
          '**A force is not needed to keep an object moving.** A force is needed to **change** its motion.',
          'On Earth, moving things slow down because of friction and air resistance, not because they "run out of force".',
        ] },
      ],
      ixl: [X.pF2, X.i5],
    },
    {
      title: "Newton's Second Law (F_net = ma)",
      rows: [
        { cue: "What does Newton's second law say?", notes: [
          '**a = F_net ÷ m**, usually written **F_net = ma**. The acceleration points in the direction of the net force.',
          'More net force gives more acceleration (direct). More mass gives less acceleration (inverse).',
          'Double the net force **and** double the mass: the acceleration is unchanged.',
        ] },
        { cue: 'How do you find the net force?', notes: [
          'Add forces in the same direction; subtract forces in opposite directions. Do horizontal and vertical separately.',
          'Use **F_net**, the sum of all forces, in the equation. Never use just one of the forces.',
        ] },
        { cue: 'A 5.0 kg crate is pushed with 30 N against 10 N of friction. What is its acceleration?', notes: [
          'Object: the crate. Forces: F_app = 30 N right, F_frict = 10 N left; F_grav and F_norm balance.',
          'F_net = 30 − 10 = **20 N right**. a = 20 ÷ 5.0 = **4.0 m/s² right**.',
          'Sense check: N ÷ kg gives m/s², and the crate speeds up in the direction of the larger force.',
        ] },
        { cue: 'What does a scale read for a 60 kg student in an elevator accelerating upward at 2.0 m/s²?', notes: [
          'Object: the student. Forces: F_norm up (the scale reading), F_grav = 588 N down.',
          'F_net = ma, so F_norm − 588 = (60)(2.0) = 120. **F_norm = 708 N.**',
          'At constant speed (up or down) a = 0, so the scale reads the normal 588 N.',
        ] },
      ],
      ixl: [X.pF3, X.i2, X.i3],
    },
    {
      title: "Newton's Third Law (Action-Reaction)",
      rows: [
        { cue: "What does Newton's third law say?", notes: [
          'When object A pushes on object B, **B pushes back on A with a force equal in size and opposite in direction**.',
          'The two forces are the same type, happen at the same time, and **act on different objects**.',
          'Name the pair by swapping the objects: "foot pushes ball" and "ball pushes foot".',
        ] },
        { cue: 'If the forces are equal and opposite, why do they not cancel?', notes: [
          'Forces can only cancel when they act on the **same object**. Third-law pairs act on **two different objects**.',
          'Example: a truck hits a small car. The force on each is **equal**. The car is damaged more because its **mass is smaller, so its acceleration is larger** (a = F ÷ m).',
        ] },
        { cue: 'Are the weight of a book and the normal force on it a third-law pair?', notes: [
          '**No.** Both act on the book, and they are different types of force. They are balanced forces.',
          'The partner of "Earth pulls book down" is "book pulls Earth up". The partner of "table pushes book up" is "book pushes table down".',
        ] },
      ],
      ixl: [X.i4, X.i6],
    },
    {
      title: 'Friction and Air Resistance',
      rows: [
        { cue: 'How do you calculate the force of friction?', notes: [
          '**F_frict = μ F_norm**, where μ (mu) is the coefficient of friction for the two surfaces. μ has no unit.',
          'Worked: a 10 kg box slides on a level floor with μ = 0.30. F_norm = F_grav = (10)(9.8) = 98 N. F_frict = (0.30)(98) = **29.4 N**.',
          'Friction points opposite to the sliding.',
        ] },
        { cue: 'How big is static friction on an object that does not move?', notes: [
          '**Static friction matches the push**, up to a maximum. Push with 20 N and the box stays still: static friction is 20 N.',
          'The box only starts to slide when the push is larger than the maximum static friction.',
        ] },
        { cue: 'What is terminal velocity?', notes: [
          'As a falling object speeds up, **F_air grows**. When F_air equals F_grav, **F_net = 0** and the object stops accelerating.',
          'It then falls at a constant speed called **terminal velocity**.',
        ] },
      ],
      ixl: [X.pF3],
      ixlNote: 'IXL has no friction-coefficient skill in Physics. Use the Physics Classroom Newton\'s Laws Concept Builders for friction and free-body diagram practice.',
    },
    {
      title: 'Labs and Measurement',
      rows: [
        { cue: 'How can a cart and hanging mass test F_net = ma?', notes: [
          'Suggested lab: a cart on a level track is pulled by a string over a pulley to a hanging mass. Measure the acceleration with a motion sensor, or from a = 2d ÷ t².',
          'Part A: change the net force and keep the total mass the same by moving masses from the cart to the hanger. **Independent variable:** net force. **Dependent variable:** acceleration.',
          'Part B: keep the hanging mass and add mass to the cart. **Independent variable:** total mass. **Dependent variable:** acceleration.',
          'Graph acceleration vs. net force: a straight line through the origin with **slope = 1 ÷ mass**.',
        ] },
      ],
      ixl: [X.pA2, X.pA3, X.pB4],
    },
  ],
  mnemonics: [
    ['Law 1 inertia, Law 2 F = ma, Law 3 action-reaction', 'Recalling which law is which.'],
    ['Draw the free-body diagram first', 'Every force problem, before writing any equation.'],
    ['It is the NET force that equals ma', 'Whenever more than one force acts.'],
    ['Balanced forces: no acceleration. Unbalanced forces: acceleration', 'Deciding whether an object speeds up, slows down or keeps a constant velocity.'],
    ['A on B, B on A', 'Finding a third-law partner: swap the two objects.'],
    ['Mass in kg, weight in N: F_grav = mg', 'Any time a problem gives mass but you need a force.'],
  ],
  summary: 'Forces are interactions between objects, and a free-body diagram shows all the forces on one object. If the forces balance, the object keeps its velocity, whether that is zero or not (first law). If they do not balance, the object accelerates in the direction of the net force at a rate of F_net ÷ m (second law). Every force is one half of an equal and opposite pair acting on two different objects (third law). Weight, the normal force, friction and tension are the forces students meet most often, and each one comes from a source that can be named.',
  visuals: [
    ['newt-balanced.png', 'A book at rest on a table: the two forces are the same length, so they balance.', 'F_net = 0, so a = 0'],
    ['newt-unbalanced.png', 'A pushed crate with friction: the applied force arrow is longer, so the crate accelerates to the right.', 'F_net = 30 N − 10 N = 20 N; a = F_net ÷ m'],
    ['newt-third.png', 'A truck and a car collide: the two forces are equal in size, opposite in direction, and act on different objects.', 'F (truck on car) = −F (car on truck)'],
    ['newt-terminal.png', 'A skydiver at terminal velocity: air resistance has grown to match the weight.', 'F_air = F_grav, so F_net = 0 and the speed is constant'],
  ],
  noIxl: 'Free-body diagrams, friction coefficients, static friction and terminal velocity have no matching IXL skill. Use the Physics Classroom Newton\'s Laws Concept Builders.',
  resources: [
    ["The Physics Classroom: Newton's Laws tutorial", 'https://www.physicsclassroom.com/class/newtlaws', 'Lessons 1 to 4 follow the order of these notes.'],
    ["Physics Classroom Concept Builders: Newton's Laws", 'https://www.physicsclassroom.com/Concept-Builders/Newtons-Laws', 'Free-body diagram and net-force practice.'],
    ['PhET: Forces and Motion: Basics', 'https://phet.colorado.edu/en/simulations/forces-and-motion-basics', 'Push crates with and without friction and watch net force and speed.'],
    ['OpenStax Physics (high school), chapter 4', 'https://openstax.org/details/books/physics', 'Reading and problems on forces and Newton\'s laws.'],
    ["Khan Academy: Forces and Newton's laws of motion", 'https://www.khanacademy.org/science/physics/forces-newtons-laws', 'Videos on each law, normal force and tension.'],
    ['IXL Physics, section F; Grade 8 section I', 'https://www.ixl.com/science/physics', 'Skill practice on the three laws.'],
  ],
  applications: [
    'Seat belts and headrests: your body keeps moving (or stays put) when the car does not.',
    'Rocket launches: exhaust pushed down, rocket pushed up.',
    'Elevators: why you feel heavier when the ride starts upward.',
    'Tire tread and road surface: friction sets how quickly a car can stop.',
    'Skydiving and parachutes: changing air resistance to change terminal velocity.',
  ],
  problems: [
    ['Foundational', 'Find the weight of a 75 kg astronaut on Earth.', 'F_grav = mg = (75)(9.8) = 735 N.'],
    ['Foundational', 'A net force of 12 N acts on a 3.0 kg cart. Find the acceleration.', 'a = F_net ÷ m = 12 ÷ 3.0 = 4.0 m/s².'],
    ['Foundational', 'A hockey puck slides across frictionless ice at 6 m/s. What net force keeps it moving, and what is its speed 3 s later?', 'No net force is needed. With F_net = 0 it stays at 6 m/s.'],
    ['Core', 'A 1200 kg car speeds up from rest to 20 m/s in 8.0 s. Find the net force.', 'a = 20 ÷ 8.0 = 2.5 m/s². F_net = (1200)(2.5) = 3000 N.'],
    ['Core', 'A 20 kg sled is pulled horizontally with 90 N. Friction is 40 N. Find the acceleration.', 'F_net = 90 − 40 = 50 N. a = 50 ÷ 20 = 2.5 m/s².'],
    ['Core', 'A 4.0 kg book slides across a table with μ = 0.25. Find the friction force and the book\'s acceleration.', 'F_norm = (4.0)(9.8) = 39.2 N. F_frict = (0.25)(39.2) = 9.8 N. a = 9.8 ÷ 4.0 = 2.45 m/s², opposite to the motion.'],
    ['Core', 'A person pushes on a wall with 150 N. Name the third-law partner force and give its size.', 'The wall pushes on the person with 150 N in the opposite direction.'],
    ['Challenge', 'A 70 kg person stands on a scale in an elevator that accelerates downward at 1.5 m/s². What does the scale read?', 'F_grav − F_norm = ma. F_norm = m(g − a) = 70(9.8 − 1.5) = 581 N.'],
    ['Challenge', 'An 80 kg skydiver falls with 500 N of air resistance. Find the acceleration at that moment, and the air resistance at terminal velocity.', 'F_grav = 784 N. F_net = 784 − 500 = 284 N down. a = 284 ÷ 80 = 3.55 m/s² down. At terminal velocity F_air = 784 N.'],
  ],
  quiz: [
    { q: 'A box slides across a floor at a constant velocity while being pushed. What is true about the forces on it?', c: ['The push is greater than friction', 'The push equals friction, so the net force is zero', 'Friction is greater than the push', 'There is a net force in the direction of motion'], a: 1, why: 'Constant velocity means zero acceleration, so the net force is zero and the push exactly balances friction.', trap: 'Believing a net force is needed to keep something moving.' },
    { q: 'A large truck collides head-on with a small car. Compared with the force the truck exerts on the car, the force the car exerts on the truck is', c: ['smaller', 'the same size', 'larger', 'zero, because the car is lighter'], a: 1, why: 'Third-law forces are always equal in size. The car is damaged more because its smaller mass gives it a larger acceleration.', trap: 'Assuming the bigger or faster object pushes harder.' },
    { q: 'A book rests on a table. Which force is the third-law partner of the Earth\'s gravitational pull on the book?', c: ['The table pushing up on the book', 'The book pushing down on the table', 'The book pulling up on the Earth', 'The floor pushing up on the table'], a: 2, why: 'Swap the objects: "Earth pulls book" pairs with "book pulls Earth". The normal force is a different kind of force acting on the same object.', trap: 'Calling weight and normal force an action-reaction pair.' },
    { q: 'A hockey puck is given a push on frictionless ice and then released. What happens next?', c: ['It slows down and stops', 'It moves at constant velocity', 'It speeds up', 'It stops as soon as the push ends'], a: 1, why: 'With no net force, the puck keeps the velocity it had when the push ended (first law).', trap: 'Thinking objects naturally come to rest.' },
    { q: 'An astronaut travels from the Earth to the Moon. What happens to her mass and her weight?', c: ['Both decrease', 'Mass stays the same; weight decreases', 'Mass decreases; weight stays the same', 'Both stay the same'], a: 1, why: 'Mass is the amount of matter and does not change. Weight is the pull of gravity, which is weaker on the Moon.', trap: 'Using mass and weight as the same thing.' },
    { q: 'You stand on a scale in an elevator that is moving upward at constant speed. The scale reads', c: ['more than your normal weight', 'less than your normal weight', 'your normal weight', 'zero'], a: 2, why: 'Constant speed means zero acceleration, so the normal force equals your weight. The reading changes only while the elevator accelerates.', trap: 'Linking the scale reading to the direction of motion and not to the acceleration.' },
    { q: 'You push horizontally on a heavy crate with 20 N and it does not move. How large is the friction force on the crate?', c: ['0 N', 'Less than 20 N', 'Exactly 20 N', 'More than 20 N'], a: 2, why: 'The crate is not accelerating, so the forces balance. Static friction matches the push, up to its maximum.', trap: 'Thinking friction must be larger than the push to hold the crate still.' },
    { q: 'The net force on a cart is doubled and its mass is also doubled. Its acceleration', c: ['doubles', 'is cut in half', 'stays the same', 'becomes four times larger'], a: 2, why: 'a = F_net ÷ m. Doubling the top and the bottom leaves the ratio unchanged.', trap: 'Tracking only one of the two changes.' },
    { q: 'A skydiver is falling at terminal velocity. What is the net force on her?', c: ['Equal to her weight, downward', 'Zero', 'Upward, because air resistance wins', 'It keeps increasing'], a: 1, why: 'Terminal velocity is a constant velocity, so the net force is zero: air resistance equals her weight.', trap: 'Thinking that falling means a net downward force.' },
    { q: 'A ball is thrown straight up. While it is rising (ignore air resistance), which forces act on it?', c: ['Gravity down and the throwing force up', 'Only the throwing force up', 'Only gravity, downward', 'No forces until it starts to fall'], a: 2, why: 'Once the ball leaves the hand, the hand no longer touches it. Gravity is the only force, and it slows the ball.', trap: 'Adding a "force of motion" in the direction the ball travels.' },
  ],
};
