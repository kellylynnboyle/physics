// IXL skill catalogue used by the units.
// Codes and titles copied from the live IXL pages on 2026-12-11:
//   https://www.ixl.com/science/physics
//   https://www.ixl.com/math/precalculus   (section Y, Two-dimensional vectors)
//   https://www.ixl.com/science/grade-8
// Skills IXL lists as "New!" have no number yet, so n is null and the code prints as "(New)".
// g = practice-plan group: 0 lab and measurement basics, 1 vectors, 2 core topic.

const P = 'Physics', PC = 'Precalculus', G8 = 'Grade 8';
const k = (c, s, n, name, g) => ({ c, s, n, name, g });

module.exports = {
  // Physics
  pA2: k(P, 'A', 2, 'Identify independent and dependent variables', 0),
  pA3: k(P, 'A', 3, 'Identify the experimental question', 0),
  pB1: k(P, 'B', 1, 'Identify significant figures in measurements', 0),
  pB4: k(P, 'B', 4, 'Calculations with significant figures', 0),
  pC1: k(P, 'C', 1, 'Classify vectors and scalars', 1),
  pC2: k(P, 'C', 2, 'Decompose and compose two-dimensional vectors', 1),
  pC3: k(P, 'C', 3, 'Add and subtract two-dimensional vectors: component form', 1),
  pD1: k(P, 'D', 1, 'Distance and displacement in one dimension', 2),
  pD2: k(P, 'D', 2, 'Speed and velocity in one dimension', 2),
  pD3: k(P, 'D', 3, 'Acceleration in one dimension', 2),
  pD4: k(P, 'D', 4, 'Solve problems using kinematic equations', 2),
  pE1: k(P, 'E', 1, 'Solve projectile motion problems given components of velocity', 2),
  pE2: k(P, 'E', 2, 'Solve projectile motion problems given magnitude and direction of velocity', 2),
  pF1: k(P, 'F', 1, "Newton's laws of motion", 2),
  pF2: k(P, 'F', 2, "Newton's first law of motion", 2),
  pF3: k(P, 'F', 3, "Newton's second law of motion", 2),
  pGnew: k(P, 'G', null, 'Calculate linear momentum and impulse', 2),
  pG1: k(P, 'G', 1, 'Conservation of momentum', 2),
  pH1: k(P, 'H', 1, 'Calculate work', 2),
  pH2: k(P, 'H', 2, 'Conservation of mechanical energy', 2),
  pHnew: k(P, 'H', null, 'Calculate work from force-displacement graphs', 2),
  pK1: k(P, 'K', 1, "Hooke's law", 2),
  // Precalculus, section Y
  y1: k(PC, 'Y', 1, 'Find the magnitude of a vector', 1),
  y3: k(PC, 'Y', 3, 'Find the direction angle of a vector', 1),
  y4: k(PC, 'Y', 4, 'Find the component form of a vector from its magnitude and direction angle', 1),
  y7: k(PC, 'Y', 7, 'Add vectors', 1),
  y9: k(PC, 'Y', 9, 'Find the magnitude and direction of a vector sum', 1),
  // Grade 8 science
  h1: k(G8, 'H', 1, 'Calculate velocity from time and distance', 2),
  h2: k(G8, 'H', 2, 'Calculate distance from velocity and time', 2),
  h3: k(G8, 'H', 3, 'Calculate time from velocity and distance', 2),
  h4: k(G8, 'H', 4, 'Calculate velocity, distance, and time I', 2),
  h5: k(G8, 'H', 5, 'Calculate velocity, distance, and time II', 2),
  h6: k(G8, 'H', 6, 'Create a distance-time graph', 2),
  h7: k(G8, 'H', 7, 'Interpret distance-time graphs', 2),
  i1: k(G8, 'I', 1, 'Identify whether objects are accelerating', 2),
  i2: k(G8, 'I', 2, 'How does mass affect force and acceleration?', 2),
  i3: k(G8, 'I', 3, 'Calculate acceleration using Newton’s second law of motion', 2),
  i4: k(G8, 'I', 4, 'Predict forces using Newton’s third law of motion', 2),
  i5: k(G8, 'I', 5, 'Balanced and unbalanced forces', 2),
  i6: k(G8, 'I', 6, "Newton's laws of motion", 2),
  i7: k(G8, 'I', 7, 'Collisions and car safety features', 2),
  j1: k(G8, 'J', 1, 'Identify changes in gravitational potential energy', 2),
  j2: k(G8, 'J', 2, 'Use tables and graphs to identify patterns about kinetic energy', 2),
  j3: k(G8, 'J', 3, 'Explore energy transformations: roller coaster ride', 2),
  j4: k(G8, 'J', 4, 'Explore energy transformations: bike ride', 2),
  kk4: k(G8, 'KK', 4, 'Abbreviate time, length, speed, and acceleration units', 0),
  kk6: k(G8, 'KK', 6, 'Abbreviate force, energy, and electricity units', 0),
};
