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
    subtitle: "Five source-matched problems demonstrating angle-from-axis resolution, quadrant analysis, direction triangles, and combining several forces.",
    items: [
      {
        ref: "Hibbeler 2–32", page: "p. 40",
        title: "Find a resultant when one angle is measured from the y-axis",
        prompt: "Two forces act at a point: F1 = 200 N is 45° to the right of +y, and F2 = 150 N is 30° below +x. Determine the resultant magnitude and its counterclockwise direction from +x.",
        method: "Resolve each force using the axis from which its angle is actually measured, then add signed x and y components.",
        diagram: "2d-232",
        figureNote: "F1 lies in quadrant I and its 45° is measured from +y. F2 lies in quadrant IV and its 30° is measured below +x.",
        steps: [
          "For F1: F1x = 200 sin45° = 141.421 N and F1y = 200 cos45° = 141.421 N.",
          "For F2: F2x = 150 cos30° = 129.904 N and F2y = −150 sin30° = −75.000 N.",
          "Rx = 141.421 + 129.904 = 271.325 N; Ry = 141.421 − 75.000 = 66.421 N.",
          "R = √(271.325² + 66.421²) = 279.34 N.",
          "θ = tan⁻¹(66.421/271.325) = 13.76°. Both components are positive, so R lies in quadrant I."
        ],
        answer: "R = 279 N at 13.8° counterclockwise from +x."
      },
      {
        ref: "Hibbeler 2–33", page: "p. 40",
        title: "Find a resultant with one force below the x-axis",
        prompt: "Two forces act at B. A 400-N force is 30° above +x. An 800-N force points down and right, making 45° with −y. Determine the resultant and measure its direction clockwise from +x.",
        method: "Resolve both forces into rectangular components, paying particular attention to the quadrant of the 800-N force.",
        diagram: "2d-233",
        figureNote: "The 400-N force lies in quadrant I. The 800-N force lies in quadrant IV: positive x and negative y.",
        steps: [
          "For 400 N: F1x = 400 cos30° = 346.41 N; F1y = 400 sin30° = 200.00 N.",
          "For 800 N, measured from −y: F2x = 800 sin45° = 565.69 N; F2y = −800 cos45° = −565.69 N.",
          "Rx = 346.41 + 565.69 = 912.10 N; Ry = 200.00 − 565.69 = −365.69 N.",
          "R = √(912.10² + (−365.69)²) = 982.67 N.",
          "R lies in quadrant IV. Its clockwise angle is tan⁻¹(365.69/912.10) = 21.85°."
        ],
        answer: "R = 983 N at 21.8° clockwise from +x."
      },
      {
        ref: "Hibbeler 2–38", page: "p. 41",
        title: "Combine a slope triangle, an inclined force, and an axial force",
        prompt: "At the support, F1 = 50 N follows the 3–4–5 triangle shown, F2 = 80 N is 15° to the left of −y, and F3 = 30 N acts along +x. Express each force in Cartesian form and determine the resultant magnitude and its clockwise angle from +x.",
        method: "Use direction ratios for F1, trigonometry for F2, and direct components for the axial force F3.",
        diagram: "2d-238",
        figureNote: "F1 has positive x and y components. F2 points down-left. F3 lies along +x.",
        steps: [
          "F1 = (3/5)(50)i + (4/5)(50)j = (30i + 40j) N.",
          "For F2: F2x = −80 sin15° = −20.71 N; F2y = −80 cos15° = −77.27 N.",
          "F3 = 30i N. Therefore Rx = 30 − 20.71 + 30 = 39.29 N; Ry = 40 − 77.27 = −37.27 N.",
          "R = √(39.29² + (−37.27)²) = 54.16 N.",
          "The resultant lies in quadrant IV. Its clockwise angle is tan⁻¹(37.27/39.29) = 43.49°."
        ],
        answer: "F1 = (30i + 40j) N; F2 = (−20.7i − 77.3j) N; F3 = 30i N; R = 54.2 N at 43.5° clockwise from +x."
      },
      {
        ref: "Hibbeler 2–43", page: "p. 41",
        title: "Resolve three concurrent forces and locate the resultant quadrant",
        prompt: "Three forces act at the support: F1 = 850 N points down and right with a 3–4–5 triangle; F2 = 625 N is 30° left of −y; and F3 = 750 N is 45° left of +y. Determine the resultant magnitude and its counterclockwise direction from +x.",
        method: "Resolve all three forces into signed x and y components, then use quadrant analysis for the final angle.",
        diagram: "2d-243",
        figureNote: "F1 lies in quadrant IV, F2 in quadrant III, and F3 in quadrant II. This is a strictly 2D system.",
        steps: [
          "For F1: F1x = (4/5)(850) = +680 N; F1y = −(3/5)(850) = −510 N.",
          "For F2: F2x = −625 sin30° = −312.50 N; F2y = −625 cos30° = −541.27 N.",
          "For F3: F3x = −750 sin45° = −530.33 N; F3y = +750 cos45° = +530.33 N.",
          "Rx = 680 − 312.50 − 530.33 = −162.83 N; Ry = −510 − 541.27 + 530.33 = −520.94 N.",
          "R = √[(-162.83)² + (-520.94)²] = 545.79 N. Both components are negative, so R is in quadrant III: θ = 180° + tan⁻¹(520.94/162.83) = 252.64°."
        ],
        answer: "R = 545.8 N at 252.6° counterclockwise from +x (72.6° below −x)."
      },
      {
        ref: "Hibbeler 2–44", page: "p. 41",
        title: "Use two slope triangles without calculating their angles",
        prompt: "Three forces act at the ring: 30 lb to the right, 40 lb up and right with a 3–4–5 triangle, and 91 lb down and right with a 5–12–13 triangle. Determine the resultant magnitude and its clockwise direction from +x.",
        method: "Read component ratios directly from each right triangle; no inverse-trigonometric calculation is needed until the final direction.",
        diagram: "2d-244",
        figureNote: "The 40-lb force uses 3–4–5. The 91-lb force uses 5–12–13, with its vertical component downward.",
        steps: [
          "The 30-lb force is (30i + 0j) lb.",
          "For 40 lb: Fx = (3/5)(40) = 24 lb; Fy = (4/5)(40) = 32 lb.",
          "For 91 lb: Fx = (5/13)(91) = 35 lb; Fy = −(12/13)(91) = −84 lb.",
          "Rx = 30 + 24 + 35 = 89 lb; Ry = 32 − 84 = −52 lb.",
          "R = √(89² + 52²) = 103.08 lb. In quadrant IV, θ = tan⁻¹(52/89) = 30.30° clockwise from +x."
        ],
        answer: "R = 103 lb at 30.3° clockwise from +x."
      }
    ]
  },
  {
    id: "position-vectors",
    number: "02",
    title: "Three-dimensional position vectors",
    subtitle: "Five distinct spatial-geometry methods: endpoint subtraction, a rod vector and angle, cable-force direction, and recovering coordinates from a known line force.",
    items: [
      {
        ref: "Hibbeler F2–19", page: "p. 64",
        title: "Form a 3D position vector from the dimensioned endpoints",
        prompt: "From the coordinates shown for A and B, express rAB in Cartesian vector form, then determine its magnitude and coordinate direction angles.",
        method: "Apply head-minus-tail coordinate subtraction, then use the 3D length formula and direction cosines.",
        diagram: "3d-f219",
        figureNote: "The book figure gives the signed displacements from A to B as −6 m in x, +6 m in y, and +3 m in z.",
        steps: [
          "The coordinate changes are Δx = −6 m, Δy = +6 m, and Δz = +3 m.",
          "Therefore rAB = (−6i + 6j + 3k) m.",
          "|rAB| = √[(-6)² + 6² + 3²] = 9 m.",
          "The direction cosines are cosα = −6/9, cosβ = 6/9, and cosγ = 3/9.",
          "Thus α = 131.8°, β = 48.2°, and γ = 70.5°. The obtuse α follows from the negative x component."
        ],
        answer: "rAB = (−6i + 6j + 3k) m; |rAB| = 9.00 m; α = 131.8°, β = 48.2°, γ = 70.5°."
      },
      {
        ref: "Hibbeler F2–20", page: "p. 64",
        title: "Find a rod's length, position vector, and the marked angle",
        prompt: "From the wall-and-floor dimensions, the position-vector components from A to B are Δx = −4 ft, Δy = +2 ft, and Δz = +4 ft. Determine the rod length, rAB, and angle θ shown in the figure.",
        method: "Build the 3D position vector and its magnitude, then distinguish the marked angle from the coordinate direction angle.",
        diagram: "3d-f220",
        figureNote: "The marked θ is the acute angle shown with the −x reference direction. The coordinate angle α is measured from +x and is its supplement.",
        steps: [
          "rAB = (−4i + 2j + 4k) ft.",
          "|rAB| = √[(-4)² + 2² + 4²] = √36 = 6 ft.",
          "The coordinate direction angle with +x is α = cos⁻¹(−4/6) = 131.8°.",
          "The angle marked in the textbook figure is θ = 180° − α = 48.2°."
        ],
        answer: "rAB = (−4i + 2j + 4k) ft; length = 6.00 ft; θ = 48.2°."
      },
      {
        ref: "Hibbeler F2–21", page: "p. 64",
        title: "Convert a cable position vector into a force",
        prompt: "A 630-N force acts along cable AB from A toward B. The figure gives rAB = (2i + 3j − 6k) m. Express the force in Cartesian vector form.",
        method: "Find the cable length, form its unit vector, and multiply by the known tension.",
        diagram: "3d-f221",
        figureNote: "The force has the same direction and sense as rAB, from A toward B.",
        steps: [
          "rAB = (2i + 3j − 6k) m.",
          "|rAB| = √(2² + 3² + (−6)²) = 7 m.",
          "uAB = rAB/|rAB| = (2/7)i + (3/7)j − (6/7)k.",
          "F = 630uAB = 630[(2/7)i + (3/7)j − (6/7)k].",
          "F = (180i + 270j − 540k) N. Its magnitude is 630 N."
        ],
        answer: "F = (180i + 270j − 540k) N."
      },
      {
        ref: "Hibbeler F2–22", page: "p. 64",
        title: "Resolve a cable force with two negative position-vector components",
        prompt: "A 900-N force acts along cable AB. Its directed position vector is rAB = (−4i + 7j − 4k) m. Express the force as a Cartesian vector.",
        method: "Normalize a spatial vector containing both positive and negative components, then scale it by the force magnitude.",
        diagram: "3d-f222",
        figureNote: "The negative x and z signs are part of the cable direction and must remain negative after normalization.",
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
        ref: "Hibbeler 2–89", page: "p. 65",
        title: "Recover endpoint coordinate distances from a cable's direction and length",
        prompt: "The force along cable AB is F = (350i − 250j − 450k) N, and cable AB is 9 m long. Determine the coordinate distances x, y, and z locating point A as marked in the figure.",
        method: "Normalize the given force vector and use the known cable length to obtain the signed cable-vector components; then match their magnitudes to the labelled coordinate distances.",
        diagram: "3d-289",
        figureNote: "The figure labels x, y, and z as positive coordinate distances. The cable's directed vector components retain the signs of F.",
        steps: [
          "|F| = √(350² + (−250)² + (−450)²) = √387500 = 622.50 N.",
          "uAB = F/|F| = 0.5623i − 0.4016j − 0.7229k.",
          "Since AB = 9 m, rAB = 9uAB = (5.06i − 3.61j − 6.51k) m.",
          "Because the force arrow and rAB point from A to B, the vector locating A from B is rBA = −rAB = (−5.06i + 3.61j + 6.51k) m. Thus, with B as the origin, A = (−5.06, +3.61, +6.51) m. The textbook labels x, y and z as the positive coordinate distances 5.06 m, 3.61 m and 6.51 m.",
          "Length check: √(5.06² + 3.61² + 6.51²) ≈ 9.00 m."
        ],
        answer: "A = (−5.06, +3.61, +6.51) m relative to B; x = 5.06 m, y = 3.61 m, z = 6.51 m."
      }
    ]
  },
  {
    id: "azimuth",
    number: "03",
    title: "Three-dimensional azimuth and transverse-angle force resolution",
    subtitle: "Five problems requiring two-angle spatial resolution. They distinguish the angle from the z-axis, elevation above the x-y plane, and azimuth in the horizontal plane.",
    items: [
      {
        ref: "Hibbeler P2–5(a)", page: "p. 50",
        title: "Resolve a force using an angle from the vertical and a plan azimuth",
        prompt: "A 600-N force makes 45° with the positive z-axis. Its projection in the x-y plane is 20° from +y toward +x. Determine its Cartesian components.",
        method: "First resolve the force into vertical and horizontal projection; then use the plan angle measured from +y.",
        diagram: "3d-p25a",
        figureNote: "The 45° angle is measured from +z, whereas 20° is measured in the horizontal plane from +y.",
        steps: [
          "Fz = 600 cos45° = 424.26 N.",
          "Fxy = 600 sin45° = 424.26 N.",
          "Fx = Fxy sin20° = 145.08 N.",
          "Fy = Fxy cos20° = 398.72 N.",
          "Check: √(145.08² + 398.72² + 424.26²) = 600 N."
        ],
        answer: "F = (145i + 399j + 424k) N."
      },
      {
        ref: "Hibbeler P2–5(b)", page: "p. 50",
        title: "Resolve a spatial force using two 3–4–5 triangles",
        prompt: "A 500-N force is defined by a 3–4–5 triangle in a vertical plane and a second 3–4–5 triangle in its horizontal plan. Use the orientation shown to determine Fx, Fy, and Fz.",
        method: "Resolve the force into vertical and horizontal projection components first; then use the second slope triangle to split the horizontal projection.",
        diagram: "3d-p25b",
        figureNote: "The vertical triangle gives Fz = 3/5 F and Fxy = 4/5 F. The plan triangle gives positive x:y component ratios of 3:4.",
        steps: [
          "Fz = (3/5)(500) = 300 N; Fxy = (4/5)(500) = 400 N.",
          "From the plan triangle, Fx = (3/5)(400) = 240 N.",
          "Fy = (4/5)(400) = 320 N.",
          "Thus F = (240i + 320j + 300k) N.",
          "Check: |F| = √(240² + 320² + 300²) = 500 N."
        ],
        answer: "F = (240i + 320j + 300k) N."
      },
      {
        ref: "Hibbeler P2–5(c)", page: "p. 50",
        title: "Resolve a force using elevation and a horizontal plan angle",
        prompt: "An 800-N force is inclined 60° above the x-y plane. Its horizontal projection makes 30° with +x toward −y. Determine the Cartesian components.",
        method: "Use the elevation from the x-y plane to find Fxy and Fz, then resolve Fxy with the plan angle.",
        diagram: "3d-p25c",
        figureNote: "Here 60° is elevation measured from the horizontal plane, not the angle from the z-axis.",
        steps: [
          "Fxy = 800 cos60° = 400 N.",
          "Fz = 800 sin60° = 692.82 N.",
          "Fx = 400 cos30° = 346.41 N.",
          "Fy = −400 sin30° = −200 N.",
          "Check: √(346.41² + (−200)² + 692.82²) = 800 N."
        ],
        answer: "F = (346i − 200j + 693k) N."
      },
      {
        ref: "Hibbeler F2–16", page: "p. 51",
        title: "Resolve a force using elevation and a 3–4–5 plan triangle",
        prompt: "A 50-lb force is inclined 45° above the x-y plane. Its horizontal projection follows the 3–4–5 triangle shown, with the x component negative and the y component positive. Express the force as a Cartesian vector.",
        method: "Separate the vertical component and horizontal projection using elevation, then apply the signed 3–4–5 plan ratios.",
        diagram: "3d-f216",
        figureNote: "The plan projection has negative x and positive y components; the vertical component is positive.",
        steps: [
          "Fz = 50 sin45° = 35.36 lb.",
          "Fxy = 50 cos45° = 35.36 lb.",
          "|Fx| = (3/5)(35.36) = 21.21 lb and |Fy| = (4/5)(35.36) = 28.28 lb.",
          "Apply the directions: Fx = −21.21 lb and Fy = +28.28 lb.",
          "F = (−21.21i + 28.28j + 35.36k) lb. Its magnitude checks to 50 lb."
        ],
        answer: "F = (−21.2i + 28.3j + 35.4k) lb."
      },
      {
        ref: "Hibbeler F2–17", page: "p. 51",
        title: "Resolve an inclined force with a 60° plan angle",
        prompt: "A 750-N force is inclined 45° above the x-y plane. Its horizontal projection makes 60° with +x toward −y. Express the force as a Cartesian vector.",
        method: "Separate the vertical and horizontal components using the 45° elevation, then resolve the horizontal projection using the plan angle.",
        diagram: "3d-f217",
        figureNote: "The horizontal projection points into the +x,−y quadrant, so Fy is negative; the elevation gives a positive z component.",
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
    subtitle: "Five distinct Cartesian-vector problems: component magnitudes, a known horizontal projection, adding two forces, and adding three forces.",
    items: [
      {
        ref: "Hibbeler 2–60", page: "p. 52",
        title: "Find three component magnitudes from two coordinate direction angles",
        prompt: "A force has magnitude 80 lb and acts in the octant shown. Its coordinate direction angles are α = 60° and β = 45°. Determine the magnitudes of its x, y, and z components.",
        method: "Use Fx = F cosα and Fy = F cosβ, then use the 3D magnitude equation to find the remaining component.",
        diagram: "3d-260",
        figureNote: "The question asks for component magnitudes; the component signs and directions follow the octant shown.",
        steps: [
          "|Fx| = 80 cos60° = 40.0 lb.",
          "|Fy| = 80 cos45° = 56.57 lb.",
          "|Fz| = √(80² − 40² − 56.57²) = 40.0 lb.",
          "The three component magnitudes are 40.0 lb, 56.6 lb, and 40.0 lb.",
          "Check: √(40² + 56.57² + 40²) = 80 lb."
        ],
        answer: "|Fx| = 40.0 lb, |Fy| = 56.6 lb, |Fz| = 40.0 lb."
      },
      {
        ref: "Hibbeler 2–61", page: "p. 52",
        title: "Determine component magnitudes from two specified coordinate angles",
        prompt: "A bolt is subjected to an 80-N force. Its coordinate direction angles are α = 60° and γ = 45°. Determine the magnitudes of its x, y, and z components.",
        method: "Use the known direction cosines for x and z, then use the vector-magnitude equation for the remaining y component.",
        diagram: "3d-261",
        figureNote: "The force lies in the +x, −y, +z octant. The question asks for component magnitudes; retain these signs when writing the Cartesian vector.",
        steps: [
          "The x-component magnitude is |Fx| = 80 cos60° = 40.0 N. From the figure its direction is +x, so Fx = +40.0 N.",
          "The z-component magnitude is |Fz| = 80 cos45° = 56.57 N. Its direction is +z, so Fz = +56.57 N.",
          "The remaining component magnitude is |Fy| = √(80² − 40² − 56.57²) = 40.0 N. The figure shows it acting opposite +y, so Fy = −40.0 N.",
          "The direction angle with +y is therefore β = cos⁻¹(Fy/F) = cos⁻¹(−40/80) = 120°. The required magnitudes are |Fx| = 40.0 N, |Fy| = 40.0 N, and |Fz| = 56.6 N.",
          "Signed-vector check: F = (40i − 40j + 56.57k) N and √(40² + (−40)² + 56.57²) = 80 N."
        ],
        answer: "|Fx| = 40.0 N, |Fy| = 40.0 N, |Fz| = 56.6 N; F = (40i − 40j + 56.6k) N."
      },
      {
        ref: "Hibbeler 2–62", page: "p. 52",
        title: "Find a 3D force from its horizontal projection",
        prompt: "The component of F in the x-y plane is 7 kN. The force is inclined 30° above that plane, and its horizontal projection is 40° from +x toward −y. Determine |F| and its coordinate direction angles.",
        method: "Use the elevation to recover the full magnitude, resolve the plan projection, and then calculate the coordinate direction angles.",
        diagram: "3d-262",
        figureNote: "The 30° angle is measured between F and the horizontal plane. The 40° plan angle is measured from +x toward −y.",
        steps: [
          "Fxy = 7 kN and Fxy = F cos30°. Thus F = 7/cos30° = 8.083 kN.",
          "Fz = F sin30° = 4.041 kN.",
          "Fx = 7 cos40° = 5.362 kN; Fy = −7 sin40° = −4.500 kN.",
          "α = cos⁻¹(5.362/8.083) = 48.4°; β = cos⁻¹(−4.500/8.083) = 123.8°; γ = cos⁻¹(4.041/8.083) = 60.0°.",
          "Check: √(5.362² + (−4.500)² + 4.041²) = 8.083 kN. The negative y component makes β obtuse."
        ],
        answer: "F = (5.362i − 4.500j + 4.041k) kN; |F| = 8.083 kN; α = 48.4°, β = 123.8°, γ = 60.0°."
      },
      {
        ref: "Hibbeler 2–65", page: "p. 53",
        title: "Add two spatial forces with different 3D angle descriptions",
        prompt: "A screw eye is subjected to F1 = 300 N and F2 = 500 N. For F1, use the 60° inclination and 45° plan angle shown in the figure. For F2, the figure gives 60° with +x, 45° with +y and 120° with +z. Express both forces in Cartesian vector form, then find the resultant, its magnitude and its coordinate direction angles.",
        method: "Use the plan-angle projection and vertical component for F1. Use coordinate direction cosines for F2. Then add the Cartesian components.",
        diagram: "3d-265",
        figureNote: "The marked angles describe two different constructions: F1 uses an inclination plus a plan direction, while F2 uses coordinate direction angles. Do not apply the same formula to both forces.",
        steps: [
          "For F1, its horizontal projection is 300 cos60° = 150 N and its vertical component is 300 sin60° = 259.81 N.",
          "The plan angle is 45° from +y toward −x: F1x = −150 sin45° = −106.07 N and F1y = 150 cos45° = 106.07 N. Thus F1 = (−106.07i + 106.07j + 259.81k) N.",
          "For F2, use coordinate direction cosines: F2 = 500(cos60° i + cos45° j + cos120° k) = (250i + 353.55j − 250k) N.",
          "Add components: FR = F1 + F2 = (143.93i + 459.62j + 9.81k) N.",
          "|FR| = √(143.93² + 459.62² + 9.81²) = 481.73 N ≈ 482 N.",
          "The resultant direction angles are α = cos⁻¹(143.93/481.73) = 72.6°, β = cos⁻¹(459.62/481.73) = 17.4°, and γ = cos⁻¹(9.81/481.73) = 88.8°."
        ],
        answer: "F1 = (−106i + 106j + 260k) N; F2 = (250i + 354j − 250k) N; FR = (144i + 460j + 9.81k) N; |FR| = 482 N; α = 72.6°, β = 17.4°, γ = 88.8°"
      },
      {
        ref: "Hibbeler 2–74", page: "p. 54",
        title: "Find a resultant from three forces with three different spatial descriptions",
        prompt: "For the shared diagram in Problems 2–73/74, F1 = 90 N follows the 3–4–5 triangle in the x-z plane, F2 = 150 N is inclined 60° above the x-y plane and its plan projection is 45° from +y toward +x, and F3 = 200 N acts along +z. Determine the resultant magnitude and its coordinate direction angles.",
        method: "Resolve F1 from a direction triangle, F2 from its elevation above the x-y plane and plan projection, and F3 directly along the z-axis.",
        diagram: "3d-274",
        figureNote: "F2 has a 60° elevation measured from the horizontal plane; it is not a 60° angle from +z. Its plan angle is measured from +y toward +x.",
        steps: [
          "For F1, the x-z 3–4–5 triangle gives Fx1 = (4/5)(90) = 72 N and Fz1 = (3/5)(90) = 54 N. So F1 = (72i + 54k) N.",
          "For F2, its elevation is 60° above the x-y plane: F2xy = 150 cos60° = 75 N and F2z = 150 sin60° = 129.90 N.",
          "Its plan angle is 45° from +y toward +x: Fx2 = 75 sin45° = 53.03 N and Fy2 = 75 cos45° = 53.03 N. Thus F2 = (53.03i + 53.03j + 129.90k) N.",
          "F3 = 200k N. The resultant is FR = (125.03i + 53.03j + 383.90k) N.",
          "|FR| = 407.2 N; α = cos⁻¹(125.03/407.2) = 72.1°, β = cos⁻¹(53.03/407.2) = 82.5°, γ = cos⁻¹(383.90/407.2) = 19.5°."
        ],
        answer: "FR = (125.03i + 53.03j + 383.90k) N; |FR| = 407.2 N; α = 72.1°, β = 82.5°, γ = 19.5°."
      }
    ]
  }
];
function Diagram({ kind, label, id }: { kind: string; label: string; id: string }) {
  const safe = id.replace(/[^a-zA-Z0-9]/g, "");
  const marker = "forceArrow" + safe;
  const marker2 = marker + "b";
  const marker3 = marker + "c";
  if (kind.startsWith("2d-")) {
    const data: Record<string, { vectors: { x: number; y: number; text: string; color: string }[]; note: string; triangles?: string }> = {
      "2d-232": { vectors: [{x:112,y:-112,text:"F₁ = 200 N · 45° from +y",color:"#2464a6"},{x:156,y:90,text:"F₂ = 150 N · 30° below +x",color:"#b87922"}], note:"2D x-y components; angles are referenced to the axes shown" },
      "2d-233": { vectors: [{x:150,y:-86,text:"400 N · 30°",color:"#2464a6"},{x:135,y:135,text:"800 N · 45° from −y",color:"#b87922"}], note:"Both forces act in the x-y plane; the second vector is in quadrant IV" },
      "2d-238": { vectors: [{x:90,y:-120,text:"F₁ = 50 N",color:"#2464a6"},{x:-30,y:112,text:"F₂ = 80 N",color:"#b87922"},{x:220,y:0,text:"F₃ = 30 N",color:"#2c8b75"}], note:"F₁ uses a 3-4-5 triangle; F₂ is 15° left of downward y" },
      "2d-243": { vectors: [{x:140,y:105,text:"F₁ = 850 N",color:"#2464a6"},{x:-70,y:121,text:"F₂ = 625 N",color:"#b87922"},{x:-105,y:-105,text:"F₃ = 750 N",color:"#2c8b75"}], note:"The three forces occupy quadrants IV, III, and II respectively" },
      "2d-244": { vectors: [{x:210,y:0,text:"30 lb",color:"#2464a6"},{x:96,y:-128,text:"40 lb · 3:4:5",color:"#b87922"},{x:55,y:132,text:"91 lb · 5:12:13",color:"#2c8b75"}], note:"The direction triangles give component ratios directly" }
    };
    const spec=data[kind];
    const ox=145,oy=150;
    const pts=spec.vectors.map(v=>({x:ox+v.x,y:oy+v.y}));
    return <svg className="fv-svg" viewBox="0 0 520 290" role="img" aria-label={label}>
      <defs>
        <marker id={marker} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2464a6"/></marker>
        <marker id={marker2} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#b87922"/></marker>
        <marker id={marker3} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2c8b75"/></marker>
      </defs>
      <path d="M45 150 H480 M145 260 V22" stroke="#52677e" strokeWidth="2" fill="none"/>
      <path d="M480 150 l-11 -6 v12 z M145 22 l-6 11 h12 z" fill="#52677e"/>
      <g fill="#344f6b" fontSize="15" fontWeight="700"><text x="485" y="155">+x</text><text x="154" y="23">+y</text><text x="126" y="171">O</text></g>
      {spec.vectors.map((v,i)=><g key={i}>
        <path d={"M "+ox+" "+oy+" L "+pts[i].x+" "+pts[i].y} fill="none" stroke={v.color} strokeWidth="4" markerEnd={"url(#"+(i===0?marker:i===1?marker2:marker3)+")"}/>
        <path d={"M "+pts[i].x+" "+pts[i].y+" V "+oy+" H "+ox} fill="none" stroke={v.color} strokeWidth="1.6" strokeDasharray="5 5" opacity=".55"/>
        <text x={Math.max(12,Math.min(380,pts[i].x+(v.x>=0?10:-90)))} y={Math.max(25,Math.min(276,pts[i].y+(v.y<0?-13:22)))} fill={v.color} fontSize="13" fontWeight="700">{v.text}</text>
      </g>)}
      {kind==="2d-232" && <text x="330" y="258" fill="#667d92" fontSize="13">F₁ angle from +y · F₂ angle below +x</text>}
      {kind==="2d-238" && <text x="310" y="258" fill="#667d92" fontSize="13">Slope triangle: horizontal 3, vertical 4, hypotenuse 5</text>}
      {kind==="2d-243" && <text x="300" y="258" fill="#667d92" fontSize="13">Check the quadrant of the final resultant</text>}
      {kind==="2d-244" && <text x="310" y="258" fill="#667d92" fontSize="13">Component ratios: 3-4-5 and 5-12-13</text>}
      <text x="24" y="282" fill="#71869a" fontSize="11">{spec.note}</text>
    </svg>;
  }
  const basis=(x:number,y:number,z:number)=>({x:145-26*x+25*y,y:177+14*x+9*y-27*z});
  const axisX=basis(4,0,0),axisY=basis(0,5,0),axisZ=basis(0,0,5);
  const vectorData: Record<string,{x:number;y:number;z:number;tag:string;detail:string}> = {
    "3d-f219":{x:-6,y:6,z:3,tag:"rAB",detail:"Δx = −6 m · Δy = +6 m · Δz = +3 m"},
    "3d-f220":{x:-4,y:2,z:4,tag:"AB",detail:"A to B: −4 ft, +2 ft, +4 ft"},
    "3d-f221":{x:2,y:3,z:-6,tag:"rAB",detail:"Cable direction: +2 m, +3 m, −6 m"},
    "3d-f222":{x:-4,y:7,z:-4,tag:"rAB",detail:"Cable direction: −4 m, +7 m, −4 m"},
    "3d-289":{x:5.06,y:-3.61,z:-6.51,tag:"rAB",detail:"F direction: +i, −j, −k · Cable length = 9 m"},
    "3d-p25a":{x:145,y:399,z:424,tag:"F = 600 N",detail:"45° from +z · plan angle 20° from +y"},
    "3d-p25b":{x:240,y:320,z:300,tag:"F = 500 N",detail:"Vertical and plan projections each use 3-4-5"},
    "3d-p25c":{x:346,y:-200,z:693,tag:"F = 800 N",detail:"60° elevation · 30° plan angle from +x toward −y"},
    "3d-f216":{x:-21.2,y:28.3,z:35.4,tag:"F = 50 lb",detail:"45° elevation · plan ratio 3-4-5 · −x,+y"},
    "3d-f217":{x:265,y:-459,z:530,tag:"F = 750 N",detail:"45° elevation · 60° plan angle · +x,−y"},
    "3d-260":{x:40,y:56.6,z:40,tag:"F = 80 lb",detail:"α = 60° · β = 45° · γ = 60°"},
    "3d-261":{x:40,y:-40,z:56.6,tag:"F = 80 N",detail:"α = 60° · γ = 45° · β = 120° (−y)"},
    "3d-262":{x:5.36,y:-4.5,z:4.04,tag:"F",detail:"Fxy = 7 kN · 30° elevation · 40° from +x toward −y"}
  };
  const spec=vectorData[kind];
  if(spec){
    const scaled=(v:number)=>v/Math.max(1,Math.max(Math.abs(spec.x),Math.abs(spec.y),Math.abs(spec.z)))*2.5;
    const end= basis(scaled(spec.x),scaled(spec.y),scaled(spec.z));
    return <svg className="fv-svg" viewBox="0 0 520 300" role="img" aria-label={label}>
      <defs><marker id={marker} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#176b87"/></marker></defs>
      <path d={"M145 177 L"+axisX.x+" "+axisX.y+" M145 177 L"+axisY.x+" "+axisY.y+" M145 177 L"+axisZ.x+" "+axisZ.y} fill="none" stroke="#637b92" strokeWidth="2"/>
      <g fill="#314d68" fontSize="14" fontWeight="700"><text x={axisX.x-15} y={axisX.y+18}>+x</text><text x={axisY.x+4} y={axisY.y+3}>+y</text><text x={axisZ.x-16} y={axisZ.y-8}>+z</text><text x="128" y="196">O</text></g>
      <path d={"M145 177 L"+end.x+" "+end.y} fill="none" stroke="#176b87" strokeWidth="4" markerEnd={"url(#"+marker+")"}/>
      <path d={"M"+end.x+" "+end.y+" L"+basis(scaled(spec.x),0,0).x+" "+basis(scaled(spec.x),0,0).y+" L145 177"} fill="none" stroke="#b87922" strokeWidth="1.7" strokeDasharray="5 5"/>
      <path d={"M"+end.x+" "+end.y+" L"+basis(0,scaled(spec.y),0).x+" "+basis(0,scaled(spec.y),0).y} fill="none" stroke="#b87922" strokeWidth="1.7" strokeDasharray="5 5"/>
      <g fill="#155a70" fontSize="16" fontWeight="800"><text x={Math.min(410,end.x+14)} y={Math.max(28,end.y-10)}>{spec.tag}</text></g>
      <g fill="#526b81" fontSize="13"><text x="275" y="252">{spec.detail}</text></g>
      {kind==="3d-f220" && <g fill="#9b6d1c" fontSize="12"><text x="52" y="272">4 ft x-offset</text><text x="175" y="286">2 ft y-offset · 4 ft height</text></g>}
      {kind==="3d-289" && <g fill="#9b6d1c" fontSize="12"><text x="290" y="270">x = 5.06 m</text><text x="290" y="286">y = 3.61 m · z = 6.51 m</text></g>}
    </svg>;
  }
  if(kind==="3d-265"||kind==="3d-274"){
    const origin = {x:145,y:177};
    const actual = kind==="3d-265"
      ? [
          {x:-106.07,y:106.07,z:259.81,name:"F₁ = 300 N",color:"#176b87"},
          {x:250,y:353.55,z:-250,name:"F₂ = 500 N",color:"#b87922"}
        ]
      : [
          {x:72,y:0,z:54,name:"F₁ = 90 N",color:"#176b87"},
          {x:53.03,y:53.03,z:129.90,name:"F₂ = 150 N",color:"#b87922"},
          {x:0,y:0,z:200,name:"F₃ = 200 N",color:"#2c8b75"}
        ];
    const scale = kind==="3d-265" ? 0.0062 : 0.012;
    const positions = actual.map(v => ({
      ...v,
      tip:basis(v.x*scale,v.y*scale,v.z*scale),
      plan:basis(v.x*scale,v.y*scale,0)
    }));
    return <svg className="fv-svg" viewBox="0 0 520 300" role="img" aria-label={label}>
      <defs>
        <marker id={marker} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#176b87"/></marker>
        <marker id={marker2} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#b87922"/></marker>
        <marker id={marker3} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#2c8b75"/></marker>
      </defs>
      <path d={"M145 177 L"+axisX.x+" "+axisX.y+" M145 177 L"+axisY.x+" "+axisY.y+" M145 177 L"+axisZ.x+" "+axisZ.y} fill="none" stroke="#637b92" strokeWidth="2"/>
      <g fill="#314d68" fontSize="13" fontWeight="700"><text x={axisX.x-15} y={axisX.y+18}>+x</text><text x={axisY.x+4} y={axisY.y+3}>+y</text><text x={axisZ.x-16} y={axisZ.y-8}>+z</text><text x="128" y="196">O</text></g>
      {positions.map((v,i)=><g key={v.name}>
        <path d={"M"+origin.x+" "+origin.y+" L"+v.plan.x+" "+v.plan.y+" L"+v.tip.x+" "+v.tip.y} fill="none" stroke={v.color} strokeWidth="1.7" strokeDasharray="5 4" opacity=".7"/>
        <path d={"M"+origin.x+" "+origin.y+" L"+v.tip.x+" "+v.tip.y} fill="none" stroke={v.color} strokeWidth="3.8" markerEnd={"url(#"+(i===0?marker:i===1?marker2:marker3)+")"}/>
      </g>)}
      {kind==="3d-265" ? <g fill="#314d68" fontSize="12" fontWeight="700">
        <text x="290" y="54">F₁: −x, +y, +z</text>
        <text x="290" y="73">F₂: +x, +y, −z</text>
        <text x="290" y="108">Dashed lines show</text>
        <text x="290" y="126">horizontal projections</text>
        <text x="24" y="278">F₁ = (−106i + 106j + 260k) N</text>
        <text x="24" y="294">F₂ = (250i + 354j − 250k) N</text>
      </g> : <g fill="#314d68" fontSize="12" fontWeight="700">
        <text x="285" y="54">F₁: +x, 0y, +z</text>
        <text x="285" y="73">F₂: +x, +y, +z</text>
        <text x="285" y="92">F₃: +z only</text>
        <text x="24" y="278">Add the signed x, y and z components</text>
      </g>}
    </svg>;
  }
  return <svg className="fv-svg" viewBox="0 0 520 300" role="img" aria-label={label}>
    <path d={"M145 177 L"+axisX.x+" "+axisX.y+" M145 177 L"+axisY.x+" "+axisY.y+" M145 177 L"+axisZ.x+" "+axisZ.y} fill="none" stroke="#637b92" strokeWidth="2"/>
    <g fill="#314d68" fontSize="14" fontWeight="700"><text x={axisX.x-15} y={axisX.y+18}>+x</text><text x={axisY.x+4} y={axisY.y+3}>+y</text><text x={axisZ.x-16} y={axisZ.y-8}>+z</text></g>
    <text x="225" y="144" fill="#176b87" fontSize="16" fontWeight="800">{label}</text>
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
        <p className="fv-study-instruction"><b>Study method:</b> Read the question and diagram, choose your method, work the calculation yourself, and only then reveal the full solution.</p>
        <div className="fv-jump-links">
          {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.number}. {section.title}</a>)}
        </div>
      </section>
      <section className="fv-source-note">
        <strong>Notation used below</strong>
        <span>i, j, k are unit vectors along +x, +y, +z. Component signs describe direction. Angles are measured from the axis or plane stated in each question. Diagrams are redrawn schematics and are not to scale.</span>
      </section>

      <section className="fv-method-guide" aria-label="Essential force-vector methods">
        <div className="fv-method-guide-head">
          <span className="eyebrow">METHOD AND FORMULA GUIDE</span>
          <h2>Choose the method that matches the diagram</h2>
          <p>Start by identifying whether the drawing is 2D or 3D, where each angle is measured from, and which way the force arrow points.</p>
        </div>
        <div className="fv-guide-grid">
          <article>
            <span className="fv-guide-tag">2D RESULTANTS</span>
            <h3>Rectangular components</h3>
            <p>Resolve each force along the selected x-y axes and add like components.</p>
            <div className="fv-formula">Rₓ = ΣFₓ　 Rᵧ = ΣFᵧ</div>
            <div className="fv-formula">R = √(Rₓ² + Rᵧ²)</div>
            <p className="fv-guide-foot">Use the signs of Rₓ and Rᵧ to locate the quadrant before reporting the angle.</p>
          </article>
          <article>
            <span className="fv-guide-tag">3D POSITION VECTORS</span>
            <h3>Head minus tail</h3>
            <p>For a vector from A to B, subtract A&apos;s coordinates from B&apos;s coordinates.</p>
            <div className="fv-formula">rAB = (xB−xA)i + (yB−yA)j + (zB−zA)k</div>
            <div className="fv-formula">uAB = rAB / |rAB|　 F = FuAB</div>
            <p className="fv-guide-foot">The unit vector is dimensionless. The force vector has force units.</p>
          </article>
          <article>
            <span className="fv-guide-tag">TRANSVERSE AND AZIMUTH</span>
            <h3>Check the angle reference</h3>
            <p>For transverse angle φ measured from +z and plan angle θ from +x:</p>
            <div className="fv-formula">Fz = F cosφ　 Fxy = F sinφ</div>
            <div className="fv-formula">Fx = F sinφ cosθ</div>
            <div className="fv-formula">Fy = F sinφ sinθ</div>
            <p className="fv-guide-foot">For elevation ε measured from the x-y plane, instead use Fz = F sinε and Fxy = F cosε.</p>
          </article>
          <article>
            <span className="fv-guide-tag">GENERAL 3D FORCES</span>
            <h3>Cartesian vectors</h3>
            <p>Use coordinate direction angles α, β, γ measured from the positive axes.</p>
            <div className="fv-formula">F = Fcosα i + Fcosβ j + Fcosγ k</div>
            <div className="fv-formula">cos²α + cos²β + cos²γ = 1</div>
            <p className="fv-guide-foot">Add all i-components, all j-components, and all k-components separately.</p>
          </article>
        </div>
        <div className="fv-check-strip">
          <b>Before accepting a final answer, check:</b>
          <span>1. Angle reference</span><span>2. Component signs</span><span>3. Units</span><span>4. Magnitude</span><span>5. Resultant quadrant or 3D direction angles</span>
        </div>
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
                  <details className="fv-solution">
                    <summary>Reveal step-by-step solution</summary>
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
        <p>Source: R. C. Hibbeler, Engineering Mechanics: Statics and Dynamics, 14th edition (2016), Chapter 2, printed pages 40–54 and 64–65. Problem statements have been paraphrased for study; diagrams are original schematics redrawn from the question data, not publisher artwork.</p>
      </section>
      <footer><span>Understanding the Fundamentals of Basic Mechanics</span><span>Engineering Statics · Chapter 2 practice</span></footer>
    </main>
  );
}
