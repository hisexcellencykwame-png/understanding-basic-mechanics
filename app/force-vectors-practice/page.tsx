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
    subtitle: "Five different 2D problems: oblique components, rectangular components, slope-triangle resolution, and a minimum-force condition.",
    items: [
      {
        ref: "Hibbeler 2–4",
        page: "p. 29",
        title: "Resolve a vertical force along two inclined members",
        prompt: "A 500-N vertical force acts downward at A on the two-member frame. Resolve it into components along the axes of AB and AC. AB is 45° from the vertical; AC is 30° below the horizontal.",
        method: "Oblique components: express the vertical force as the sum of two components along non-perpendicular member axes.",
        diagram: "oblique",
        figureNote: "The member axes meet at A. The force along AB is opposite the assumed A-to-B direction; the AC component follows A-to-C.",
        steps: [
          "Choose +x to the right and +y upward. Let P be the signed component along A-to-B, and Q the signed component along A-to-C. The applied force is F = (0i − 500j) N.",
          "The direction unit vectors are uAB = (cos45°)i + (sin45°)j and uAC = (cos30°)i − (sin30°)j.",
          "Resolve x: 0 = P cos45° + Q cos30°. Hence P = −(cos30°/cos45°)Q = −1.2247Q.",
          "Resolve y: −500 = P sin45° − Q sin30°. Substitute P: −500 = −0.8660Q − 0.5000Q = −1.3660Q.",
          "Q = 500/1.3660 = 366 N. Then P = −1.2247(366) = −448 N. The negative sign means the AB component acts from B toward A."
        ],
        answer: "Component along AB = 448 N, acting from B toward A; component along AC = 366 N, acting from A toward C."
      },
      {
        ref: "Hibbeler 2–10",
        page: "p. 30",
        title: "Find the resultant of two forces using rectangular components",
        prompt: "Two cable forces act at a ring. One is 800 lb at 40° from the positive y-axis toward +x; the other is 500 lb at 35° below the positive x-axis. Determine the resultant magnitude and its counterclockwise direction from +x.",
        method: "Rectangular components: resolve each force into x and y components, sum the components, and reconstruct the resultant.",
        diagram: "two-force",
        figureNote: "The 800-lb angle is measured from +y. The 500-lb force is measured below +x.",
        steps: [
          "For the 800-lb force, Fx1 = 800 sin40° = 514.2 lb and Fy1 = 800 cos40° = 612.8 lb.",
          "For the 500-lb force, Fx2 = 500 cos35° = 409.6 lb and Fy2 = −500 sin35° = −286.8 lb.",
          "Sum x components: Rx = 514.2 + 409.6 = 923.8 lb.",
          "Sum y components: Ry = 612.8 − 286.8 = 326.0 lb.",
          "R = √(923.8² + 326.0²) = 979.7 lb. θ = tan⁻¹(326.0/923.8) = 19.4°. Both components are positive, so the resultant is in Quadrant I."
        ],
        answer: "R = 980 lb at 19.4° counterclockwise from the positive x-axis."
      },
      {
        ref: "Hibbeler 2–38",
        page: "p. 41",
        title: "Combine three forces using a direction triangle",
        prompt: "At a support, F1 = 50 N follows a 3–4–5 direction triangle in the first quadrant; F2 = 80 N is 15° to the left of the negative y-axis; and F3 = 30 N acts along +x. Find the resultant and its direction clockwise from +x.",
        method: "Mixed component methods: use a 3–4–5 ratio for one force and trigonometry for another.",
        diagram: "three-force",
        figureNote: "F1 uses a 3–4–5 triangle; F2 is 15° left of the downward vertical; F3 acts to the right.",
        steps: [
          "F1x = (3/5)(50) = 30 N and F1y = (4/5)(50) = 40 N.",
          "F2x = −80 sin15° = −20.7 N and F2y = −80 cos15° = −77.3 N.",
          "F3x = 30 N and F3y = 0.",
          "Rx = 30 − 20.7 + 30 = 39.3 N; Ry = 40 − 77.3 = −37.3 N.",
          "R = √(39.3² + (−37.3)²) = 54.2 N. The vector is in Quadrant IV, so θ = tan⁻¹(37.3/39.3) = 43.5° clockwise from +x."
        ],
        answer: "R = 54.2 N at 43.5° clockwise from +x."
      },
      {
        ref: "Hibbeler 2–44",
        page: "p. 41",
        title: "Use two different slope triangles in one resultant",
        prompt: "Three forces act at a point: 30 lb to the right, 40 lb up and to the right with a 3–4–5 direction triangle, and 91 lb down and to the right with a 5–12–13 direction triangle. Determine the resultant magnitude and its clockwise direction from +x.",
        method: "Proportional components: use the direction-triangle ratios directly rather than calculating the angles first.",
        diagram: "slope-triangles",
        figureNote: "The 40-lb force uses 3–4–5; the 91-lb force uses 5–12–13 and points downward.",
        steps: [
          "The 30-lb force has components (30, 0) lb.",
          "For 40 lb, Fx = (3/5)(40) = 24 lb and Fy = (4/5)(40) = 32 lb.",
          "For 91 lb, Fx = (5/13)(91) = 35 lb and Fy = −(12/13)(91) = −84 lb.",
          "Rx = 30 + 24 + 35 = 89 lb; Ry = 32 − 84 = −52 lb.",
          "R = √(89² + 52²) = 103.1 lb. θ = tan⁻¹(52/89) = 30.3° clockwise from +x."
        ],
        answer: "R = 103 lb at 30.3° clockwise from +x."
      },
      {
        ref: "Hibbeler 2–31",
        page: "p. 32",
        title: "Find the minimum second force for a horizontal resultant",
        prompt: "Two tugboats pull a vessel. FA = 2 kN at 30° above +x. The second force FB must make the resultant point along +x. Determine the minimum possible magnitude of FB, and the corresponding resultant.",
        method: "Minimum-vector geometry: the shortest vector that cancels a specified perpendicular component is perpendicular to the required resultant direction.",
        diagram: "minimum",
        figureNote: "For the resultant to be horizontal, FB must cancel the upward component of FA. Its shortest possible value is vertical.",
        steps: [
          "Resolve FA: FAx = 2 cos30° = 1.732 kN and FAy = 2 sin30° = 1.000 kN upward.",
          "A horizontal resultant requires ΣFy = 0, so FB must have a downward component of 1.000 kN.",
          "For a fixed downward component, the smallest force occurs when FB has no horizontal component. Any horizontal component would increase its magnitude.",
          "Thus FB,min = 1.000 kN vertically downward, corresponding to θ = 90° below +x.",
          "The resultant is FR = FAx + FBx = 1.732 + 0 = 1.732 kN along +x."
        ],
        answer: "FB,min = 1.00 kN vertically downward; FR = 1.73 kN along +x."
      }
    ]
  },
  {
    id: "position-vectors",
    number: "02",
    title: "Three-dimensional position vectors",
    subtitle: "Five distinct spatial-geometry problems: coordinate subtraction, rod geometry, position-to-force conversion, and endpoint recovery.",
    items: [
      {
        ref: "Hibbeler F2–19",
        page: "p. 64",
        title: "Form a position vector and determine its direction angles",
        prompt: "Use the coordinate dimensions in the figure. The coordinate changes from A to B are Δx = −6 m, Δy = +6 m, and Δz = +3 m. Form rAB and determine its magnitude and coordinate direction angles.",
        method: "Head-minus-tail subtraction, followed by the 3D distance formula and direction cosines.",
        diagram: "position",
        figureNote: "The vector rAB begins at A and points to B. Its components are read from the three signed coordinate changes.",
        steps: [
          "The coordinate changes are Δx = −6 m, Δy = +6 m, and Δz = +3 m.",
          "Therefore rAB = (−6i + 6j + 3k) m.",
          "|rAB| = √[(-6)² + 6² + 3²] = √81 = 9 m.",
          "cosα = −6/9, cosβ = 6/9, and cosγ = 3/9.",
          "Thus α = 131.8°, β = 48.2°, and γ = 70.5°. The obtuse α follows from the negative x component."
        ],
        answer: "rAB = (−6i + 6j + 3k) m; |rAB| = 9.00 m; α = 131.8°, β = 48.2°, γ = 70.5°."
      },
      {
        ref: "Hibbeler F2–20",
        page: "p. 64",
        title: "Find a rod's length, position vector, and inclination",
        prompt: "The wall-and-floor figure gives the coordinate changes from A to B as Δx = −4 ft, Δy = +2 ft, and Δz = +4 ft. Determine the rod length, rAB, and the angle θ shown.",
        method: "Form the complete 3D position vector, calculate its magnitude, and use the figure's indicated angle relation.",
        diagram: "position",
        figureNote: "The rod has changes in all three coordinate directions; the z change is the vertical rise.",
        steps: [
          "rAB = (−4i + 2j + 4k) ft.",
          "|rAB| = √[(-4)² + 2² + 4²] = √36 = 6 ft.",
          "The coordinate direction angle with +x is α = cos⁻¹(−4/6) = 131.8°.",
          "The angle θ shown is the supplement: θ = 180° − 131.8° = 48.2°."
        ],
        answer: "rAB = (−4i + 2j + 4k) ft; length = 6.00 ft; θ = 48.2°."
      },
      {
        ref: "Hibbeler F2–21",
        page: "p. 64",
        title: "Convert a line position vector into a cable force",
        prompt: "A cable AB carries a 630-N force directed from A toward B. The figure dimensions give rAB = (2i + 3j − 6k) m. Express the cable force as a Cartesian vector.",
        method: "Find the line unit vector from the position vector, then multiply by the cable tension.",
        diagram: "cable",
        figureNote: "The force follows the directed line from A to B.",
        steps: [
          "rAB = (2i + 3j − 6k) m.",
          "|rAB| = √(2² + 3² + (−6)²) = 7 m.",
          "uAB = rAB/|rAB| = (2/7)i + (3/7)j − (6/7)k.",
          "F = 630uAB.",
          "F = (180i + 270j − 540k) N. Its magnitude is 630 N."
        ],
        answer: "F = (180i + 270j − 540k) N."
      },
      {
        ref: "Hibbeler F2–22",
        page: "p. 64",
        title: "Construct a 3D force vector using signed coordinate differences",
        prompt: "A 900-N force acts along cable AB. The figure gives rAB = (−4i + 7j − 4k) m. Express the force as a Cartesian vector.",
        method: "Use the coordinate-difference vector to form a unit vector along the cable, then scale it by the given force.",
        diagram: "cable",
        figureNote: "The signs of the x, y, and z components are essential; they describe the actual cable direction.",
        steps: [
          "rAB = (−4i + 7j − 4k) m.",
          "|rAB| = √[(-4)² + 7² + (-4)²] = 9 m.",
          "uAB = (−4/9)i + (7/9)j − (4/9)k.",
          "F = 900uAB.",
          "F = (−400i + 700j − 400k) N."
        ],
        answer: "F = (−400i + 700j − 400k) N."
      },
      {
        ref: "Hibbeler 2–89",
        page: "p. 65",
        title: "Determine a point's coordinates from cable length and force direction",
        prompt: "A cable AB is 9 m long. The force acting along it is F = (350i − 250j − 450k) N, directed from A toward B. Determine the signed coordinates of A, taking B as the origin.",
        method: "Normalize the given force direction, multiply by cable length to obtain rAB, then reverse its direction to obtain rBA.",
        diagram: "cable",
        figureNote: "The force arrow is A toward B. With B at the origin, the point vector locating A is opposite to the force direction.",
        steps: [
          "|F| = √(350² + (−250)² + (−450)²) = 622.495 N.",
          "uAB = F/|F| = 0.5623i − 0.4016j − 0.7229k.",
          "rAB = 9uAB = (5.06i − 3.61j − 6.51k) m.",
          "Since B is the origin, rBA = −rAB. Hence the coordinates of A are (−5.06, +3.61, +6.51) m.",
          "Check: √[(-5.06)² + 3.61² + 6.51²] ≈ 9.00 m. The signs identify the octant of point A."
        ],
        answer: "A = (−5.06 m, +3.61 m, +6.51 m), measured from B."
      }
    ]
  },
  {
    id: "azimuth",
    number: "03",
    title: "Three-dimensional azimuth and transverse-angle force resolution",
    subtitle: "Five different textbook cases: one inclined force with a plan angle, a pair of 3–4–5 projections, an elevation-and-azimuth force, and two spatial cable directions.",
    items: [
      {
        ref: "Hibbeler P2–5(a)",
        page: "p. 50",
        title: "Resolve a 600-N force with an inclination and plan angle",
        prompt: "A 600-N force has a 45° angle with the positive z-axis. Its projection in the x-y plane is 20° from +y toward +x. Determine its x, y, and z components.",
        method: "Two-stage trigonometry: separate vertical and horizontal projection, then resolve the plan projection using its azimuth from +y.",
        diagram: "azimuth",
        figureNote: "The horizontal projection is 600 sin45°. Because the plan angle is measured from +y, use sine for Fx and cosine for Fy.",
        steps: [
          "The vertical component is Fz = 600 cos45° = 424.3 N.",
          "The horizontal projection has magnitude Fxy = 600 sin45° = 424.3 N.",
          "Resolve the projection from +y: Fx = Fxy sin20° = 424.3(0.3420) = 145.1 N.",
          "Fy = Fxy cos20° = 424.3(0.9397) = 398.7 N.",
          "All components are positive for the directions shown. Their magnitude check is √(145.1² + 398.7² + 424.3²) ≈ 600 N."
        ],
        answer: "F = (145i + 399j + 424k) N."
      },
      {
        ref: "Hibbeler P2–5(b)",
        page: "p. 50",
        title: "Resolve a 500-N force using two 3–4–5 triangles",
        prompt: "A 500-N force has a vertical-plane 3–4–5 triangle and a horizontal-plan 3–4–5 triangle as shown. The plan projection points toward −x and +y. Determine Fx, Fy, and Fz.",
        method: "Use proportional sides in two perpendicular planes, avoiding inverse-trigonometric calculations.",
        diagram: "azimuth",
        figureNote: "First find the 400-N horizontal projection from the vertical 3–4–5 triangle; then use the plan 3–4–5 triangle to split that projection.",
        steps: [
          "From the vertical-plane triangle, Fxy = (4/5)(500) = 400 N and Fz = (3/5)(500) = 300 N.",
          "The plan triangle gives the x component magnitude as (3/5)(400) = 240 N.",
          "The plan triangle gives the y component as (4/5)(400) = 320 N.",
          "The plan points toward −x and +y, so Fx = −240 N and Fy = +320 N.",
          "F = (−240i + 320j + 300k) N. Check: √(240² + 320² + 300²) = 500 N."
        ],
        answer: "F = (−240i + 320j + 300k) N."
      },
      {
        ref: "Hibbeler P2–5(c)",
        page: "p. 50",
        title: "Resolve an 800-N force with elevation and azimuth",
        prompt: "An 800-N force is inclined 60° above the x-y plane. Its horizontal projection makes 30° with +x toward −y. Determine the Cartesian components.",
        method: "Elevation-azimuth method: resolve into horizontal projection and vertical component, then split the projection in the x-y plane.",
        diagram: "azimuth",
        figureNote: "The elevation angle is measured from the x-y plane, while the 30° azimuth is measured from +x toward −y.",
        steps: [
          "The horizontal projection is Fxy = 800 cos60° = 400 N.",
          "The vertical component is Fz = 800 sin60° = 692.8 N.",
          "Resolve the horizontal projection: Fx = 400 cos30° = 346.4 N.",
          "The projection points toward −y, so Fy = −400 sin30° = −200 N.",
          "F = (346.4i − 200j + 692.8k) N. Its magnitude checks to 800 N."
        ],
        answer: "F = (346i − 200j + 693k) N."
      },
      {
        ref: "Hibbeler F2–16",
        page: "p. 51",
        title: "Resolve a force using elevation and a 3–4–5 plan triangle",
        prompt: "A 50-lb force is inclined 45° above the x-y plane. Its horizontal projection follows a 3–4–5 triangle, with the x component negative and the y component positive. Express the force as a Cartesian vector.",
        method: "Separate vertical elevation from horizontal plan direction, then apply signed direction ratios.",
        diagram: "azimuth",
        figureNote: "The plan projection points toward −x and +y; the force rises above the horizontal plane.",
        steps: [
          "Fz = 50 sin45° = 35.36 lb.",
          "Fxy = 50 cos45° = 35.36 lb.",
          "The plan triangle gives |Fx| = (3/5)(35.36) = 21.21 lb and |Fy| = (4/5)(35.36) = 28.28 lb.",
          "Apply the directions: Fx = −21.21 lb and Fy = +28.28 lb.",
          "F = (−21.21i + 28.28j + 35.36k) lb. Its magnitude checks to 50 lb."
        ],
        answer: "F = (−21.2i + 28.3j + 35.4k) lb."
      },
      {
        ref: "Hibbeler F2–17",
        page: "p. 51",
        title: "Resolve a force with a negative y plan component",
        prompt: "A 750-N force is inclined 45° above the x-y plane. Its horizontal projection makes 60° with +x toward −y. Express the force as a Cartesian vector.",
        method: "Use the elevation to find horizontal and vertical magnitudes, then split the horizontal projection by its plan angle.",
        diagram: "azimuth",
        figureNote: "The force has positive x and z components and a negative y component.",
        steps: [
          "Fz = 750 sin45° = 530.33 N.",
          "Fxy = 750 cos45° = 530.33 N.",
          "Fx = Fxy cos60° = 265.17 N.",
          "Fy = −Fxy sin60° = −459.28 N.",
          "F = (265.17i − 459.28j + 530.33k) N. Its magnitude checks to 750 N."
        ],
        answer: "F = (265i − 459j + 530k) N."
      }
    ]
  },
  {
    id: "general-3d",
    number: "04",
    title: "General three-dimensional force systems",
    subtitle: "Five Cartesian-vector problems covering octant components, known projections, force addition, and resultant direction angles.",
    items: [
      {
        ref: "Hibbeler 2–60",
        page: "p. 52",
        title: "Find components from two coordinate direction angles",
        prompt: "A force has magnitude 80 lb and acts within the octant shown. Its coordinate direction angles are α = 60° and β = 45°. Determine the magnitudes of its x, y, and z components.",
        method: "Use two coordinate direction angles, then the direction-cosine identity to obtain the third component.",
        diagram: "cartesian",
        figureNote: "The force lies in the positive octant, so all component magnitudes are positive.",
        steps: [
          "Fx = F cosα = 80 cos60° = 40.0 lb.",
          "Fy = F cosβ = 80 cos45° = 56.57 lb.",
          "Use F² = Fx² + Fy² + Fz²: Fz = √(80² − 40² − 56.57²) = 40.0 lb.",
          "The positive octant shown requires Fz positive.",
          "Check: √(40² + 56.57² + 40²) = 80 lb."
        ],
        answer: "Fx = 40.0 lb, Fy = 56.6 lb, Fz = 40.0 lb."
      },
      {
        ref: "Hibbeler 2–62",
        page: "p. 52",
        title: "Find a spatial force from its horizontal projection",
        prompt: "The x-y plane component of force F is 7 kN. The force is 30° above the x-y plane, and its horizontal projection is 40° from +x toward −y. Determine |F| and its coordinate direction angles.",
        method: "Use the horizontal projection and elevation first, then calculate the Cartesian components and direction angles.",
        diagram: "cartesian",
        figureNote: "The horizontal projection points toward +x and −y; the force rises above the x-y plane.",
        steps: [
          "Fxy = 7 kN and cos30° = Fxy/F. Therefore F = 7/cos30° = 8.083 kN.",
          "Fz = F sin30° = 4.041 kN.",
          "Fx = 7 cos40° = 5.362 kN.",
          "Fy = −7 sin40° = −4.500 kN.",
          "α = cos⁻¹(5.362/8.083) = 48.4°, β = cos⁻¹(−4.500/8.083) = 123.8°, and γ = cos⁻¹(4.041/8.083) = 60.0°."
        ],
        answer: "F = (5.362i − 4.500j + 4.041k) kN; |F| = 8.083 kN; α = 48.4°, β = 123.8°, γ = 60.0°."
      },
      {
        ref: "Hibbeler 2–65",
        page: "p. 53",
        title: "Add two 3D forces defined by coordinate direction angles",
        prompt: "A screw eye is subjected to F1 = 300 N and F2 = 500 N as shown. Express both forces in Cartesian vector form, then determine the resultant, its magnitude, and its coordinate direction angles.",
        method: "Convert each force using its three coordinate direction angles, then add corresponding Cartesian components.",
        diagram: "cartesian",
        figureNote: "For F1, (α1, β1, γ1) = (110.7°, 69.3°, 30°). For F2, (α2, β2, γ2) = (60°, 45°, 120°).",
        steps: [
          "F1 = 300(cos110.7° i + cos69.3° j + cos30° k) = (−106i + 106j + 260k) N.",
          "F2 = 500(cos60° i + cos45° j + cos120° k) = (250i + 353.6j − 250k) N.",
          "Add the components: FR = (−106+250)i + (106+353.6)j + (260−250)k = (144i + 459.6j + 9.81k) N.",
          "|FR| = √(144² + 459.6² + 9.81²) ≈ 482 N.",
          "α = cos⁻¹(144/482) = 72.6°, β = cos⁻¹(459.6/482) = 17.4°, and γ = cos⁻¹(9.81/482) = 88.8°."
        ],
        answer: "FR = (144i + 460j + 9.81k) N; |FR| = 482 N; α = 72.6°, β = 17.4°, γ = 88.8°."
      },
      {
        ref: "Hibbeler 2–70",
        page: "p. 54",
        title: "Combine a slope-triangle force with a direction-angle force",
        prompt: "Two forces act at the origin. F1 = 450 N lies in the y-z plane and follows the 3–4–5 direction triangle shown. F2 = 525 N has coordinate direction angles α2 = 45°, β2 = 120°, and γ2 = 60°. Determine the resultant magnitude and its coordinate direction angles.",
        method: "Use a slope triangle for one force and coordinate direction cosines for the other, then add their Cartesian components.",
        diagram: "cartesian",
        figureNote: "F1 has +y and −z components. F2 is given by three coordinate direction angles.",
        steps: [
          "F1 = (0i + 450(3/5)j − 450(4/5)k) = (0i + 270j − 360k) N.",
          "F2x = 525 cos45° = 371.23 N; F2y = 525 cos120° = −262.50 N; F2z = 525 cos60° = 262.50 N.",
          "FRx = 371.23 N; FRy = 270 − 262.50 = 7.50 N; FRz = −360 + 262.50 = −97.50 N.",
          "|FR| = √(371.23² + 7.50² + (−97.50)²) = 383.89 N.",
          "α = cos⁻¹(371.23/383.89) = 14.8°, β = cos⁻¹(7.50/383.89) = 88.9°, and γ = cos⁻¹(−97.50/383.89) = 104.7°."
        ],
        answer: "FR = (371.23i + 7.50j − 97.50k) N; |FR| = 383.89 N; α = 14.8°, β = 88.9°, γ = 104.7°."
      },
      {
        ref: "Hibbeler 2–74",
        page: "p. 54",
        title: "Resolve three forces using three different 3D descriptions",
        prompt: "For the figure shared by Problems 2–73 and 2–74, resolve F1 = 90 N using its 3–4–5 triangle in the x-z plane, resolve F2 = 150 N using its 60° elevation and 45° plan direction, and include F3 = 200 N upward. Determine the resultant magnitude and coordinate direction angles.",
        method: "Resolve every force independently using its own direction description, then add the Cartesian vectors.",
        diagram: "cartesian",
        figureNote: "The forces use distinct data: a slope triangle, elevation with a plan angle, and a vertical force.",
        steps: [
          "F1 = (4/5)(90)i + (3/5)(90)k = (72i + 54k) N.",
          "For F2, F2xy = 150 cos60° = 75 N and F2z = 150 sin60° = 129.90 N.",
          "The plan angle gives F2x = 75 cos45° = 53.03 N and F2y = 75 sin45° = 53.03 N. Thus F2 = (53.03i + 53.03j + 129.90k) N.",
          "F3 = 200k N. Summing: FR = (125.03i + 53.03j + 383.90k) N.",
          "|FR| = 407.2 N; α = cos⁻¹(125.03/407.2) = 72.1°, β = cos⁻¹(53.03/407.2) = 82.5°, and γ = cos⁻¹(383.90/407.2) = 19.5°."
        ],
        answer: "FR = (125.03i + 53.03j + 383.90k) N; |FR| = 407 N; α = 72.1°, β = 82.5°, γ = 19.5°."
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
