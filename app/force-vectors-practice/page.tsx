import Link from "next/link";
import "./force-vectors.css";

type Exercise = {
  ref: string;
  page: string;
  title: string;
  prompt: string;
  method: string;
  diagram: string;
  figureNote: string;
  steps: string[];
  answer: string;
};

const sections: { id: string; number: string; title: string; subtitle: string; items: Exercise[] }[] = [
  {
    id: "two-dimensional",
    number: "01",
    title: "Two-dimensional force systems",
    subtitle: "Five problems using oblique components, rectangular components, slope triangles, and vector minimisation.",
    items: [
      {
        ref: "Hibbeler 2–4",
        page: "p. 29",
        title: "Resolve a vertical force along two inclined members",
        prompt: "A 500 N vertical force acts downward at A. Resolve it into components along members AB and AC. Member AB is 45° from the vertical; member AC is 30° below the horizontal.",
        method: "Oblique components: resolve the force along two non-perpendicular directions using simultaneous equations.",
        diagram: "oblique",
        figureNote: "The two member directions are not perpendicular. The component along AB is negative relative to the assumed A-to-B direction.",
        steps: [
          "Choose +x to the right and +y upward. Let P be the signed component along AB (up and right), and Q the signed component along AC (down and right). The applied force is (0, −500) N.",
          "Write each member direction as a unit vector. For AB, uAB = (cos 45°)i + (sin 45°)j. For AC, uAC = (cos 30°)i − (sin 30°)j.",
          "Resolve the vector equation F = P uAB + Q uAC into x components: 0 = P cos 45° + Q cos 30°. Therefore P = −(cos 30°/cos 45°)Q = −1.2247Q.",
          "Resolve the y components: −500 = P sin 45° − Q sin 30°. Substitute P = −1.2247Q: −500 = −0.8660Q − 0.5000Q = −1.3660Q.",
          "Solve: Q = 500/1.3660 = 366.0 N. Then P = −1.2247(366.0) = −448.3 N. The negative sign means the AB component acts opposite to the assumed A-to-B direction."
        ],
        answer: "Component along AB = 448 N, acting opposite to A→B. Component along AC = 366 N, acting from A toward C."
      },
      {
        ref: "Hibbeler 2–10",
        page: "p. 30",
        title: "Find the resultant of two forces using rectangular components",
        prompt: "Two cable forces act at a ring. One is 800 lb at 40° from the positive y-axis toward +x; the other is 500 lb at 35° below the positive x-axis. Determine the resultant magnitude and its counterclockwise direction from +x.",
        method: "Rectangular components: resolve each force along x and y, add like components, then reconstruct the resultant.",
        diagram: "two-force",
        figureNote: "The 800-lb angle is measured from +y; the 500-lb angle is measured below +x.",
        steps: [
          "For the 800-lb force, the angle is measured from +y, so its components are Fx1 = 800 sin 40° = 514.2 lb and Fy1 = 800 cos 40° = 612.8 lb.",
          "For the 500-lb force, which is 35° below +x, Fx2 = 500 cos 35° = 409.6 lb and Fy2 = −500 sin 35° = −286.8 lb. The y component is negative because it points downward.",
          "Add the x components: Rx = 514.2 + 409.6 = 923.8 lb.",
          "Add the y components: Ry = 612.8 − 286.8 = 326.0 lb.",
          "Find the magnitude: R = √(923.8² + 326.0²) = 979.7 lb. Find the direction: θ = tan⁻¹(326.0/923.8) = 19.44°. Both resultant components are positive, so the resultant lies in the first quadrant."
        ],
        answer: "Resultant = 980 lb at 19.4° counterclockwise from the positive x-axis."
      },
      {
        ref: "Hibbeler 2–38",
        page: "p. 41",
        title: "Combine three forces using a direction triangle",
        prompt: "At a support, F1 = 50 N follows a 3–4–5 direction triangle in the first quadrant; F2 = 80 N is 15° to the left of the negative y-axis; and F3 = 30 N acts along +x. Find the resultant and its direction clockwise from +x.",
        method: "Mixed component methods: use a 3–4–5 ratio for one force and trigonometry for another.",
        diagram: "three-force",
        figureNote: "The slope triangle gives F1x:F1y = 3:4. F2 is 15° left of the downward vertical.",
        steps: [
          "Resolve F1 using the 3–4–5 triangle. Its x component is (3/5)(50) = 30 N and its y component is (4/5)(50) = 40 N.",
          "For F2, the reference angle is 15° from −y. Thus F2x = −80 sin 15° = −20.71 N and F2y = −80 cos 15° = −77.27 N.",
          "F3 acts along +x, so F3x = 30 N and F3y = 0.",
          "Sum x: Rx = 30 − 20.71 + 30 = 39.29 N. Sum y: Ry = 40 − 77.27 = −37.27 N.",
          "The magnitude is R = √(39.29² + (−37.27)²) = 54.16 N. Since Rx is positive and Ry is negative, the resultant is in the fourth quadrant. Its clockwise angle from +x is tan⁻¹(37.27/39.29) = 43.49°."
        ],
        answer: "Resultant = 54.2 N, directed 43.5° clockwise from +x."
      },
      {
        ref: "Hibbeler 2–44",
        page: "p. 41",
        title: "Use two different slope triangles in one resultant",
        prompt: "Three forces act at a point: 30 lb to the right, 40 lb up and to the right with a 3–4–5 direction triangle, and 91 lb down and to the right with a 5–12–13 direction triangle. Determine the resultant magnitude and its clockwise direction from +x.",
        method: "Proportional components: use the side ratios of each direction triangle directly, without calculating the angles.",
        diagram: "slope-triangles",
        figureNote: "The 40-lb force uses a 3–4–5 triangle; the 91-lb force uses a 5–12–13 triangle and points downward.",
        steps: [
          "The 30-lb force is horizontal: (30, 0) lb.",
          "For the 40-lb force, the 3–4–5 triangle gives Fx = (3/5)(40) = 24 lb and Fy = (4/5)(40) = 32 lb.",
          "For the 91-lb force, the 5–12–13 triangle gives Fx = (5/13)(91) = 35 lb and Fy = −(12/13)(91) = −84 lb. The y component is negative because this force points downward.",
          "Add x components: Rx = 30 + 24 + 35 = 89 lb. Add y components: Ry = 32 − 84 = −52 lb.",
          "R = √(89² + 52²) = 103.08 lb. The resultant is in the fourth quadrant, so its clockwise angle is θ = tan⁻¹(52/89) = 30.30°."
        ],
        answer: "Resultant = 103 lb, directed 30.3° clockwise from +x."
      },
      {
        ref: "Hibbeler 2–31",
        page: "p. 32",
        title: "Find the minimum second force for a horizontal resultant",
        prompt: "Two tugboats pull a vessel. FA = 2 kN at 30° above +x. The second force FB must make the resultant point along +x. Determine the minimum possible magnitude of FB, and the corresponding resultant.",
        method: "Geometric minimum: the shortest vector from the head of FA to the required +x resultant line is perpendicular to that line.",
        diagram: "minimum",
        figureNote: "For a horizontal resultant, FB must cancel the upward component of FA. The shortest such FB is vertical.",
        steps: [
          "Resolve FA. Its horizontal component is FAx = 2 cos 30° = 1.732 kN. Its vertical component is FAy = 2 sin 30° = 1.000 kN upward.",
          "The resultant must have zero y component. Therefore FB must provide a 1.000 kN downward component.",
          "A force with a specified downward component has its smallest possible magnitude when it has no horizontal component. Any horizontal component would make the force longer without helping cancel FAy.",
          "Thus FB is vertical downward: θ = 90° below +x and FB,min = 1.000 kN.",
          "The horizontal resultant is then FR = FAx + FBx = 1.732 + 0 = 1.732 kN."
        ],
        answer: "FB,min = 1.00 kN, directed vertically downward (θ = 90°). The resultant is 1.73 kN along +x."
      }
    ]
  },
  {
    id: "position-vectors",
    number: "02",
    title: "Three-dimensional position vectors",
    subtitle: "Five different spatial-geometry tasks: direct coordinate subtraction, line length, unknown coordinates, and cable direction.",
    items: [
      {
        ref: "Hibbeler F2–19",
        page: "p. 64",
        title: "Form a position vector and find its direction angles",
        prompt: "Use the coordinates shown for A and B in the figure to express rAB in Cartesian form, then determine its magnitude and coordinate direction angles.",
        method: "Head-minus-tail coordinate subtraction, followed by the three-dimensional Pythagorean theorem and direction cosines.",
        diagram: "position",
        figureNote: "The position vector starts at A and points to B. Its component signs follow the coordinate changes from A to B.",
        steps: [
          "A position vector from A to B is found by subtracting the coordinates of A from the corresponding coordinates of B. From the figure, the coordinate changes are Δx = −6 m, Δy = +6 m, and Δz = +3 m.",
          "Therefore rAB = (−6i + 6j + 3k) m. Each sign records whether the movement from A to B is in the negative or positive coordinate direction.",
          "Find the length: rAB = √[(−6)² + 6² + 3²] = √(36 + 36 + 9) = √81 = 9 m.",
          "The direction cosines are cos α = −6/9, cos β = 6/9, and cos γ = 3/9.",
          "Take inverse cosines: α = cos⁻¹(−2/3) = 131.8°, β = cos⁻¹(2/3) = 48.2°, and γ = cos⁻¹(1/3) = 70.5°. The obtuse α is correct because the vector has a negative x component."
        ],
        answer: "rAB = (−6i + 6j + 3k) m; |rAB| = 9.00 m; α = 132°, β = 48.2°, γ = 70.5°."
      },
      {
        ref: "Hibbeler F2–20",
        page: "p. 64",
        title: "Find a rod's position vector, length, and inclination",
        prompt: "Use the wall-and-floor coordinates in the figure to form the position vector from A to B. Determine the rod length and the angle θ it makes with the floor.",
        method: "Coordinate differences plus a right-triangle interpretation of the rod's vertical and horizontal parts.",
        diagram: "position",
        figureNote: "The figure gives coordinate changes of −4 ft, +2 ft, and +4 ft from A to B.",
        steps: [
          "Read the signed coordinate changes from A to B: Δx = −4 ft, Δy = +2 ft, and Δz = +4 ft.",
          "Write the position vector: rAB = (−4i + 2j + 4k) ft.",
          "The rod length is the magnitude of this vector: r = √[(−4)² + 2² + 4²] = √36 = 6 ft.",
          "For the floor inclination, the vertical rise is 4 ft and the full rod length is 6 ft. Thus sin θ = opposite/hypotenuse = 4/6.",
          "θ = sin⁻¹(2/3) = 41.81°. This is the angle above the horizontal floor; it is not one of the three coordinate direction angles."
        ],
        answer: "rAB = (−4i + 2j + 4k) ft; rod length = 6.00 ft; θ = 41.8° above the floor."
      },
      {
        ref: "Hibbeler 2–89",
        page: "p. 65",
        title: "Recover an endpoint from cable length and force direction",
        prompt: "A cable AB is 9 m long. The force acting along the cable is F = (350i − 250j − 450k) N, directed from A toward B as shown. Determine the signed Cartesian coordinates of A, taking B as the origin.",
        method: "Normalize a known direction vector, multiply by the cable length, and assign coordinate signs using the diagram.",
        diagram: "cable",
        figureNote: "The coordinate origin is at B. The 9-m cable fixes the distance; the force components fix the direction ratios.",
        steps: [
          "The magnitude of the direction vector is |F| = √(350² + 250² + 450²) = √387,500 = 622.495 N.",
          "The unit direction ratios have magnitudes 350/622.495, 250/622.495, and 450/622.495. Multiplying by the 9-m cable length gives the coordinate distances 9(350/622.495) = 5.06 m, 9(250/622.495) = 3.61 m, and 9(450/622.495) = 6.51 m.",
          "Use the orientation of A relative to B in the textbook figure to assign signs. Since F points from A toward B, the vector from B to A has the opposite direction: rBA = (−5.06i + 3.61j + 6.51k) m.",
          "The resulting position vector from B to A is rBA = (−5.06i + 3.61j + 6.51k) m. Its magnitude checks: √[(−5.06)² + 3.61² + 6.51²] ≈ 9.00 m."
        ],
        answer: "A = (−5.06 m, +3.61 m, +6.51 m), measured from B. The printed answer key lists the coordinate magnitudes 5.06 m, 3.61 m, and 6.51 m."
      },
      {
        ref: "Hibbeler 2–90",
        page: "p. 66",
        title: "Find an unknown height from a fixed cable length",
        prompt: "An 8-m cable joins a ground anchor A to point B on a vertical column. The horizontal coordinate offsets are x = 4 m and y = 2 m. Determine the height z of B.",
        method: "Three-dimensional distance equation: use the cable length as the hypotenuse of a spatial right triangle.",
        diagram: "cable",
        figureNote: "The cable length is the straight-line distance between A and B; the three coordinate offsets are perpendicular.",
        steps: [
          "The coordinate differences between A and B are x = 4 m, y = 2 m, and z, which is unknown.",
          "The three-dimensional distance relation is L² = x² + y² + z². Here L = 8 m.",
          "Substitute: 8² = 4² + 2² + z². Thus 64 = 16 + 4 + z².",
          "Rearrange: z² = 64 − 20 = 44. Take the positive root because B is above the ground: z = √44 = 6.633 m."
        ],
        answer: "The height of B is z = 6.63 m."
      },
      {
        ref: "Hibbeler 2–99",
        page: "p. 67",
        title: "Turn a spatial cable direction into a force vector",
        prompt: "A 60-lb load at A creates tension in wire AB. The upper attachment lies 5 ft from the vertical axis in plan, at 30° from +y, and is 10 ft above A. Express the force acting at A toward B as a Cartesian vector.",
        method: "Build the cable's position vector from plan geometry, normalize it, and multiply by the tension.",
        diagram: "cable",
        figureNote: "The 5-ft plan radius gives the x-y offsets; the 10-ft vertical separation gives the z component.",
        steps: [
          "Resolve the 5-ft horizontal plan distance. Since the plan angle is 30° from +y, Δx = 5 sin 30° = 2.50 ft and Δy = 5 cos 30° = 4.330 ft.",
          "The attachment B is 10 ft above A, so Δz = +10 ft. Therefore rAB = (2.50i + 4.330j + 10k) ft.",
          "Find the cable length: r = √(2.50² + 4.330² + 10²) = √125 = 11.180 ft.",
          "Form the unit vector: uAB = rAB/r = 0.2236i + 0.3873j + 0.8944k.",
          "Multiply by the 60-lb tension: F = 60uAB = (13.42i + 23.24j + 53.67k) lb. The magnitude check √(13.42² + 23.24² + 53.67²) = 60 lb."
        ],
        answer: "F = (13.4i + 23.2j + 53.7k) lb."
      }
    ]
  },
  {
    id: "azimuth",
    number: "03",
    title: "Three-dimensional forces using azimuth angles",
    subtitle: "Five examples using elevation or inclination, horizontal projection, and plan-direction ratios.",
    items: [
      {
        ref: "Hibbeler P2–5(a)",
        page: "p. 50",
        title: "Resolve a 600-N force using a 45° inclination and 20° plan angle",
        prompt: "For the force shown, F = 600 N. Its angle to the vertical is 45°, and its horizontal projection is 20° from +y. Determine Fx, Fy, and Fz.",
        method: "Two-stage trigonometry: first split vertical and horizontal parts, then resolve the horizontal projection in the x-y plane.",
        diagram: "azimuth",
        figureNote: "The 20° plan angle is measured from +y in this figure. Hence the x part uses sine and the y part uses cosine.",
        steps: [
          "The force makes 45° with +z. Therefore Fz = 600 cos 45° = 424.3 N.",
          "The magnitude of the horizontal projection is Fxy = 600 sin 45° = 424.3 N.",
          "The projection is 20° from +y. Thus Fx = Fxy sin 20° = 424.3(0.3420) = 145.1 N.",
          "The y component is Fy = Fxy cos 20° = 424.3(0.9397) = 398.7 N.",
          "All three components are positive because the force and its horizontal projection point into the positive coordinate directions shown."
        ],
        answer: "F = (145i + 399j + 424k) N."
      },
      {
        ref: "Hibbeler P2–5(b)",
        page: "p. 50",
        title: "Use two 3–4–5 triangles to resolve a 500-N force",
        prompt: "For the 500-N force shown, the vertical plane gives a 3–4–5 triangle, and the plan projection gives another 3–4–5 direction triangle. Resolve the force into x, y, and z components.",
        method: "Similar-triangle ratios in two perpendicular planes; no inverse trigonometry is needed.",
        diagram: "azimuth",
        figureNote: "The force's vertical-plane ratio is horizontal:vertical = 4:3. Its plan direction has x:y = 3:4.",
        steps: [
          "From the vertical-plane 3–4–5 triangle, the vertical component is Fz = (3/5)(500) = 300 N.",
          "The horizontal projection is Fxy = (4/5)(500) = 400 N.",
          "Resolve this 400-N projection using the plan 3–4–5 triangle. The x component is Fx = (3/5)(400) = 240 N.",
          "The y component is Fy = (4/5)(400) = 320 N.",
          "Check the magnitude: √(240² + 320² + 300²) = √250,000 = 500 N. This confirms that the component calculation preserves the original force magnitude."
        ],
        answer: "F = (240i + 320j + 300k) N."
      },
      {
        ref: "Hibbeler P2–5(c)",
        page: "p. 50",
        title: "Resolve an 800-N force with 60° elevation and 30° azimuth",
        prompt: "The 800-N force is inclined 60° from the positive z-axis. Its projection in the x-y plane makes 30° with +x. Determine its Cartesian components.",
        method: "Elevation-azimuth formulation: calculate the horizontal projection, then split it in the horizontal plane.",
        diagram: "azimuth",
        figureNote: "Following Hibbeler’s transverse/azimuth-angle convention here, 60° is measured from +z and 30° is measured in the x-y plane from +x.",
        steps: [
          "The transverse angle from +z is φ = 60°. Therefore the vertical component is Fz = F cos 60° = 800(0.5) = 400 N.",
          "The horizontal projection has magnitude Fxy = F sin 60° = 800(0.8660) = 692.8 N.",
          "Resolve the horizontal projection at 30° from +x: Fx = 692.8 cos 30° = 600.0 N.",
          "The y component is Fy = 692.8 sin 30° = 346.4 N.",
          "The magnitude check is √(600² + 346.4² + 400²) ≈ 800 N. All signs are positive for the directions shown."
        ],
        answer: "F = (600i + 346j + 400k) N."
      },
      {
        ref: "Hibbeler F2–16",
        page: "p. 51",
        title: "Resolve a 50-lb force from elevation and a 3–4–5 plan triangle",
        prompt: "A 50-lb force is inclined 45° above the x-y plane. Its horizontal projection follows a 3–4–5 triangle, with the x component negative and the y component positive. Express the force as a Cartesian vector.",
        method: "Separate vertical elevation from horizontal plan direction, then apply signed direction ratios.",
        diagram: "azimuth",
        figureNote: "The plan projection points toward −x and +y; the elevation is 45° above the horizontal plane.",
        steps: [
          "The vertical component is Fz = 50 sin 45° = 35.36 lb.",
          "The horizontal projection has magnitude Fxy = 50 cos 45° = 35.36 lb.",
          "The 3–4–5 plan triangle gives |Fx| = (3/5)(35.36) = 21.21 lb and |Fy| = (4/5)(35.36) = 28.28 lb.",
          "Apply the directions shown: Fx is negative and Fy is positive. Thus Fx = −21.21 lb and Fy = +28.28 lb.",
          "The Cartesian vector is F = −21.21i + 28.28j + 35.36k lb. Its magnitude is √(21.21² + 28.28² + 35.36²) ≈ 50 lb."
        ],
        answer: "F = (−21.2i + 28.3j + 35.4k) lb."
      },
      {
        ref: "Hibbeler F2–17",
        page: "p. 51",
        title: "Resolve a 750-N force with a negative y plan component",
        prompt: "A 750-N force is inclined 45° above the x-y plane. Its horizontal projection is 60° from +x toward −y. Express the force as a Cartesian vector.",
        method: "Elevation-azimuth trigonometry with careful sign assignment to the plan components.",
        diagram: "azimuth",
        figureNote: "The force points upward, with its horizontal projection in +x and −y.",
        steps: [
          "Vertical component: Fz = 750 sin 45° = 530.33 N.",
          "Horizontal projection: Fxy = 750 cos 45° = 530.33 N.",
          "The x component is Fx = Fxy cos 60° = 530.33(0.5) = 265.17 N.",
          "The projection points toward −y, so Fy = −Fxy sin 60° = −530.33(0.8660) = −459.28 N.",
          "Therefore F = 265.17i − 459.28j + 530.33k N. The magnitude check gives approximately 750 N."
        ],
        answer: "F = (265i − 459j + 530k) N."
      }
    ]
  },
  {
    id: "general-3d",
    number: "04",
    title: "General three-dimensional force systems",
    subtitle: "Five different Cartesian-vector problems, including direction cosines, resultant forces, and equilibrium of a force system.",
    items: [
      {
        ref: "Hibbeler 2–60",
        page: "p. 52",
        title: "Find three force components from two coordinate direction angles",
        prompt: "A force has magnitude 80 lb. Its coordinate direction angles are α = 60° and β = 45°. Determine the magnitudes of its x, y, and z components.",
        method: "Direction cosines: use two known direction angles and the unit-vector identity to obtain the third component.",
        diagram: "cartesian",
        figureNote: "The force lies in the positive octant, so all three component magnitudes are positive.",
        steps: [
          "Use Fx = F cos α and Fy = F cos β. Thus Fx = 80 cos 60° = 40.0 lb and Fy = 80 cos 45° = 56.57 lb.",
          "The direction cosines satisfy cos²α + cos²β + cos²γ = 1. Therefore cos²γ = 1 − cos²60° − cos²45° = 1 − 0.25 − 0.50 = 0.25.",
          "The diagram places F in the positive z direction, so cos γ = +0.5 and γ = 60°.",
          "Fz = F cos γ = 80(0.5) = 40.0 lb.",
          "Check: √(40² + 56.57² + 40²) = 80 lb."
        ],
        answer: "Fx = 40.0 lb, Fy = 56.6 lb, Fz = 40.0 lb (γ = 60°)."
      },
      {
        ref: "Hibbeler 2–61",
        page: "p. 52",
        title: "Find the missing coordinate direction angle and components",
        prompt: "A force has magnitude 80 N. Its coordinate direction angles are α = 60° and γ = 45°. Determine the magnitudes of its three Cartesian components and the remaining angle β.",
        method: "Find the known components first, then use the direction-cosine identity to recover the remaining component and angle.",
        diagram: "cartesian",
        figureNote: "The figure shows the force components in the positive x, y, and z directions.",
        steps: [
          "Fx = F cos α = 80 cos 60° = 40.0 N.",
          "Fz = F cos γ = 80 cos 45° = 56.57 N.",
          "Use F² = Fx² + Fy² + Fz². Then Fy = √(80² − 40² − 56.57²) = √1600 = 40.0 N.",
          "Since Fy is positive in the figure, cos β = Fy/F = 40/80 = 0.5.",
          "β = cos⁻¹(0.5) = 60°. Check that the components give √(40² + 40² + 56.57²) = 80 N."
        ],
        answer: "Fx = 40.0 N, Fy = 40.0 N, Fz = 56.6 N; β = 60°."
      },
      {
        ref: "Hibbeler 2–63",
        page: "p. 53",
        title: "Combine an oblique 3D force with a vertical force",
        prompt: "An 80-lb force has a 30° elevation above the x-y plane and a 40° plan angle from +x toward −y. A second force of 130 lb acts vertically downward. Determine the resultant magnitude and its coordinate direction angles.",
        method: "Resolve the oblique force by elevation and azimuth, add the vertical force, then calculate direction angles.",
        diagram: "cartesian",
        figureNote: "The 80-lb force has a positive x component, negative y component, and positive z component; the 130-lb force is −z.",
        steps: [
          "For the 80-lb force, its horizontal projection is Fxy = 80 cos 30° = 69.28 lb, and its vertical component is F1z = 80 sin 30° = 40.0 lb.",
          "Resolve the projection at 40° from +x toward −y: F1x = 69.28 cos 40° = 53.07 lb; F1y = −69.28 sin 40° = −44.53 lb.",
          "The second force is vertical downward: F2 = −130k lb. Therefore FRx = 53.07 lb, FRy = −44.53 lb, and FRz = 40 − 130 = −90.0 lb.",
          "Magnitude: FR = √(53.07² + (−44.53)² + (−90)²) = 113.58 lb ≈ 114 lb.",
          "Direction angles: α = cos⁻¹(53.07/113.58) = 62.1°; β = cos⁻¹(−44.53/113.58) = 113.1°; γ = cos⁻¹(−90/113.58) = 142.4°. The obtuse β and γ reflect the negative y and z components."
        ],
        answer: "FR ≈ 114 lb; α = 62.1°, β = 113°, γ = 142°."
      },
      {
        ref: "Hibbeler 2–65",
        page: "p. 53",
        title: "Find the resultant of two forces given by coordinate angles",
        prompt: "A screw eye is subjected to F1 = 300 N with coordinate direction angles α1 = 110.7°, β1 = 69.3°, γ1 = 30°, and F2 = 500 N with α2 = 60°, β2 = 45°, γ2 = 120°. Express the resultant in Cartesian form and find its magnitude and direction angles.",
        method: "Build both forces from direction cosines, add their i, j, k components, and recover the resultant direction.",
        diagram: "cartesian",
        figureNote: "Each force is defined by its magnitude and three coordinate direction angles.",
        steps: [
          "For F1, its vertical component is F1z = 300 sin 60° = 259.8 N and its horizontal projection is F1xy = 300 cos 60° = 150 N. The 45° plan projection points into −x,+y, so F1x = −150 cos 45° = −106.1 N and F1y = +150 sin 45° = +106.1 N. Thus F1 ≈ (−106i + 106j + 260k) N.",
          "For F2, F2 = 500(cos 60° i + cos 45° j + cos 120° k) = (250i + 353.6j − 250k) N.",
          "Add corresponding components: FRx = −106 + 250 = 144 N; FRy = 106 + 353.6 = 459.6 N; FRz = 260 − 250 = 9.81 N.",
          "Thus FR ≈ (144i + 460j + 9.81k) N.",
          "Magnitude: FR = √(144² + 459.6² + 9.81²) ≈ 482 N. Direction angles: α = cos⁻¹(144/482) = 72.6°; β = cos⁻¹(459.6/482) = 17.4°; γ = cos⁻¹(9.81/482) = 88.8°."
        ],
        answer: "FR = (144i + 460j + 9.81k) N; |FR| ≈ 482 N; α = 72.6°, β = 17.4°, γ = 88.8°."
      },
      {
        ref: "Hibbeler 2–73 / 2–74",
        page: "p. 54",
        title: "Resolve three forces separately before forming the resultant",
        prompt: "Three forces act at a ring: F1 = 90 N in the x-z plane with a 3–4–5 direction triangle, F2 = 150 N with a 60° elevation and a 45° plan direction, and F3 = 200 N vertically upward. First express each force as a Cartesian vector, then determine the resultant magnitude and direction angles.",
        method: "Mixed 3D resolution: one slope triangle, one elevation-and-azimuth force, and one axis-aligned force.",
        diagram: "cartesian",
        figureNote: "Resolve every force independently before adding. This prevents mixing the direction conventions of different forces.",
        steps: [
          "For F1, the 3–4–5 triangle gives its x component as (4/5)(90) = 72 N and its z component as (3/5)(90) = 54 N. It has no y component: F1 = (72i + 54k) N.",
          "For F2, the horizontal projection is F2xy = 150 cos 60° = 75 N and the vertical component is F2z = 150 sin 60° = 129.9 N.",
          "The projection is at 45° in the x-y plane, so F2x = 75 cos 45° = 53.03 N and F2y = 75 sin 45° = 53.03 N. Thus F2 = (53.03i + 53.03j + 129.9k) N.",
          "F3 is vertical upward: F3 = 200k N. Add the vectors: FR = (125.03i + 53.03j + 383.90k) N.",
          "Magnitude: FR = √(125.03² + 53.03² + 383.90²) = 407.2 N. Direction angles: α = cos⁻¹(125.03/407.2) = 72.1°; β = cos⁻¹(53.03/407.2) = 82.5°; γ = cos⁻¹(383.90/407.2) = 19.5°."
        ],
        answer: "FR ≈ 407 N; α = 72.1°, β = 82.5°, γ = 19.5°."
      }
    ]
  }
];

