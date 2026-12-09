# Cornell Notes: Projectile Motion

*Physics (Grade 11) | Semester 1, Unit 2 | Vectors and motion in two dimensions*

Name: ________________  Period: ______  Date: __________

Printable version: [Cornell-Notes-projectile-motion.docx](Cornell-Notes-projectile-motion.docx) · Quiz: [most-missed questions](../../quizzes/index.html#projectile-motion) · [Unit overview](README.md)

## Learning Targets

- I can break a velocity vector into horizontal and vertical components and put components back together.
- I can explain why horizontal and vertical motions are independent and share only time.
- I can solve horizontal-launch problems for time of flight, range, and final velocity.
- I can solve angled-launch problems on level ground for time, maximum height, and range.
- I can describe the velocity and acceleration of a projectile at any point, including the top.
- I can predict a landing spot in a lab and compare my prediction with the measurement.

**Essential Question:** How can we predict where and when a launched object will land?

> **How to use these notes:** the left column is your self-test. Cover the right column and answer each question aloud, then check.

## 1. Vectors and Components

| Cues / Questions | Notes |
|---|---|
| **How do you break a launch velocity into horizontal and vertical components?** | • With the angle θ measured from the horizontal: **v<sub>x</sub> = v cos θ** and **v<sub>y</sub> = v sin θ**.<br>• Worked example: a ball is launched at 20 m/s, 30° above horizontal.<br>• v<sub>x</sub> = 20 cos 30° = **17.3 m/s**. v<sub>y</sub> = 20 sin 30° = **10.0 m/s**.<br>• Sense check: 17.3² + 10.0² = 399, and √399 is about 20. Set the calculator to degree mode. |
| **How do you combine two components into one vector?** | • Magnitude from the Pythagorean theorem: **v = √(v<sub>x</sub>² + v<sub>y</sub>²)**. Direction: **θ = tan⁻¹(v<sub>y</sub> / v<sub>x</sub>)**.<br>• Worked example: v<sub>x</sub> = 12 m/s and v<sub>y</sub> = 5.0 m/s give v = √(144 + 25) = **13 m/s** at tan⁻¹(5.0 ÷ 12) = **23° above horizontal**. |
| **Which trig function goes with which component?** | • **SOH-CAH-TOA.** The component next to the angle (adjacent) uses cosine. The component across from the angle (opposite) uses sine.<br>• If the angle is measured from the horizontal, cosine gives the horizontal part. |

**IXL practice (goal: SmartScore 80+)**

- **Physics C.2** Decompose and compose two-dimensional vectors
- **Physics C.3** Add and subtract two-dimensional vectors: component form
- **Precalculus Y.1** Find the magnitude of a vector
- **Precalculus Y.3** Find the direction angle of a vector
- **Precalculus Y.4** Find the component form of a vector from its magnitude and direction angle
- **Precalculus Y.9** Find the magnitude and direction of a vector sum

## 2. Independence of Horizontal and Vertical Motion

| Cues / Questions | Notes |
|---|---|
| **What is a projectile, and what force acts on it during flight?** | • A **projectile** is any object moving through the air with **gravity as the only force** on it (we ignore air resistance).<br>• The push from the throw or launcher ends the moment the object leaves it. Nothing pushes the projectile forward during flight. |
| **What happens to the horizontal and vertical velocities during the flight?** | • **Horizontal:** no horizontal force, so a<sub>x</sub> = 0 and **v<sub>x</sub> stays constant**.<br>• **Vertical:** gravity only, so **a<sub>y</sub> = 9.8 m/s² downward** and v<sub>y</sub> changes by 9.8 m/s every second.<br>• The path that results is a curve called a **parabola**. |
| **What is the one quantity the horizontal and vertical motions share?** | • **Time.** The projectile moves sideways for exactly as long as it is in the air.<br>• A ball dropped and a ball fired horizontally from the same height **land at the same time**, because both start with v<sub>y</sub> = 0 and fall the same distance. |

**IXL practice (goal: SmartScore 80+)**

- No IXL skill covers this idea on its own. Use The Physics Classroom Concept Builders (Vectors and Projectiles set).

## 3. Horizontal Launch

| Cues / Questions | Notes |
|---|---|
| **What are the steps for solving a horizontal-launch problem?** | • 1. Make two columns of givens: x (v<sub>x</sub>, Δx, a<sub>x</sub> = 0) and y (v<sub>iy</sub> = 0, Δy, a<sub>y</sub> = 9.8 m/s² down).<br>• 2. Use the **vertical** column to find the time: **Δy = ½gΔt²**.<br>• 3. Use that time in the **horizontal** column: **Δx = v<sub>x</sub>Δt**. |
| **A ball rolls off a 1.25 m high table at 3.0 m/s. How long is it in the air, and how far from the table does it land?** | • y column: v<sub>iy</sub> = 0, Δy = 1.25 m, a = 9.8 m/s². x column: v<sub>x</sub> = 3.0 m/s.<br>• Time: 1.25 = ½(9.8)Δt², so Δt² = 0.255 and Δt = **0.51 s**.<br>• Range: Δx = (3.0)(0.505) = **1.5 m**.<br>• Sense check: about half a second to fall from table height is reasonable. |
| **How fast is that ball moving just before it lands?** | • v<sub>x</sub> is still 3.0 m/s. v<sub>y</sub> = gΔt = (9.8)(0.505) = 4.95 m/s downward.<br>• Speed = √(3.0² + 4.95²) = √33.5 = **5.8 m/s**.<br>• Rolling off faster changes the range but **not the time in the air**, because the time depends only on the height. |

**IXL practice (goal: SmartScore 80+)**

- **Physics E.1** Solve projectile motion problems given components of velocity

## 4. Angled Launch on Level Ground

| Cues / Questions | Notes |
|---|---|
| **A ball is kicked at 20 m/s, 30° above level ground. How long is it in the air, how high does it go, and how far does it travel?** | • Components: v<sub>x</sub> = 17.3 m/s, v<sub>iy</sub> = 10.0 m/s (from section 1).<br>• Time to the top (v<sub>y</sub> = 0): 0 = 10.0 − 9.8Δt, so Δt = 1.02 s. Total time = **2.04 s**.<br>• Maximum height: 0 = 10.0² − 2(9.8)Δy, so Δy = 100 ÷ 19.6 = **5.1 m**.<br>• Range: Δx = v<sub>x</sub>Δt = (17.3)(2.04) = **35 m**. |
| **What are the velocity and acceleration of a projectile at the top of its path?** | • **Velocity is not zero.** Only v<sub>y</sub> is zero. The ball still moves horizontally at v<sub>x</sub> (17.3 m/s in the example).<br>• **Acceleration is still 9.8 m/s² downward**, the same as everywhere else on the path. |
| **What is symmetric about a launch that lands at the same height it started from?** | • **Time up = time down.**<br>• **Landing speed = launch speed** (the vertical velocity is the same size, pointing down).<br>• At equal heights on the way up and the way down, the speeds are equal. |

**IXL practice (goal: SmartScore 80+)**

- **Physics E.2** Solve projectile motion problems given magnitude and direction of velocity

## 5. Range and Launch Angle

| Cues / Questions | Notes |
|---|---|
| **Which launch angle gives the greatest range on level ground without air resistance?** | • **45°.** It is the best balance between time in the air (needs v<sub>y</sub>) and horizontal speed (needs v<sub>x</sub>).<br>• Range on level ground: **R = v² sin(2θ) / g**. Check with the example: (20²)(sin 60°) ÷ 9.8 = 35 m. |
| **Which pairs of launch angles give the same range?** | • **Complementary angles** (they add to 90°): 30° and 60°, 20° and 70°, 15° and 75°.<br>• The steeper angle goes higher and stays in the air longer. The shallower angle is lower and quicker. They land at the same spot. |
| **How does air resistance change a real projectile's path?** | • The path is no longer a symmetric parabola: the ball comes down more steeply than it went up.<br>• Range and maximum height are smaller, and the best angle is usually a little less than 45°. |

**IXL practice (goal: SmartScore 80+)**

- **Physics E.2** Solve projectile motion problems given magnitude and direction of velocity

## 6. Labs and Measurement

| Cues / Questions | Notes |
|---|---|
| **In a 'hit the target' launch lab, which measurements do you need to predict the landing spot?** | • The **launch height** (meter stick) and the **launch speed** (photogate, or distance ÷ time along the table).<br>• Use the height to find the time (Δy = ½gΔt²), then Δx = v<sub>x</sub>Δt for the predicted landing spot.<br>• Compare prediction and measurement with **percent error = (difference ÷ predicted) × 100%**. |
| **In a launch-angle investigation, what are the independent, dependent, and controlled variables?** | • **Independent:** launch angle. **Dependent:** range.<br>• **Controlled:** launch speed, launch height, the projectile, and the landing surface.<br>• The PhET Projectile Motion simulation lets you run the same investigation with and without air resistance. |

**IXL practice (goal: SmartScore 80+)**

- **Physics A.2** Identify independent and dependent variables

## Memory Tricks

| Trick | When to use it |
|---|---|
| **SOH-CAH-TOA** | Splitting a velocity into components or finding an angle. |
| **Horizontal: constant velocity. Vertical: free fall** | Starting any projectile problem. Write an x column and a y column. |
| **Time is the bridge between x and y** | When you are stuck. Find the time from one column and use it in the other. |
| **At the top, v<sub>y</sub> = 0 (but v<sub>x</sub> is not)** | Finding maximum height or time to the top. |
| **45° for maximum range; complementary angles tie** | Conceptual questions about launch angle (level ground, no air). |

## Summary

A projectile moves under gravity alone. Its motion is two simple motions happening at once: constant velocity horizontally and free fall vertically. The two share only time. To solve a problem, split the launch velocity into components, put the givens into an x column and a y column, find the time from one column, and use it in the other. At the top of the path only the vertical velocity is zero, and the acceleration is 9.8 m/s² downward at every point. On level ground the flight is symmetric, 45° gives the greatest range, and complementary angles give equal ranges.

## Visual Memory Aids

### Vector components

<img src="figures/components.png" alt="Vector components" width="420">

A launch velocity split into horizontal and vertical components.  
**v<sub>x</sub> = v cos θ     v<sub>y</sub> = v sin θ**

### Velocity along the path

<img src="figures/trajectory.png" alt="Velocity along the path" width="420">

The horizontal velocity arrow stays the same length. The vertical arrow shrinks, is zero at the top, then grows downward.  
**v<sub>x</sub> constant.  a<sub>y</sub> = 9.8 m/s² down**

### Dropped vs. fired horizontally

<img src="figures/dropfire.png" alt="Dropped vs. fired horizontally" width="420">

Positions at equal time intervals. Both balls are at the same height at every instant.  
**Same height, same fall time**

### Launch angle and range

<img src="figures/angles.png" alt="Launch angle and range" width="420">

Paths for 30°, 45°, and 60° at the same launch speed.  
**45° goes farthest. 30° and 60° tie**

## Study Method

1. Cover the Notes column. Answer each cue question aloud from memory.
2. Uncover, check, and mark every cue you missed.
3. Redraw each Visual Memory Aid from memory, with its labels and its rule.
4. Repeat tomorrow, and again a few days later. Recall spread over several days builds memory that rereading does not.
5. Finish the IXL practice plan to SmartScore 80+ and score 8 out of 10 on the most-missed quiz before the unit test.

## IXL Practice Plan

Reach SmartScore 80+ on each skill before the unit test. Skill codes were checked against ixl.com on 2026-12-09; IXL renumbers skills from time to time, so match by skill name if a code has moved.

| Done | # | Skill | Skill name | Notes section |
|---|---|---|---|---|
| ☐ | 1 | Physics A.2 | Identify independent and dependent variables | 6 |
| ☐ | 2 | Physics C.2 | Decompose and compose two-dimensional vectors | 1 |
| ☐ | 3 | Physics C.3 | Add and subtract two-dimensional vectors: component form | 1 |
| ☐ | 4 | Precalculus Y.1 | Find the magnitude of a vector | 1 |
| ☐ | 5 | Precalculus Y.3 | Find the direction angle of a vector | 1 |
| ☐ | 6 | Precalculus Y.4 | Find the component form of a vector from its magnitude and direction angle | 1 |
| ☐ | 7 | Precalculus Y.9 | Find the magnitude and direction of a vector sum | 1 |
| ☐ | 8 | Physics E.1 | Solve projectile motion problems given components of velocity | 3 |
| ☐ | 9 | Physics E.2 | Solve projectile motion problems given magnitude and direction of velocity | 4, 5 |

No IXL skill covers this idea on its own. Use The Physics Classroom Concept Builders (Vectors and Projectiles set).

*Self-test tip: cover the Notes column, answer the cues aloud, and redo each worked example on blank paper before checking.*
