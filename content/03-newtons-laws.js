// Unit 3: Newton's Laws.
module.exports = {
  num: 3,
  slug: "03-newtons-laws",
  key: "newtons-laws",
  title: "Newton's Laws",
  subtitle: "Physics (Grade 11) | Semester 1, Unit 3 | Forces and the laws of motion",
  weeks: "Weeks 8–11",
  ngss: ["HS-PS2-1", "SEP: Analyzing and Interpreting Data", "SEP: Planning and Carrying Out Investigations", "CCC: Cause and Effect"],
  essentialQuestion: "How do the forces on an object determine how its motion changes?",
  targets: [
    "I can identify the forces on an object and draw a free-body diagram.",
    "I can use Newton's first law to explain why an object stays at rest or keeps a constant velocity.",
    "I can use F_net = ma to solve for net force, mass, or acceleration.",
    "I can tell mass from weight and calculate weight, normal force, and friction.",
    "I can identify Newton's third-law force pairs and explain why they do not cancel.",
    "I can analyze lab data to support the claim that acceleration is proportional to net force and inversely proportional to mass (HS-PS2-1).",
  ],
  concepts: [
    ["Force and net force", "A force is a push or pull from an interaction between two objects, measured in newtons. Net force is the vector sum of all forces on one object."],
    ["Free-body diagram", "A dot for the object with one arrow for each force acting on it, sized to the force."],
    ["Newton's first law (inertia)", "With zero net force, an object at rest stays at rest and a moving object keeps a constant velocity."],
    ["Newton's second law", "a = F_net / m. Acceleration is in the direction of the net force."],
    ["Mass vs. weight", "Mass (kg) is the amount of matter and inertia. Weight (N) is the force of gravity, F_grav = mg."],
    ["Normal force and friction", "Contact forces from a surface: perpendicular (normal) and parallel (friction, F_frict = μF_norm)."],
    ["Newton's third law", "Forces come in pairs: equal in size, opposite in direction, acting on two different objects."],
  ],
  sections: [
    {
      title: "Forces and Free-Body Diagrams",
      rows: [
        {
          cue: "What is a force, and what unit measures it?",
          notes: [
            "A **force** is a push or pull that comes from an **interaction between two objects**. Unit: the **newton (N)**, where 1 N = 1 kg·m/s².",
            "Every force has an object that exerts it. If you cannot name what is pushing or pulling, it is not a force.",
          ],
        },
        {
          cue: "Which forces appear most often on a free-body diagram?",
          notes: [
            "**F_grav** (weight): Earth pulls down. **F_norm** (normal): a surface pushes perpendicular to itself.",
            "**F_frict** (friction): a surface pushes parallel to itself, against sliding. **F_tens** (tension): a rope pulls along its length.",
            "**F_app** (applied): a person or object pushes or pulls. **F_air** (air resistance): air pushes against the motion.",
          ],
        },
        {
          cue: "How do you draw a free-body diagram and find the net force?",
          notes: [
            "Draw a dot for the object. Draw one arrow for each force **on** that object, starting at the dot, longer for bigger forces. Label each arrow.",
            "Do not draw velocity, 'force of motion', or forces the object exerts on other things.",
            "**Net force** = vector sum. Forces in the same direction add, and forces in opposite directions subtract.",
            "Worked example: 40 N right and 10 N left give F_net = **30 N right**.",
          ],
        },
      ],
      ixl: [["Grade 8 I.5", "Balanced and unbalanced forces"]],
      ixlNote: "No IXL Physics skill covers drawing free-body diagrams. Use The Physics Classroom Concept Builders (Newton's Laws set).",
    },
    {
      title: "Newton's First Law (Inertia)",
      rows: [
        {
          cue: "What does Newton's first law say?",
          notes: [
            "An object at rest stays at rest, and an object in motion stays in motion at **constant velocity** (same speed, straight line), **unless a net force acts on it**.",
            "Forces do not keep things moving. Forces **change** motion.",
          ],
        },
        {
          cue: "Does an object moving at constant velocity need a net force to keep going?",
          notes: [
            "**No.** Constant velocity means a = 0, so F_net = 0. The forces are **balanced**.",
            "Balanced forces fit two situations: at rest, or moving at constant velocity.",
            "Worked example: you push a crate across the floor at constant velocity with 50 N. Friction must also be **50 N**, so the net force is zero.",
            "Things slow down in everyday life because of friction and air resistance, not because the motion 'runs out'.",
          ],
        },
        {
          cue: "What is inertia, and what measures it?",
          notes: [
            "**Inertia** is an object's resistance to changes in its motion. **Mass** measures inertia.",
            "Inertia is a property, **not a force**. Nothing pushes you forward when a bus brakes: your body simply keeps moving while the bus slows.",
          ],
        },
      ],
      ixl: [["Physics F.2", "Newton's first law of motion"]],
    },
    {
      title: "Newton's Second Law",
      rows: [
        {
          cue: "What is Newton's second law as an equation?",
          notes: [
            "**a = F_net / m**, usually written **F_net = ma**. The acceleration points the same way as the net force.",
            "Use the **net** force, not just one of the forces.",
            "Double the net force: acceleration doubles. Double the mass: acceleration is cut in half.",
          ],
        },
        {
          cue: "A 5.0 kg box is pushed with 40 N against 10 N of friction. What is its acceleration?",
          notes: [
            "Object: the box. Horizontal forces: F_app = 40 N forward, F_frict = 10 N backward.",
            "F_net = 40 − 10 = 30 N forward.",
            "a = F_net / m = 30 ÷ 5.0 = **6.0 m/s² forward**.",
            "Sense check: using 40 N alone would give 8.0 m/s², which ignores friction.",
          ],
        },
        {
          cue: "What net force takes a 1200 kg car from rest to 20 m/s in 8.0 s?",
          notes: [
            "First find acceleration from kinematics: a = (20 − 0) ÷ 8.0 = 2.5 m/s².",
            "F_net = ma = (1200)(2.5) = **3000 N** in the direction of motion.",
            "Many problems link kinematics and forces through acceleration this way.",
          ],
        },
      ],
      ixl: [
        ["Physics F.3", "Newton's second law of motion"],
        ["Grade 8 I.2", "How does mass affect force and acceleration?"],
        ["Grade 8 I.3", "Calculate acceleration using Newton’s second law of motion"],
      ],
    },
    {
      title: "Mass, Weight, Normal Force, and Friction",
      rows: [
        {
          cue: "What is the difference between mass and weight?",
          notes: [
            "**Mass** is the amount of matter (kg). It is the same everywhere.",
            "**Weight** is the force of gravity on the object: **F_grav = mg** (N). It changes with location.",
            "Worked example: a 60 kg person weighs (60)(9.8) = **588 N** on Earth. On the Moon (g = 1.6 m/s²) the weight is **96 N**, and the mass is still 60 kg.",
          ],
        },
        {
          cue: "Which object exerts the normal force, and is it always equal to the weight?",
          notes: [
            "The **surface** exerts the normal force, perpendicular to the surface.",
            "It equals the weight only when the object sits on a level surface with no other vertical forces and no vertical acceleration.",
            "Worked example: a 60 kg person stands on a scale in an elevator accelerating upward at 2.0 m/s². F_norm − mg = ma, so F_norm = 60(9.8 + 2.0) = **708 N**.",
            "At constant speed (up or down), a = 0 and the scale reads the normal 588 N.",
          ],
        },
        {
          cue: "How do you calculate friction?",
          notes: [
            "**F_frict = μF_norm**, where μ (the coefficient of friction) depends on the two surfaces.",
            "**Static friction** holds an object still, up to a maximum. **Kinetic friction** acts while it slides and is usually smaller.",
            "Worked example: a 10 kg crate slides on a level floor with μ = 0.30. F_norm = mg = 98 N, so F_frict = (0.30)(98) = **29 N**.",
          ],
        },
      ],
      ixl: [["Grade 8 I (New!)", "How does mass affect gravitational force?"]],
    },
    {
      title: "Newton's Third Law",
      rows: [
        {
          cue: "What does Newton's third law say about forces between two objects?",
          notes: [
            "If object A pushes on object B, then B pushes on A with a force that is **equal in size and opposite in direction**.",
            "The two forces are the same type, happen at the same time, and act on **different objects**.",
            "Name the pair by swapping the objects: 'foot pushes ball' pairs with 'ball pushes foot'.",
          ],
        },
        {
          cue: "In a collision between a truck and a small car, which one feels the larger force?",
          notes: [
            "**Neither. The forces are equal in size.**",
            "The car is damaged more because it has less mass, so the same force gives it a much larger acceleration (a = F / m).",
          ],
        },
        {
          cue: "Why don't third-law force pairs cancel each other?",
          notes: [
            "Forces cancel only when they act on the **same object**. Third-law pairs act on two different objects.",
            "For a book on a table, weight and normal force are equal and opposite, but they are **not** a third-law pair: both act on the book.",
            "The partner of the book's weight (Earth pulls book down) is the book pulling Earth up.",
          ],
        },
      ],
      ixl: [
        ["Physics F.1", "Newton's laws of motion"],
        ["Grade 8 I.4", "Predict forces using Newton’s third law of motion"],
        ["Grade 8 I.6", "Newton's laws of motion"],
      ],
    },
    {
      title: "Labs and Measurement",
      rows: [
        {
          cue: "In the cart-and-hanging-mass lab, what are the variables when testing force and acceleration?",
          notes: [
            "**Independent:** net force (the weight of the hanging mass). **Dependent:** the cart's acceleration.",
            "**Controlled:** the total mass of the system. Move masses from the cart to the hanger so the total stays the same.",
            "Find acceleration from the slope of a velocity-time graph (motion sensor or photogates).",
          ],
        },
        {
          cue: "What should graphs of the lab data look like if Newton's second law is correct?",
          notes: [
            "**Acceleration vs. net force** (constant mass): a straight line through the origin. Its slope is 1 / m.",
            "**Acceleration vs. mass** (constant force): a curve that falls as mass rises (inverse relationship).",
            "This is the evidence for NGSS HS-PS2-1: use your data to support the claim a = F_net / m.",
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
    ["An object in motion stays in motion", "First-law questions. Ask whether the net force is zero before saying anything slows down."],
    ["F_net = ma (net, not just one force)", "Every second-law calculation. Find the net force first."],
    ["Draw the free-body diagram first", "Any force problem. Only forces ON the object, each with a named source."],
    ["Weight is mg; mass is not weight", "Converting between kilograms and newtons."],
    ["Third law: A on B, B on A", "Naming force pairs. Swap the two objects in the sentence."],
  ],
  summary:
    "Forces are interactions between two objects, and they change motion instead of maintaining it. With zero net force, velocity stays constant (first law), which covers both rest and steady motion. A net force causes acceleration in its own direction, with a = F_net / m (second law). Weight is the force of gravity, mg, and is different from mass. Surfaces push back with a normal force and resist sliding with friction. Forces always come in equal and opposite pairs on two different objects (third law), so a pair never cancels on a single object. A free-body diagram is the starting tool for every force problem.",
  visuals: [
    ["fbd_balanced.png", "Balanced forces", "A book at rest on a table: the normal force and the weight are equal, so the net force is zero.", "F_net = 0, so a = 0"],
    ["fbd_unbalanced.png", "Unbalanced forces", "A pushed box: the applied force is larger than friction, so the box accelerates to the right.", "a = F_net / m"],
    ["thirdlaw.png", "Third-law pair", "The truck and the car push on each other with equal forces in opposite directions.", "F (A on B) = −F (B on A)"],
    ["avsF.png", "Second-law graphs", "For a fixed mass, acceleration is proportional to net force. For a fixed force, more mass means less acceleration.", "a = F_net / m"],
  ],
  quiz: [
    {
      q: "A hockey puck slides across frictionless ice at constant velocity. What is the net force on the puck?",
      choices: ["Zero", "A constant force in the direction of motion", "A force that slowly decreases", "A force equal to the puck's weight, forward"],
      why: "Constant velocity means zero acceleration, so the net force is zero. No force is needed to keep an object moving.",
      trap: "The idea that motion requires a force in the direction of motion.",
    },
    {
      q: "You throw a ball straight up. After it leaves your hand and while it is still rising, which forces act on it? (Ignore air resistance.)",
      choices: ["Only gravity, downward", "Gravity downward and the force of the throw upward", "Only the force of the throw, upward", "No forces until it starts to fall"],
      why: "Your hand stops pushing when the ball leaves it. The ball keeps rising because of inertia, while gravity slows it down.",
      trap: "Believing the throw's force travels with the ball.",
    },
    {
      q: "A large truck collides head-on with a small car. During the collision, how do the forces compare?",
      choices: ["The forces on the truck and the car are equal in size", "The truck exerts a larger force on the car", "The car exerts a larger force on the truck", "Only the truck exerts a force"],
      why: "Newton's third law: the two forces are equal and opposite. The car has less mass, so the same force gives it a larger acceleration.",
      trap: "Thinking the bigger or faster object pushes harder.",
    },
    {
      q: "A book rests on a table. Earth pulls down on the book. What is the third-law partner of that force?",
      choices: ["The book pulls up on Earth", "The table pushes up on the book", "The book pushes down on the table", "The table pushes down on the floor"],
      why: "Swap the objects: 'Earth pulls book' pairs with 'book pulls Earth'. The normal force also acts on the book, so it cannot be the partner.",
      trap: "Picking any equal and opposite force, even though both act on the same object.",
    },
    {
      q: "You stand on a scale in an elevator that is moving upward at constant speed. What does the scale read?",
      choices: ["Your normal weight", "More than your weight", "Less than your weight", "Zero"],
      why: "Constant speed means zero acceleration and zero net force, so the normal force equals your weight. The reading changes only while the elevator accelerates.",
      trap: "Linking the scale reading to the direction of motion instead of the acceleration.",
    },
    {
      q: "A 5.0 kg box is pushed across a floor with 40 N while friction pushes back with 10 N. What is the box's acceleration?",
      choices: ["6.0 m/s²", "8.0 m/s²", "10 m/s²", "2.0 m/s²"],
      why: "F_net = 40 − 10 = 30 N. a = F_net / m = 30 ÷ 5.0 = 6.0 m/s².",
      trap: "Using the applied force alone (40 ÷ 5 = 8) where the net force is needed.",
    },
    {
      q: "An astronaut travels from Earth to the Moon. What happens to her mass and her weight?",
      choices: ["Mass stays the same; weight decreases", "Both decrease", "Mass decreases; weight stays the same", "Both stay the same"],
      why: "Mass is the amount of matter and does not depend on location. Weight is mg, and g is smaller on the Moon.",
      trap: "Treating mass and weight as the same thing.",
    },
    {
      q: "You push a crate across a rough floor at constant velocity with a horizontal force of 50 N. How large is the friction force on the crate?",
      choices: ["50 N", "Less than 50 N", "More than 50 N", "Zero"],
      why: "Constant velocity means the net force is zero, so friction exactly balances your 50 N push.",
      trap: "Thinking the push must be bigger than friction for the crate to keep moving.",
    },
    {
      q: "The same net force is applied to a cart, then to a second cart with twice the mass. How does the second cart's acceleration compare?",
      choices: ["It is half as large", "It is twice as large", "It is the same", "It is one-fourth as large"],
      why: "a = F_net / m. With the same force and double the mass, the acceleration is cut in half.",
      trap: "Reversing the relationship, or missing that it is inverse.",
    },
    {
      q: "A bus brakes suddenly and a standing passenger lurches forward. Why?",
      choices: ["The passenger's body keeps moving forward because of inertia", "A forward force pushes the passenger", "The brakes push the passenger forward", "Gravity pulls the passenger forward"],
      why: "The bus slows down but nothing slows the passenger's upper body, so it keeps its forward velocity (first law). No forward force acts.",
      trap: "Inventing a force to explain what inertia already explains.",
    },
  ],
  resources: [
    ["The Physics Classroom: Newton's Laws tutorial", "https://www.physicsclassroom.com/class/newtlaws", "Lessons on each law, free-body diagrams, and net force."],
    ["The Physics Classroom: Concept Builders", "https://www.physicsclassroom.com/Concept-Builders", "Self-checking practice. Use the Newton's Laws set."],
    ["PhET simulation: Forces and Motion: Basics", "https://phet.colorado.edu/en/simulations/forces-and-motion-basics", "Tug of war for net force, then push crates with and without friction."],
    ["OpenStax Physics (high school), Ch. 4", "https://openstax.org/details/books/physics", "Free textbook: Forces and Newton's Laws of Motion."],
    ["Khan Academy: High School Physics", "https://www.khanacademy.org/science/highschool-physics", "Video walk-throughs for forces and Newton's laws."],
    ["IXL Physics, section F", "https://www.ixl.com/science/physics", "Skill practice. Goal: SmartScore 80+."],
  ],
  practice: [
    ["Draw a free-body diagram for a sled pulled to the right at constant velocity across snow. How do the forces compare?", "Four forces: F_grav down, F_norm up, pull right, F_frict left. F_norm = F_grav and pull = F_frict, because the acceleration is zero."],
    ["A 2.0 kg cart has a net force of 9.0 N on it. What is its acceleration?", "a = 9.0 ÷ 2.0 = 4.5 m/s²."],
    ["What is the weight of a 75 kg person on Earth? On Mars, where g = 3.7 m/s²?", "Earth: 75 × 9.8 = 735 N. Mars: 75 × 3.7 = 278 N, about 280 N."],
    ["A 20 kg crate is pushed with 100 N across a level floor where μ = 0.25. Find the friction force and the acceleration.", "F_norm = 196 N. F_frict = 0.25 × 196 = 49 N. F_net = 51 N. a = 51 ÷ 20 = 2.6 m/s²."],
    ["A 50 kg student stands on a scale in an elevator accelerating downward at 1.5 m/s². What does the scale read?", "mg − F_norm = ma, so F_norm = 50(9.8 − 1.5) = 415 N."],
    ["A swimmer pushes backward on the pool wall. Name the third-law pair and explain why she moves forward.", "Swimmer pushes wall backward; wall pushes swimmer forward. The forward force acts on the swimmer, so she accelerates forward."],
  ],
  realworld: [
    "**Seat belts and headrests:** they supply the force that changes your motion when the car's motion changes (first law).",
    "**Rocket launches:** the engine pushes exhaust gas down, and the gas pushes the rocket up (third law).",
    "**Elevators and roller coasters:** feeling heavier or lighter is the normal force changing while you accelerate.",
    "**Tires and road safety:** friction between tire and road limits how fast a car can stop or turn, and it drops on wet roads.",
    "**Earthquake engineering:** a building's inertia resists the ground's sudden motion, which is why engineers add base isolators (a link to Semester 2).",
  ],
  labs: [
    "Cart and hanging mass (modified Atwood): acceleration vs. net force, then acceleration vs. mass (HS-PS2-1).",
    "Friction lab: pull blocks with a spring scale to compare surfaces and find μ.",
    "Third-law pairs with two force sensors or spring scales hooked together.",
  ],
};