function Diagram({ kind, label, id }: { kind: string; label: string; id: string }) {
  const marker = "arrow-" + id.replace(/[^a-zA-Z0-9]/g, "");
  const axis = ( <g stroke="#52677e" strokeWidth="2.2" fill="none"><path d="M95 180 H390" /><path d="M95 180 V25" /><path d="M95 180 L28 224" /></g> );
  if (kind === "oblique") {
    return <svg className="fv-svg" viewBox="0 0 450 250" role="img" aria-label={label}>
      <defs><marker id={marker} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2464a6" /></marker></defs>
      <path d="M70 202 H400 M90 222 V20" stroke="#52677e" strokeWidth="2" />
      <path d="M90 190 L250 40" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
      <path d="M90 190 L345 280" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
      <path d="M90 190 V45" stroke="#d49a2a" strokeWidth="4" markerEnd={`url(#${marker})`} />
      <g fill="#203b5b" fontSize="15" fontWeight="700"><text x="260" y="35">AB · 45°</text><text x="315" y="225">AC · 30°</text><text x="105" y="58">500 N</text><text x="405" y="207">+x</text><text x="103" y="22">+y</text></g>
    </svg>;
  }
  if (kind === "two-force" || kind === "three-force" || kind === "slope-triangles" || kind === "minimum") {
    return <svg className="fv-svg" viewBox="0 0 450 250" role="img" aria-label={label}>
      <defs><marker id={marker} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2464a6" /></marker><marker id={marker+"gold"} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#d49a2a" /></marker></defs>
      <path d="M55 178 H405 M95 225 V24" stroke="#52677e" strokeWidth="2" />
      <circle cx="95" cy="178" r="4" fill="#203b5b" />
      <g fill="#52677e" fontSize="14" fontWeight="700"><text x="410" y="183">+x</text><text x="103" y="22">+y</text><text x="105" y="195">O</text></g>
      {kind === "two-force" ? <>
        <path d="M95 178 L250 62" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
        <path d="M95 178 L325 246" stroke="#d49a2a" strokeWidth="4" markerEnd={`url(#${marker}gold)`} />
        <g fill="#203b5b" fontSize="15" fontWeight="700"><text x="247" y="50">800 lb</text><text x="315" y="237">500 lb</text><text x="166" y="95">40° from +y</text><text x="260" y="205">35°</text></g>
      </> : kind === "three-force" ? <>
        <path d="M95 178 L250 55" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
        <path d="M95 178 L22 238" stroke="#d49a2a" strokeWidth="4" markerEnd={`url(#${marker}gold)`} />
        <path d="M95 178 L382 178" stroke="#2464a6" strokeWidth="3" strokeDasharray="5 4" />
        <g fill="#203b5b" fontSize="14" fontWeight="700"><text x="255" y="50">F1 50 N</text><text x="12" y="235">F2 80 N</text><text x="305" y="164">F3 30 N</text><text x="155" y="125">3–4–5</text><text x="28" y="198">15°</text></g>
      </> : kind === "slope-triangles" ? <>
        <path d="M95 178 L215 75" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
        <path d="M95 178 L330 238" stroke="#d49a2a" strokeWidth="4" markerEnd={`url(#${marker}gold)`} />
        <path d="M95 178 H175" stroke="#52677e" strokeWidth="1.5" strokeDasharray="4 4" />
        <g fill="#203b5b" fontSize="14" fontWeight="700"><text x="225" y="70">40 lb · 3:4:5</text><text x="315" y="233">91 lb · 5:12:13</text><text x="340" y="164">30 lb →</text></g>
      </> : <>
        <path d="M95 178 L335 178" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
        <path d="M95 178 L210 78" stroke="#d49a2a" strokeWidth="4" markerEnd={`url(#${marker}gold)`} />
        <path d="M210 78 V178" stroke="#d49a2a" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M95 178 V78" stroke="#d49a2a" strokeWidth="3" markerEnd={`url(#${marker}gold)`} />
        <g fill="#203b5b" fontSize="14" fontWeight="700"><text x="215" y="68">FA = 2 kN</text><text x="105" y="70">FB min = 1 kN</text><text x="340" y="166">FR along +x</text><text x="120" y="130">30°</text></g>
      </>}
    </svg>;
  }
  if (kind === "position" || kind === "cable") {
    return <svg className="fv-svg" viewBox="0 0 450 250" role="img" aria-label={label}>
      <defs><marker id={marker} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2464a6" /></marker></defs>
      <path d="M95 190 H382 M95 190 V22 M95 190 L28 228" stroke="#52677e" strokeWidth="2" />
      <g stroke="#a9b8c8" strokeWidth="1.5" strokeDasharray="5 5" fill="none"><path d="M95 190 L250 190 L250 60" /><path d="M250 60 L95 60" /><path d="M95 60 L95 190" /></g>
      {kind === "position" ? <path d="M95 190 L250 60" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} /> : <path d="M95 190 L250 60" stroke="#d49a2a" strokeWidth="4" markerEnd={`url(#${marker})`} />}
      <g fill="#203b5b" fontSize="15" fontWeight="700"><text x="75" y="211">A / B</text><text x="260" y="55">B / A</text><text x="172" y="110">{kind === "position" ? "rAB" : "cable AB"}</text><text x="387" y="194">+y</text><text x="104" y="22">+z</text><text x="8" y="238">+x</text></g>
      <path d="M95 190 L250 190" stroke="#8da2b8" strokeWidth="2" /><path d="M250 190 V60" stroke="#8da2b8" strokeWidth="2" />
      <g fill="#657a90" fontSize="12"><text x="160" y="207">Δ horizontal</text><text x="258" y="126">Δz</text></g>
    </svg>;
  }
  return <svg className="fv-svg" viewBox="0 0 450 250" role="img" aria-label={label}>
    <defs><marker id={marker} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2464a6" /></marker><marker id={marker+"gold"} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#d49a2a" /></marker></defs>
    {axis}
    <path d="M95 180 L260 68" stroke="#2464a6" strokeWidth="4" markerEnd={`url(#${marker})`} />
    <path d="M95 180 L260 180" stroke="#d49a2a" strokeWidth="2.5" strokeDasharray="5 5" />
    <path d="M260 68 V180" stroke="#d49a2a" strokeWidth="2.5" strokeDasharray="5 5" />
    <path d="M95 180 L370 95" stroke="#d49a2a" strokeWidth="3" markerEnd={`url(#${marker}gold)`} />
    <g fill="#203b5b" fontSize="14" fontWeight="700"><text x="268" y="64">F / r</text><text x="375" y="94">F2</text><text x="400" y="185">+y</text><text x="104" y="22">+z</text><text x="12" y="238">+x</text><text x="275" y="198">projection</text></g>
  </svg>;
}

