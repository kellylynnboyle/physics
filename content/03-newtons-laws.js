// Unit 3: Newton's Laws.
module.exports = {
  num: 3,
  slug: '03-newtons-laws',
  title: "Newton's Laws",
  subtitle: "Physics | Semester 1, Unit 3 | Forces, free-body diagrams, Newton's three laws, friction",
  weeks: 'Weeks 8–11',
  ngss: ['HS-PS2-1'],
  ngssNote:
    "HS-PS2-1: analyze data to support the claim that Newton's second law describes the relationship among net force, mass and acceleration. Practices: Analyzing and Interpreting Data; Planning and Carrying Out Investigations. Crosscutting concept: Cause and Effect.",
  essentialQuestion: 'How do forces change the motion of an object?',
  targets: [
    'I can draw a free-body diagram and find the net force.',
    'I can use the first law to explain why constant velocity means zero net force.',
    'I can use a = F_net ÷ m to solve for acceleration, force or mass.',
    'I can identify third-law force pairs and explain why they never cancel.',
    'I can calculate weight, normal force and friction in common situations.',
  ],
  concepts: [
    'Force, net force and free-body diagrams',
    'Mass vs weight (F_grav = mg)',
    'First law: inertia; constant velocity means balanced forces',
    'Second law: a = F_net ÷ m',
    'Third law: equal and opposite forces on two different objects',
    'Normal force, friction (F_frict = μF_norm), tension, air resistance and terminal velocity',
  ],
  sections: [
    {
      title: 'Forces and Free-Body Diagrams',
      rows: [
        {
          cue: 'What is a force, and what is net force?',
          notes: [
            'A **force** is a push or pull on an object. It is a vector measured in **newtons (N)**.',
            '**Net force (F_net)** is the vector sum of all forces on one object. Same direction: add. Opposite directions: subtract.',
          ],
        },
        {
          cue: 'Which forces can appear on a free-body diagram?',
          notes: [
            '**F_grav** (weight, straight down), **F_norm** (perpendicular to the surface), **F_frict** (along the surface, against sliding), **F_tens** (along a rope), **F_app** (a push or pull), **F_air** (against motion).',
            'Draw only forces acting **on** the object, each as an arrow from its center, sized to the force. There is no "force of motion".',
          ],
        },
        {
          cue: 'What is the difference between mass and weight?',
          notes: [
            '**Mass** = amount of matter, in kg. Same everywhere. **Weight** = force of gravity, **F_grav = mg**, in N. Changes with location.',
            'Worked: a 60 kg student on Earth weighs 60 × 9.8 = **588 N**. On the Moon the mass is still 60 kg but the weight is about one-sixth.',
          ],
        },
      ],
      ixl: [['Grade 8', 'I.5', 'Balanced and unbalanced forces']],
    },
    {
      title: "Newton's First Law (Inertia)",
      rows: [
        {
          cue: "What does Newton's first law say?",
          notes: ['An object at rest stays at rest and an object in motion keeps moving at **constant velocity** unless a **net force** acts on it.'],
        },
        {
          cue: 'Does an object need a force to keep moving?',
          notes: [
            '**No.** Forces change motion; they are not needed to keep it going. **Constant velocity means F_net = 0.**',
            'Worked: you push a box across the floor at constant speed with 40 N. Friction must be **40 N** the other way.',
          ],
        },
        {
          cue: 'What is inertia, and what measures it?',
          notes: ['**Inertia** is an object\'s resistance to changes in its motion. **Mass** measures it. Inertia is a property, not a force.'],
        },
      ],
      ixl: [['Physics', 'F.2', "Newton's first law of motion"]],
    },
    {
      title: "Newton's Second Law",
      rows: [
        {
          cue: "What does Newton's second law say?",
          notes: [
            '**a = F_net ÷ m** (or F_net = ma). Acceleration is in the direction of the net force. 1 N = 1 kg·m/s².',
            'Worked: a net force of 3600 N acts on a 1200 kg car. a = 3600 ÷ 1200 = **3.0 m/s²**.',
          ],
        },
        {
          cue: 'A 10 kg box is pushed with 50 N against 20 N of friction. What is its acceleration?',
          notes: [
            'Object: the box. Horizontal forces: 50 N forward, 20 N backward.',
            'F_net = 50 − 20 = **30 N forward**. a = 30 ÷ 10 = **3.0 m/s²**.',
            'Use the **net** force, never just the push.',
          ],
        },
        {
          cue: 'How does acceleration change if you double the force or double the mass?',
          notes: ['Double the net force: **double** the acceleration. Double the mass: **half** the acceleration. Double both: no change.'],
        },
        {
          cue: 'Why do all objects in free fall have the same acceleration?',
          notes: ['A heavier object has more gravity force but also more mass to accelerate: a = F_grav ÷ m = mg ÷ m = **g**. The mass cancels.'],
        },
      ],
      ixl: [
        ['Grade 8', 'I.2', 'How does mass affect force and acceleration?'],
        ['Grade 8', 'I.3', 'Calculate acceleration using Newton’s second law of motion'],
        ['Physics', 'F.3', "Newton's second law of motion"],
      ],
    },
    {
      title: "Newton's Third Law",
      rows: [
        {
          cue: "What does Newton's third law say?",
          notes: [
            'If object A pushes on object B, then B pushes on A with a force of **equal size** and **opposite direction**, at the same time.',
            'The two forces act on **different objects**, so they never cancel each other.',
          ],
        },
        {
          cue: 'A truck hits a small car. Which one feels the larger force?',
          notes: ['**Neither.** The forces are equal. The car has less mass, so the same force gives it a larger acceleration (a = F ÷ m) and more damage.'],
        },
        {
          cue: 'How do you name the partner of a force?',
          notes: [
            '**Swap the two objects.** "Earth pulls the ball down" pairs with "the ball pulls Earth up".',
            'A book\'s weight and the table\'s normal force on it are **not** a pair. Both act on the book and they are different kinds of force.',
          ],
        },
      ],
      ixl: [['Grade 8', 'I.4', 'Predict forces using Newton’s third law of motion'], ['Physics', 'F.1', "Newton's laws of motion"]],
    },
    {
      title: 'Normal Force, Friction and Applications',
      rows: [
        {
          cue: 'How do you find the friction force on a sliding object?',
          notes: [
            '**F_frict = μ × F_norm.** On a level floor with no other vertical forces, F_norm = mg.',
            'Worked: 20 kg crate, μ = 0.30, pushed with 100 N. F_norm = 20 × 9.8 = 196 N. F_frict = 0.30 × 196 = **58.8 N**. F_net = 100 − 58.8 = 41.2 N. a = 41.2 ÷ 20 = **2.1 m/s²**.',
          ],
        },
        {
          cue: 'What does a scale read in an elevator that is accelerating upward?',
          notes: [
            'The scale reads the normal force. Upward acceleration needs a net upward force: **F_norm − mg = ma**.',
            'Worked: 60 kg person, a = 2.0 m/s² up. F_norm = 60 × (9.8 + 2.0) = **708 N** (more than the 588 N weight).',
            'At constant speed, up or down, the scale reads the normal weight because F_net = 0.',
          ],
        },
        {
          cue: 'What is terminal velocity?',
          notes: ['The constant speed a falling object reaches when **air resistance equals weight**. F_net = 0, so the acceleration is 0 and the speed stops increasing.'],
        },
      ],
      ixl: [['Physics', 'F.1', "Newton's laws of motion"], ['Physics', 'F.3', "Newton's second law of motion"]],
      ixlNote: 'IXL Physics has no friction or free-body-diagram skill. Use The Physics Classroom Concept Builders "Free-Body Diagrams", "Recognizing Forces" and "Friction".',
    },
    {
      title: 'Labs and Measurement',
      rows: [
        {
          cue: 'In a cart-and-hanging-mass lab testing the second law, what are the variables?',
          notes: [
            'Test 1: **Independent:** net force (hanging weight). **Dependent:** acceleration. **Controlled:** total mass (move masses from cart to hanger).',
            'Test 2: **Independent:** total mass. **Dependent:** acceleration. **Controlled:** net force.',
            'A straight-line graph of acceleration vs net force supports **a = F_net ÷ m**. This is the HS-PS2-1 data task.',
          ],
        },
        {
          cue: 'What do two force sensors show when hooked together and pulled?',
          notes: ['The two readings are **equal in size and opposite in direction at every instant**, even when one person pulls harder or one cart is heavier. That is the third law.'],
        },
      ],
      ixl: [
        ['Physics', 'A.2', 'Identify independent and dependent variables'],
        ['Physics', 'A.3', 'Identify the experimental question'],
        ['Grade 8', 'KK.6', 'Abbreviate force, energy, and electricity units'],
      ],
    },
  ],
  tricks: [
    '**Constant velocity = balanced forces = F_net 0.**',
    '**F_net = ma: find the net force first.**',
    '**Third-law pairs: swap the objects. Equal size, opposite direction, different objects.**',
    '**Mass is matter (kg); weight is a force (N), F_grav = mg.**',
    '**Free-body diagram first, equation second.**',
  ],
  mnemonics: [
    ['Free-body diagram first', 'Use before any force calculation: one object, only the forces on it.'],
    ['Swap the objects', 'Use to name a third-law partner force.'],
    ['Constant velocity means F_net = 0', 'Use whenever a problem says "constant speed in a straight line" or "at rest".'],
    ['F_net = ma triangle (cover the one you want)', 'Use to rearrange for force, mass or acceleration.'],
  ],
  summary:
    "Forces change motion. The first law says that with no net force an object keeps its velocity, so constant velocity means balanced forces. The second law gives the size of the change: a = F_net ÷ m. The third law says forces come in equal and opposite pairs acting on two different objects. Solving a problem means choosing one object, drawing its free-body diagram, finding the net force and then applying the second law.",
  visuals: [
    { img: 'fbd-balanced.png', says: 'A book at rest on a table: the upward normal force equals the downward gravity force, so the net force is zero.', rule: 'F_net = 0, a = 0' },
    { img: 'fbd-unbalanced.png', says: 'A box pushed harder than friction resists: the longer applied arrow leaves a net force forward, so the box accelerates.', rule: 'a = F_net ÷ m' },
    { img: 'third-law.png', says: 'In a collision the truck pushes the car exactly as hard as the car pushes the truck, in opposite directions.', rule: 'F(A on B) = −F(B on A)' },
    { img: 'terminal.png', says: 'A skydiver at terminal velocity: air resistance has grown to equal weight, so the speed stays constant.', rule: 'F_air = F_grav, a = 0' },
  ],
  noIxl: 'Free-body diagrams, friction, tension, elevators and terminal velocity have no IXL Physics skill. Use The Physics Classroom Concept Builders in the "Newton\'s Laws" set.',
  resources: [
    ["The Physics Classroom: Newton's Laws tutorial", 'https://www.physicsclassroom.com/class/newtlaws', 'Lessons on each law, free-body diagrams and friction.'],
    ["The Physics Classroom Concept Builders: Newton's Laws", 'https://www.physicsclassroom.com/Concept-Builders/Newtons-Laws', 'Self-checking practice on free-body diagrams and net force.'],
    ['PhET simulation: Forces and Motion: Basics', 'https://phet.colorado.edu/en/simulations/forces-and-motion-basics', 'Push objects with and without friction and watch net force and acceleration.'],
    ['OpenStax High School Physics, chapter 4', 'https://openstax.org/details/books/physics', 'Reading and problems on forces and the three laws.'],
    ['Khan Academy: Forces and Newton\'s laws of motion', 'https://www.khanacademy.org/science/physics/forces-newtons-laws', 'Video explanations and practice.'],
  ],
  practice: [
    ['A net force of 15 N acts on a 3.0 kg cart. Find its acceleration.', 'a = 15 ÷ 3.0 = 5.0 m/s².'],
    ['What is the weight of a 75 kg person on Earth?', 'F_grav = 75 × 9.8 = 735 N.'],
    ['A 1500 kg car slows from 20 m/s to rest in 4.0 s. Find the acceleration and the net braking force.', 'a = (0 − 20) ÷ 4.0 = −5.0 m/s²; F_net = 1500 × 5.0 = 7500 N, opposite the motion.'],
    ['A 5.0 kg box is pulled along a level floor with 30 N. The coefficient of friction is 0.20. Find the acceleration.', 'F_norm = 49 N; F_frict = 0.20 × 49 = 9.8 N; F_net = 20.2 N; a = 20.2 ÷ 5.0 = 4.0 m/s².'],
    ['A 70 kg person stands on a scale in an elevator accelerating downward at 1.5 m/s². What does the scale read?', 'mg − F_norm = ma, so F_norm = 70 × (9.8 − 1.5) = 581 N.'],
  ],
  realWorld: [
    'Seat belts and headrests: the first law in a sudden stop or a rear-end collision.',
    'Rocket launches: exhaust pushed down, rocket pushed up (third law), and acceleration rising as fuel mass burns off (second law).',
    'Anti-lock brakes and tire tread: friction between tire and road sets the maximum braking force.',
    'Skydiving and parachutes: changing air resistance to change terminal velocity.',
  ],
  objectives: [
    ['N1', 'Draw free-body diagrams and determine net force; distinguish mass and weight.', 'Cues in section 1; quiz Q5, Q6; practice 2'],
    ['N2', 'Apply the first law: zero net force means constant velocity.', 'Cues in section 2; quiz Q1, Q4, Q8, Q10'],
    ['N3', 'Apply a = F_net ÷ m quantitatively and with proportional reasoning.', 'Cues in section 3; quiz Q7; practice 1, 3, 4; cart lab graph (HS-PS2-1)'],
    ['N4', 'Identify third-law pairs and compare forces in an interaction.', 'Cues in section 4; quiz Q2, Q3, Q9'],
    ['N5', 'Calculate normal force and friction and analyze elevators and terminal velocity.', 'Cues in section 5; practice 4, 5'],
  ],
  quiz: [
    {
      q: 'A hockey puck slides across frictionless ice at constant velocity. What is the net force on the puck?',
      choices: ['Zero', 'A constant force in the direction of motion', 'A force that slowly decreases', 'A force equal to its weight, forward'],
      why: 'Constant velocity means no acceleration, and no acceleration means zero net force. Nothing needs to push the puck to keep it going.',
      miss: 'Thinking motion needs a force to continue.',
    },
    {
      q: 'A large truck collides head-on with a small car. During the collision, how do the forces compare?',
      choices: [
        'The force on the car equals the force on the truck',
        'The truck exerts a larger force on the car',
        'The car exerts a larger force on the truck',
        'Only the truck exerts a force',
      ],
      why: 'Third law: the two forces are equal in size and opposite in direction. The car is damaged more because the same force acts on a much smaller mass.',
      miss: 'Thinking the bigger or faster object pushes harder.',
    },
    {
      q: 'A book rests on a table. Earth pulls down on the book. What is the third-law partner of that force?',
      choices: [
        'The book pulling up on Earth',
        'The table pushing up on the book',
        'The book pushing down on the table',
        'The floor pushing up on the table',
      ],
      why: 'Swap the objects: Earth pulls book, so book pulls Earth. The table\'s push on the book acts on the same object and is a different kind of force, so it is not the partner.',
      miss: 'Calling weight and normal force an action-reaction pair.',
    },
    {
      q: 'You push a box across the floor at constant velocity with a horizontal force of 40 N. How large is the friction force?',
      choices: ['40 N', 'Less than 40 N', 'More than 40 N', '0 N'],
      why: 'Constant velocity means the net force is zero, so friction exactly balances your 40 N push.',
      miss: 'Thinking the push must be bigger than friction for the box to keep moving.',
    },
    {
      q: 'A ball has been thrown straight up and is still rising. Ignoring air resistance, which forces act on it?',
      choices: [
        'Only gravity, downward',
        'Gravity down and the throwing force up',
        'Only the throwing force, upward',
        'No forces until it starts to fall',
      ],
      why: 'Once the ball leaves the hand, the hand no longer touches it and cannot push it. Gravity is the only force, and it is why the ball slows down.',
      miss: 'Believing a force must point in the direction of motion.',
    },
    {
      q: 'An astronaut travels from Earth to the Moon. What happens to the astronaut\'s mass and weight?',
      choices: [
        'Mass stays the same; weight decreases',
        'Both decrease',
        'Mass decreases; weight stays the same',
        'Both stay the same',
      ],
      why: 'Mass is the amount of matter and does not change. Weight is the pull of gravity (mg), and g is smaller on the Moon.',
      miss: 'Treating mass and weight as the same quantity.',
    },
    {
      q: 'The net force on a cart is doubled and the cart\'s mass is also doubled. What happens to its acceleration?',
      choices: ['It stays the same', 'It doubles', 'It is four times as large', 'It is half as large'],
      why: 'a = F_net ÷ m. Doubling the top and the bottom of the fraction leaves the acceleration unchanged.',
      miss: 'Changing only one variable in a proportional-reasoning question.',
    },
    {
      q: 'You stand on a scale in an elevator moving upward at constant speed. What does the scale read?',
      choices: ['Your normal weight', 'More than your weight', 'Less than your weight', 'Zero'],
      why: 'Constant speed means zero acceleration and zero net force, so the scale\'s push equals your weight. The reading changes only while the elevator accelerates.',
      miss: 'Linking the scale reading to the direction of motion instead of the acceleration.',
    },
    {
      q: 'A rope is tied to a wall and a student pulls it with 100 N. Then the wall is replaced by a second student who also pulls with 100 N. How does the rope tension compare?',
      choices: [
        '100 N in both cases',
        '100 N with the wall, 200 N with two students',
        '100 N with the wall, 0 N with two students',
        '200 N in both cases',
      ],
      why: 'The wall already pulled back with 100 N (third law). The second student does exactly what the wall did, so the tension is still 100 N.',
      miss: 'Adding the two pulls instead of seeing them as the two ends of one tension.',
    },
    {
      q: 'A skydiver is falling at terminal velocity. What is the net force on the skydiver?',
      choices: ['Zero', 'Equal to the weight, downward', 'Equal to the air resistance, upward', 'Twice the weight'],
      why: 'At terminal velocity the speed is constant, so the acceleration and the net force are zero. Air resistance up equals weight down.',
      miss: 'Thinking a falling object must have a net downward force.',
    },
  ],
};
