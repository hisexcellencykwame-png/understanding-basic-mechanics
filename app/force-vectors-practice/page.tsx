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
        title: "Form a position vector and determine its direction angles",
        prompt: "Use the coordinate dimensions in the figure to form the position vector rAB. The coordinate changes from A to B are Δx = −6 m, Δy = +6 m, and Δz = +3 m. Determine its magnitude and coordinate direction angles.",
        method: "Head-minus-tail coordinate subtraction, followed by the 3D length formula and direction cosines.",
        diagram: "position",
        figureNote: "The vector rAB begins at A and points to B. The signs are read from the three dimension directions in the original figure.",
        steps: [
          "Read the signed coordinate differences from the figure: Δx = −6 m, Δy = +6 m, and Δz = +3 m.",
          "Therefore rAB = (−6i + 6j + 3k) m.",
          "Find the length: |rAB| = √[(-6)² + 6² + 3²] = √81 = 9 m.",
          "The direction cosines are cosα = −6/9, cosβ = 6/9, and cosγ = 3/9.",
          "Thus α = cos⁻¹(−2/3) = 131.8°, β = cos⁻¹(2/3) = 48.2°, and γ = cos⁻¹(1/3) = 70.5°. The obtuse α is required because the x component is negative."
        ],
        answer: "rAB = (−6i + 6j + 3k) m; |rAB| = 9.00 m; α = 131.8°, β = 48.2°, γ = 70.5°."
      }
      {
        ref: "Hibbeler F2–20",
        page: "p. 64",
        title: "Find a rod's length, position vector, and inclination",
        prompt: "The wall-and-floor figure gives the coordinate changes from A to B as Δx = −4 ft, Δy = +2 ft, and Δz = +4 ft. Determine the rod length, rAB, and the angle θ shown.",
        method: "Coordinate differences for the complete 3D vector, followed by its magnitude and the angle geometry shown in the figure.",
        diagram: "position",
        figureNote: "The rod is spatial: its x, y, and z coordinate changes must all be included in its length.",
        steps: [
          "From A to B, rAB = (−4i + 2j + 4k) ft.",
          "Its length is |rAB| = √[(-4)² + 2² + 4²] = √36 = 6 ft.",
          "The coordinate direction angle α with the positive x-axis is α = cos⁻¹(−4/6) = 131.8°.",
          "The angle θ shown is the supplement of α: θ = 180° − 131.8° = 48.2°.",
          "This θ is the angle indicated in the problem figure; it is not the angle the vector makes with the positive x-axis."
        ],
        answer: "rAB = (−4i + 2j + 4k) ft; |rAB| = 6.00 ft; θ = 48.2°."
      }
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
        ref: "Hibbeler F2–21",
        page: "p. 64",
        title: "Find a cable force from its endpoint coordinates",
        prompt: "A cable AB carries a 630-N force directed from A toward B. The figure dimensions give rAB = (2i + 3j − 6k) m. Express the cable force as a Cartesian vector.",
        method: "Use the position vector to obtain a unit vector along the cable, then multiply by the known tension.",
        diagram: "cable",
        figureNote: "The force points from A to B; the direction of the force therefore follows rAB.",
        steps: [
          "The position vector is rAB = (2i + 3j − 6k) m.",
          "Find the cable length: |rAB| = √(2² + 3² + (−6)²) = √49 = 7 m.",
          "The unit vector from A to B is uAB = rAB/|rAB| = (2/7)i + (3/7)j − (6/7)k.",
          "The cable force is F = 630uAB.",
          "Therefore F = (180i + 270j − 540k) N. Its magnitude is √(180² + 270² + 540²) = 630 N."
        ],
        answer: "F = (180i + 270j − 540k) N."
      }
      {
        ref: "Hibbeler F2–22",
        page: "p. 64",
        title: "Build a 3D force vector along a line from coordinates",
        prompt: "A 900-N force acts along cable AB. From the figure, the position vector from A to B is rAB = (−4i + 7j − 4k) m. Express the force as a Cartesian vector.",
        method: "Find the line's unit vector by dividing the position vector by its length, then scale it by the force magnitude.",
        diagram: "cable",
        figureNote: "The line direction is determined by the signed coordinate changes from A to B, not by the visual slope of the perspective drawing.",
        steps: [
          "The position vector is rAB = (−4i + 7j − 4k) m.",
          "The length is |rAB| = √[(-4)² + 7² + (-4)²] = √81 = 9 m.",
          "The unit vector along AB is uAB = (−4/9)i + (7/9)j − (4/9)k.",
          "Multiply by 900 N: F = 900uAB.",
          "Thus F = (−400i + 700j − 400k) N. The magnitude check gives √(400² + 700² + 400²) = 900 N."
        ],
        answer: "F = (−400i + 700j − 400k) N."
      }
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
        ref: "Hibbeler 2–62",
        page: "p. 52",
        title: "Find a spatial force from its horizontal projection",
        prompt: "A force F has an x-y plane component of 7 kN. The figure gives a 30° inclination above the x-y plane and a 40° plan angle from +x toward −y. Determine |F| and its coordinate direction angles.",
        method: "Two-stage 3D resolution: obtain the full force from its horizontal projection and elevation, then resolve that projection in the x-y plane.",
        diagram: "cartesian",
        figureNote: "The horizontal projection is 7 kN; its direction is +x and −y. The force is 30° above the x-y plane.",
        steps: [
          "The horizontal projection is Fxy = 7 kN. Since F makes 30° above the x-y plane, cos30° = Fxy/F, so F = 7/cos30° = 8.083 kN.",
          "The vertical component is Fz = F sin30° = 8.083(0.5) = 4.041 kN.",
          "Resolve the 7-kN plan projection: Fx = 7 cos40° = 5.362 kN.",
          "The projection points toward −y, so Fy = −7 sin40° = −4.500 kN.",
          "Direction angles: α = cos⁻¹(5.362/8.083) = 48.4°, β = cos⁻¹(−4.500/8.083) = 123.8°, and γ = cos⁻¹(4.041/8.083) = 60.0°. The obtuse β is caused by the negative y component."
        ],
        answer: "F = (5.362i − 4.500j + 4.041k) kN; |F| = 8.083 kN; α = 48.4°, β = 123.8°, γ = 60.0°."
      }
      {
        ref: "Hibbeler 2–70",
        page: "p. 54",
        title: "Combine a slope-triangle force with a direction-angle force",
        prompt: "Two forces act at the origin. F1 = 450 N lies in the y-z plane and follows the 3-4-5 direction triangle shown. F2 = 525 N has coordinate direction angles α2 = 45°, β2 = 120°, and γ2 = 60°. Determine the resultant magnitude and its coordinate direction angles.",
        method: "Use a slope triangle for one force and coordinate direction cosines for the other, then add the Cartesian components.",
        diagram: "cartesian",
        figureNote: "F1 has +y and −z components only. F2 is defined by three coordinate direction angles.",
        steps: [
          "For F1, the 3-4-5 triangle is in the y-z plane. It points toward +y and −z, so F1 = (0i + 450(3/5)j − 450(4/5)k) = (270j − 360k) N.",
          "For F2, F2x = 525 cos45° = 371.23 N; F2y = 525 cos120° = −262.50 N; F2z = 525 cos60° = 262.50 N.",
          "Add components: FRx = 371.23 N; FRy = 270 − 262.50 = 7.50 N; FRz = −360 + 262.50 = −97.50 N.",
          "Magnitude: |FR| = √(371.23² + 7.50² + (−97.50)²) = 383.89 N.",
          "Direction angles: α = cos⁻¹(371.23/383.89) = 14.8°; β = cos⁻¹(7.50/383.89) = 88.9°; γ = cos⁻¹(−97.50/383.89) = 104.7°. The obtuse γ agrees with the net negative z component."
        ],
        answer: "FR = (371.23i + 7.50j − 97.50k) N; |FR| = 383.89 N; α = 14.8°, β = 88.9°, γ = 104.7°."
      }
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
        ref: "Hibbeler 2–74",
        page: "p. 54",
        title: "Combine three forces using three different 3D descriptions",
        prompt: "For the figure shared by Problems 2–73 and 2–74, resolve F1 = 90 N using its 3-4-5 triangle in the x-z plane, resolve F2 = 150 N using its 60° elevation and 45° plan direction, and include F3 = 200 N upward. Determine the resultant magnitude and coordinate direction angles.",
        method: "Resolve each force independently using its own geometry, then sum x, y, and z components.",
        diagram: "cartesian",
        figureNote: "The three forces use different descriptions: a direction triangle, elevation plus azimuth, and an axis-aligned vertical force.",
        steps: [
          "For F1, the 3-4-5 triangle gives Fx = (4/5)(90) = 72 N and Fz = (3/5)(90) = 54 N. Thus F1 = (72i + 54k) N.",
          "For F2, the horizontal projection is F2xy = 150 cos60° = 75 N and F2z = 150 sin60° = 129.90 N.",
          "The plan projection at 45° gives F2x = 75 cos45° = 53.03 N and F2y = 75 sin45° = 53.03 N. Thus F2 = (53.03i + 53.03j + 129.90k) N.",
          "F3 = 200k N. Therefore FR = (72+53.03)i + 53.03j + (54+129.90+200)k = (125.03i + 53.03j + 383.90k) N.",
          "Magnitude: |FR| = 407.2 N. Direction angles: α = cos⁻¹(125.03/407.2) = 72.1°, β = cos⁻¹(53.03/407.2) = 82.5°, and γ = cos⁻¹(383.90/407.2) = 19.5°."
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