export default function ForceVectorsPracticePage() {
  const total = sections.reduce((sum, section) => sum + section.items.length, 0);
  return (
    <main className="force-vectors-page">
      <header className="site-header">
        <Link className="brand" href="/"><span className="brand-mark">∑</span><span>UNDERSTANDING <b>BASIC MECHANICS</b></span></Link>
        <nav><Link href="/">Course home</Link><Link href="/past-papers/april-2023">Past paper solutions</Link><a className="nav-cta" href="#two-dimensional">Start questions</a></nav>
      </header>
      <section className="fv-hero">
        <span className="eyebrow">CHAPTER 2 · FORCE VECTORS</span>
        <h1>20 worked problems in 2D and 3D force analysis</h1>
        <p>Selected from R. C. Hibbeler, <em>Engineering Mechanics: Statics and Dynamics</em>, 14th edition (2016). Each problem uses a different solving approach where possible, with a redrawn schematic and a complete calculation path.</p>
        <div className="fv-hero-meta"><span>{total} worked problems</span><span>5 in each group</span><span>Source references and pages included</span></div>
        <div className="fv-jump-links">
          {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.number}. {section.title}</a>)}
        </div>
      </section>
      <section className="fv-source-note">
        <strong>Notation used below</strong>
        <span>i, j, k are unit vectors along +x, +y, +z. Component signs describe direction. Angles are measured from the axis or plane stated in each question. Diagrams are redrawn schematics and are not to scale.</span>
      </section>
      {sections.map((section) => (
        <section className="fv-section" id={section.id} key={section.id}>
          <div className="fv-section-heading"><span className="fv-section-number">{section.number}</span><div><h2>{section.title}</h2><p>{section.subtitle}</p></div></div>
          <div className="fv-problem-list">
            {section.items.map((item, index) => {
              const figureId = `${section.id}-${index + 1}`;
              return (
                <article className="fv-problem" key={item.ref}>
                  <div className="fv-problem-top"><div><span className="fv-ref">{item.ref} · {item.page}</span><h3>{item.title}</h3></div><span className="fv-count">QUESTION {index + 1} / 5</span></div>
                  <p className="fv-prompt">{item.prompt}</p>
                  <div className="fv-method"><b>Approach:</b> {item.method}</div>
                  <div className="fv-figure-wrap"><Diagram kind={item.diagram} label={item.title} id={figureId} /><p>{item.figureNote}</p></div>
                  <details className="fv-solution" open>
                    <summary>Step-by-step solution</summary>
                    <ol>{item.steps.map((step, stepIndex) => <li key={stepIndex}><span className="step-number">{stepIndex + 1}</span><p>{step}</p></li>)}</ol>
                    <div className="fv-answer"><span>FINAL RESULT</span><strong>{item.answer}</strong></div>
                  </details>
                </article>
              );
            })}
          </div>
        </section>
      ))}
      <section className="fv-end">
        <Link href="/">← Return to the course home</Link>
        <p>Source problems: Hibbeler, 14th edition, Chapter 2, “Force Vectors”. Page references beside each question refer to the printed book pages.</p>
      </section>
      <footer><span>Understanding the Fundamentals of Basic Mechanics</span><span>Engineering Statics · Chapter 2 practice</span></footer>
    </main>
  );
}
