module.exports = {
  num: 3, slug: '03-newtons-laws', title: "Newton's Laws", pacing: 'Weeks 8–11',
  subtitle: "11th Grade Physics | Semester 1, Unit 3 | Forces, free-body diagrams, Newton's three laws, friction",
  eq: 'What causes the motion of an object to change, and how can we predict that change?',
  ngss: [
    ['HS-PS2-1', "Analyze data to support the claim that Newton's second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration."],
    ['SEP: Analyzing and Interpreting Data; CCC: Cause and Effect', 'Use lab data (force, mass, acceleration) as evidence for a = Fnet ÷ m.'],
  ],
  objectives: [
    ['N1', 'Identify the forces acting on an object and draw a correct free-body diagram.'],
    ['N2', 'Distinguish mass from weight and calculate weight with Fgrav = m·g.'],
    ['N3', "Use Newton's first law to explain the motion of objects with balanced forces, at rest or at constant velocity."],
    ['N4', "Apply Newton's second law (a = Fnet ÷ m) to find acceleration, net force, or mass."],
    ['N5', "Identify action-reaction pairs and explain why they do not cancel (Newton's third law)."],
    ['N6', 'Calculate normal force and friction and use them in net-force problems.'],
    ['N7', "Analyze lab data to show that acceleration is proportional to net force and inversely proportional to mass."],
  ],
  concepts: [
    ['Force', 'A push or pull on an object from an interaction with another object. A vector, measured in newtons (N).'],
    ['Net force', 'The vector sum of all forces on one object. Only the net force determines acceleration.'],
    ['Inertia', 'The tendency of an object to resist changes in its motion. It depends only on mass.'],
    ['Mass / weight', 'Mass is the amount of matter (kg) and is the same everywhere. Weight is the force of gravity, Fgrav = m·g (N).'],
    ['Free-body diagram', 'A sketch of one object showing every force acting on it as a labeled arrow.'],
    ['Normal force', 'The support force a surface exerts on an object, perpendicular to the surface.'],
    ['Friction', 'A force that opposes sliding between surfaces: Ffrict = μ·Fnorm.'],
    ['Action-reaction pair', 'Two forces, equal in size and opposite in direction, that two objects exert on each other.'],
  ],
  sections: [
    { title: 'Forces and Free-Body Diagrams', group: 'core', rows: [
      ['What is a force, and what is net force?', [
        'A **force** is a push or pull on an object caused by an interaction with another object. It is a vector, measured in **newtons (N)**.',
        '**Net force (Fnet)** is the vector sum of all the forces on one object. Forces in the same direction add; forces in opposite directions subtract.',
        '**Balanced forces:** Fnet = 0. **Unbalanced forces:** Fnet ≠ 0, and the object accelerates.']],
      ['Which forces appear on free-body diagrams, and which object exerts each one?', [
        '**Fgrav** (weight): Earth pulls the object down.',
        '**Fnorm** (normal): a surface pushes on the object, perpendicular to the surface.',
        '**Ffrict** (friction): a surface pulls back against sliding.',
        '**Ftens** (tension): a rope or string pulls. **Fapp** (applied): a person or object pushes or pulls. **Fair**: air resistance.']],
      ['How do you draw a free-body diagram?', [
        'Draw the one object as a box or dot.',
        'Draw one arrow from the center for each force acting **on** that object, pointing the way the force acts.',
        'Label each arrow, and make longer arrows for larger forces.',
        'Leave out forces the object exerts on other things, and leave out velocity: it is not a force.']],
      ['How is mass different from weight?', [
        '**Mass** is the amount of matter in an object, in kilograms. It is the same everywhere.',
        '**Weight** is the force of gravity on the object: **Fgrav = m·g**, in newtons, with g = 9.8 N/kg on Earth.',
        '**Worked example:** A 50 kg student weighs 50 × 9.8 = **490 N** on Earth. On the Moon the mass is still 50 kg but the weight is smaller.']],
    ], ixl: [['Grade 8 I.5', 'Balanced and unbalanced forces'], ['Grade 8 KK.6', 'Abbreviate force, energy, and electricity units']] },
    { title: "Newton's First Law (Inertia)", group: 'core', rows: [
      ["What does Newton's first law say?", [
        'An object at rest stays at rest, and an object in motion stays in motion at constant velocity, **unless acted on by an unbalanced (net) force**.',
        '**Inertia** is the tendency to resist changes in motion. More mass means more inertia. Inertia does not depend on speed.']],
      ['Does a moving object need a force to keep it moving?', [
        '**No.** A force is needed only to change motion (speed up, slow down, or turn).',
        'Objects on Earth slow down because friction and air resistance are unbalanced forces, not because motion "runs out".']],
      ['If the forces on an object are balanced, what can it be doing?', [
        'Its acceleration is zero, so it is either **at rest** or **moving at constant velocity**.',
        'Example: a car cruising at a steady 25 m/s on a straight road has Fnet = 0. The engine\'s forward force equals friction plus air resistance.',
        'Example: seat belts. In a sudden stop, the passenger keeps moving forward until the belt supplies a force.']],
    ], ixl: [['Physics F.2', "Newton's first law of motion"]] },
    { title: "Newton's Second Law (Fnet = m·a)", group: 'core', rows: [
      ["What does Newton's second law say?", [
        '**a = Fnet ÷ m**, or **Fnet = m·a**. The acceleration is in the direction of the net force.',
        'Acceleration is **directly proportional** to net force (double the force, double the acceleration) and **inversely proportional** to mass (double the mass, half the acceleration).',
        'Unit: 1 N = 1 kg·m/s².']],
      ['A 5.0 kg box is pushed right with 20 N while 5.0 N of friction acts left. What is its acceleration?', [
        'Object: the box. Vertical forces (Fnorm and Fgrav) balance.',
        'Fnet = 20 − 5.0 = 15 N to the right.',
        'a = Fnet ÷ m = 15 ÷ 5.0 = **3.0 m/s² to the right**.',
        'Common error: using the 20 N applied force instead of the net force.']],
      ['A 60 kg person stands on a scale in an elevator accelerating upward at 2.0 m/s². What does the scale read?', [
        'Forces on the person: Fnorm up (the scale reading), Fgrav = 60 × 9.8 = 588 N down.',
        'Fnet = Fnorm − Fgrav = m·a, so Fnorm = 588 + (60 × 2.0) = **708 N**.',
        'Sense check: accelerating upward needs a net upward force, so the scale reads more than the 588 N weight. At constant velocity it reads exactly 588 N.']],
    ], ixl: [['Physics F.3', "Newton's second law of motion"], ['Grade 8 I.2', 'How does mass affect force and acceleration?'], ['Grade 8 I.3', "Calculate acceleration using Newton's second law of motion"]] },
    { title: "Newton's Third Law (Action-Reaction)", group: 'core', rows: [
      ["What does Newton's third law say?", [
        'When object A exerts a force on object B, object B exerts a force on A that is **equal in size and opposite in direction**.',
        'Forces always come in pairs. The two forces act on **different objects**, so they never cancel each other.']],
      ['A truck collides with a small car. Which one feels the larger force?', [
        '**Neither.** The force on the car from the truck equals the force on the truck from the car.',
        'The car is damaged more because it has less mass, so the same force gives it a much larger acceleration (a = F ÷ m).']],
      ['How do you identify an action-reaction pair?', [
        'Write the force as "A pushes (or pulls) B". The partner is "B pushes (or pulls) A".',
        'Example: Earth pulls the book down; the book pulls Earth up.',
        'The normal force and gravity on a resting book are equal and opposite, but they are **not** a third-law pair: both act on the same object (the book).']],
    ], ixl: [['Physics F.1', "Newton's laws of motion"], ['Grade 8 I.4', "Predict forces using Newton's third law of motion"], ['Grade 8 I.6', "Newton's laws of motion"]] },
    { title: 'Normal Force, Friction, and Air Resistance', group: 'core', rows: [
      ['Which object exerts the normal force, and is it always equal to the weight?', [
        'The **surface** exerts the normal force on the object, perpendicular to the surface.',
        'It equals the weight only on a level surface with no other vertical forces and no vertical acceleration. On a ramp, in an accelerating elevator, or when someone pushes down, it is different.']],
      ['How do you calculate friction?', [
        '**Ffrict = μ·Fnorm**, where μ (mu) is the coefficient of friction for the two surfaces.',
        '**Static friction** holds an object still, up to a maximum value. **Kinetic friction** acts while it slides and is usually smaller.',
        '**Worked example:** A 10 kg crate is pulled with 50 N across a level floor with μ = 0.30. Fnorm = 10 × 9.8 = 98 N. Ffrict = 0.30 × 98 = 29.4 N. Fnet = 50 − 29.4 = 20.6 N. a = 20.6 ÷ 10 = **2.06 m/s²**.']],
      ['What is terminal velocity?', [
        'As a falling object speeds up, air resistance grows. When **Fair = Fgrav**, the net force is zero.',
        'The object stops accelerating and falls at a constant speed called **terminal velocity**.']],
    ], ixlNote: 'No IXL Physics skill covers friction, normal force, or free-body diagrams. Use The Physics Classroom Concept Builders (Newton\'s Laws: free-body diagrams, net force, friction).' },
    { title: 'Labs and Measurement', group: 'lab', rows: [
      ['In the cart-and-hanging-mass lab, what are the variables?', [
        '**Part 1:** independent variable = net force (the hanging weight, F = m·g); dependent variable = acceleration of the cart; controlled = total mass of the system.',
        '**Part 2:** independent variable = mass of the cart; dependent variable = acceleration; controlled = net force.',
        'Measure acceleration with a motion sensor, photogates, or a = 2d ÷ t² from rest.']],
      ['What should the graphs look like if Newton\'s second law is correct?', [
        'Acceleration vs. net force (mass constant): a **straight line through the origin**. Its slope is 1 ÷ mass.',
        'Acceleration vs. mass (force constant): a **curve that falls** as mass increases (inverse relationship).',
        'This data is the evidence that standard HS-PS2-1 asks for.']],
    ], ixl: [['Physics A.2', 'Identify independent and dependent variables'], ['Physics A.3', 'Identify the experimental question'], ['Physics B.4', 'Calculations with significant figures']] },
  ],
  tricks: [
    ['Fnet = m·a: always find the net force first, then divide by mass.', 'Every second-law calculation.'],
    ['First law = law of inertia; no net force, no change in motion.', 'Questions about objects at rest or at constant velocity.'],
    ['Third-law pairs: "A on B" and "B on A". Same size, opposite direction, different objects.', 'Checking whether two forces are an action-reaction pair.'],
    ['Weight = m·g. Mass never changes with location; weight does.', 'Mass versus weight questions.'],
    ['Constant velocity means balanced forces (Fnet = 0).', 'Finding an unknown force, such as friction, on a steadily moving object.'],
  ],
  summary: "Forces are interactions between objects, and the net force on an object decides what its motion does next. With zero net force an object keeps doing what it was doing: staying at rest or moving at constant velocity (first law). With a net force it accelerates in the direction of that force by a = Fnet ÷ m (second law). Forces always come in equal and opposite pairs acting on two different objects (third law). A free-body diagram is the tool that turns any situation into a net-force calculation.",
  visuals: [
    ['n-bal.png', 'Book at rest on a table: the two forces are equal and opposite, so the net force is zero.', 'Balanced forces: a = 0 (at rest or constant velocity)'],
    ['n-unbal.png', 'A 5.0 kg box pushed right with 20 N against 5 N of friction.', 'Fnet = 15 N right; a = Fnet ÷ m = 3.0 m/s²'],
    ['n-third.png', 'Truck and car in a collision: each exerts the same size force on the other.', 'F (truck on car) = F (car on truck), opposite directions'],
    ['n-term.png', 'Skydiver at terminal velocity: air resistance has grown to equal the weight.', 'Fair = Fgrav, so Fnet = 0 and speed is constant'],
  ],
  noIxl: 'Free-body diagrams, normal force, friction, tension, and terminal velocity.',
  resources: [
    ["The Physics Classroom: Newton's Laws tutorial", 'https://www.physicsclassroom.com/class/newtlaws', 'Clear lessons on each law, free-body diagrams, and net force.'],
    ['The Physics Classroom: Concept Builders', 'https://www.physicsclassroom.com/Concept-Builders', 'Practice on free-body diagrams, balanced versus unbalanced forces, and action-reaction pairs.'],
    ['PhET: Forces and Motion: Basics', 'https://phet.colorado.edu/en/simulations/forces-and-motion-basics', 'Tug-of-war, pushing crates, and friction with live force arrows.'],
    ['Khan Academy: High school physics', 'https://www.khanacademy.org/science/highschool-physics', 'Video lessons and practice on forces and Newton\'s laws.'],
    ['OpenStax Physics (free textbook)', 'https://openstax.org/details/books/physics', 'Chapter 4 covers forces and Newton\'s laws of motion.'],
    ['IXL Physics', 'https://www.ixl.com/science/physics', 'Skills F.1–F.3; aim for SmartScore 80+.'],
  ],
  practice: [
    ['What is the weight of a 70 kg person on Earth? On the Moon, where g = 1.6 N/kg? What is the person\'s mass on the Moon?', 'Earth: 70 × 9.8 = 686 N. Moon: 70 × 1.6 = 112 N. Mass is still 70 kg.'],
    ['A net force of 3600 N acts on a 1200 kg car starting from rest. Find the acceleration and the speed after 5.0 s.', 'a = 3600 ÷ 1200 = 3.0 m/s². v = 3.0 × 5.0 = 15 m/s.'],
    ['An 8.0 kg box is pushed with 40 N across a floor that exerts 16 N of friction. Find its acceleration.', 'Fnet = 40 − 16 = 24 N. a = 24 ÷ 8.0 = 3.0 m/s².'],
    ['A 20 kg sled is pulled horizontally at constant velocity with a 60 N force. Find the friction force and the coefficient of friction.', 'Constant velocity means Fnet = 0, so friction = 60 N. Fnorm = 20 × 9.8 = 196 N. μ = 60 ÷ 196 = 0.31.'],
    ['A 50 kg person stands on a scale in an elevator accelerating downward at 1.5 m/s². What does the scale read?', 'Fgrav − Fnorm = m·a, so Fnorm = 50 × (9.8 − 1.5) = 415 N.'],
    ['On frictionless ice, a 50 kg skater pushes a 75 kg skater with a force of 150 N. What force acts on the 50 kg skater, and what is each skater\'s acceleration?', '150 N in the opposite direction (third law). 50 kg skater: 150 ÷ 50 = 3.0 m/s². 75 kg skater: 150 ÷ 75 = 2.0 m/s².'],
  ],
  realWorld: [
    'Seat belts and headrests: inertia keeps your body moving (or keeps it still) when the car changes speed.',
    'Rocket launches: the engine pushes exhaust gas down and the gas pushes the rocket up (third law).',
    'Anti-lock brakes and tire tread: engineers manage friction between tire and road.',
    'Elevators and amusement rides: why you feel heavier or lighter when accelerating up or down.',
    'Skydiving and parachutes: increasing air resistance lowers terminal velocity.',
  ],
  quiz: [
    { q: 'A hockey puck slides across frictionless ice at constant velocity. What is the net force on the puck?', c: ['Zero', 'A constant force in the direction of motion', 'A force that slowly decreases', 'Equal to the puck\'s weight'], trap: 'Students believe motion requires a force in the direction of motion.', why: 'Constant velocity means zero acceleration, and by the second law that means zero net force. A force is needed only to change motion.' },
    { q: 'A large truck collides head-on with a small car. Compared with the force the truck exerts on the car, the force the car exerts on the truck is:', c: ['The same size', 'Smaller', 'Larger', 'Zero, because the car is too small'], trap: 'The car is damaged more, so students assume it felt a bigger force.', why: 'Third-law forces are always equal in size. The car has less mass, so the same force gives it a much larger acceleration.' },
    { q: 'A book rests on a table. Earth pulls down on the book with gravity. What is the reaction force in this action-reaction pair?', c: ['The book pulls up on Earth', 'The table pushes up on the book', 'The book pushes down on the table', 'There is no reaction because nothing moves'], trap: 'The normal force is equal and opposite to the weight, so it looks like the partner.', why: 'A third-law pair swaps the two objects: Earth pulls book, so book pulls Earth. The normal force acts on the same object (the book), so it cannot be the reaction.' },
    { q: 'A person stands on a scale in an elevator moving upward at constant speed. The scale reads:', c: ['Exactly their normal weight', 'More than their normal weight', 'Less than their normal weight', 'Zero'], trap: 'Students link "moving up" with "feeling heavier".', why: 'Constant speed means zero acceleration and zero net force, so the normal force equals the weight. The reading changes only while the elevator accelerates.' },
    { q: 'An astronaut travels from Earth to the Moon. What happens to the astronaut\'s mass and weight?', c: ['Mass stays the same; weight decreases', 'Both decrease', 'Mass decreases; weight stays the same', 'Both stay the same'], trap: 'Mass and weight are used as the same word in everyday speech.', why: 'Mass is the amount of matter and does not change with location. Weight is m·g, and g is smaller on the Moon.' },
    { q: 'You push a box across a floor at constant velocity with a horizontal force of 30 N. The friction force on the box is:', c: ['30 N', 'Less than 30 N', 'More than 30 N', 'Zero'], trap: 'Students think the push must be bigger than friction for the box to keep moving.', why: 'Constant velocity means the forces are balanced. Friction must equal the 30 N push. A larger push would make the box speed up.' },
    { q: 'A ball is thrown straight up. Just after it leaves the hand and is still rising, which forces act on it? (Ignore air resistance.)', c: ['Gravity only', 'Gravity and an upward force from the throw', 'An upward force only', 'No forces until it starts to fall'], trap: 'Students draw an upward "force of the throw" because the ball is moving up.', why: 'The hand stops pushing when contact ends. The ball rises because of the velocity it already has; gravity alone acts, slowing it down.' },
    { q: 'The net force on an object is doubled and its mass is also doubled. Its acceleration:', c: ['Stays the same', 'Doubles', 'Is cut in half', 'Becomes four times as large'], trap: 'Students apply only one of the two changes.', why: 'a = Fnet ÷ m. Doubling both gives (2F) ÷ (2m) = F ÷ m, so the acceleration is unchanged.' },
    { q: 'A 5.0 kg box is pushed to the right with 20 N while 5.0 N of friction acts to the left. What is its acceleration?', c: ['3.0 m/s²', '4.0 m/s²', '5.0 m/s²', '1.0 m/s²'], trap: 'Students use the applied force (20 N) instead of the net force.', why: 'Fnet = 20 − 5.0 = 15 N. a = Fnet ÷ m = 15 ÷ 5.0 = 3.0 m/s².' },
    { q: 'A spacecraft is drifting in deep space, far from any star or planet, with its engines off. It will:', c: ['Keep moving at constant velocity', 'Gradually slow down and stop', 'Stop immediately', 'Speed up'], trap: 'On Earth, moving things always seem to slow down "naturally".', why: 'With no net force the velocity cannot change (first law). Objects on Earth slow down because of friction and air resistance.' },
  ],
};
