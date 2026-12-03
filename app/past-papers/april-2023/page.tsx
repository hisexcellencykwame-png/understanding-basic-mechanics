import Link from "next/link";
import "./past-paper.css";

function FigureOneA() {
  return (
    <svg viewBox="0 0 720 390" role="img" aria-label="Two-dimensional concurrent forces F1, F2 and F3 resolved on x and y axes">
      <defs>
        <marker id="f1a-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#176b87"/></marker>
        <marker id="f1a-axis" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L7 4 L0 8 Z" fill="#314b66"/></marker>
      </defs>
      <g stroke="#314b66" strokeWidth="2" fill="none"><path d="M80 190 H650" markerEnd="url(#f1a-axis)"/><path d="M360 350 V24" markerEnd="url(#f1a-axis)"/></g>
      <g fill="#314b66" fontSize="19" fontWeight="700"><text x="662" y="196">+x</text><text x="372" y="27">+y</text><text x="370" y="211">O</text></g>
      <g stroke="#176b87" strokeWidth="5" fill="none" strokeLinecap="round" markerEnd="url(#f1a-arrow)">
        <path d="M360 190 L560 340"/>
        <path d="M360 190 L230 360"/>
        <path d="M360 190 L155 35"/>
      </g>
      <g fill="#14566e" fontSize="18" fontWeight="700">
        <text x="550" y="365">F₁ = 850 N</text>
        <text x="92" y="368">F₂ = 625 N</text>
        <text x="48" y="35">F₃ = 750 N</text>
      </g>
      <g stroke="#b17a21" strokeWidth="2.5" fill="none">
        <path d="M360 190 L520 310 M360 190 L520 190 M520 190 L520 310" strokeDasharray="6 5"/>
        <path d="M360 190 L310 190 L310 240" strokeDasharray="5 5"/>
        <path d="M360 190 L360 70 L240 70" strokeDasharray="5 5"/>
      </g>
      <g fill="#916313" fontSize="16" fontWeight="700"><text x="493" y="212">4</text><text x="533" y="255">3</text><text x="535" y="302">5</text><text x="302" y="220">30°</text><text x="275" y="88">45°</text></g>
      <g fill="#61758a" fontSize="14"><text x="430" y="160">3–4–5 direction triangle</text><text x="400" y="44">F₃ is 45° left of +y</text><text x="390" y="375">F₂ is 30° left of −y</text></g>
    </svg>
  );
}

function FigureOneB() {
  return (
    <svg viewBox="0 0 720 390" role="img" aria-label="Three-dimensional six metre boom AB with cable from B to elevated point C offset one metre sideways and 2.4 metres vertically">
      <defs><marker id="f1b-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#176b87"/></marker><marker id="f1b-axis" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L7 4 L0 8 Z" fill="#314b66"/></marker></defs>
      <g stroke="#314b66" strokeWidth="2" fill="none"><path d="M135 295 L625 345" markerEnd="url(#f1b-axis)"/><path d="M135 295 V42" markerEnd="url(#f1b-axis)"/><path d="M135 295 L45 350" strokeDasharray="6 5" markerEnd="url(#f1b-axis)"/></g>
      <g fill="#314b66" fontSize="18" fontWeight="700"><text x="633" y="350">+x</text><text x="145" y="35">+y</text><text x="25" y="365">+z</text><text x="115" y="317">A</text><text x="122" y="278">O</text></g>
      <path d="M135 295 L545 337" stroke="#536b82" strokeWidth="10" strokeLinecap="round"/>
      <path d="M545 337 L360 80" stroke="#176b87" strokeWidth="5" fill="none" markerEnd="url(#f1b-arrow)"/>
      <path d="M135 295 L360 80" stroke="#b5c4d3" strokeWidth="2" strokeDasharray="6 6" fill="none"/>
      <path d="M360 80 V205" stroke="#b17a21" strokeWidth="2" strokeDasharray="5 5"/>
      <path d="M135 295 L360 295" stroke="#b17a21" strokeWidth="2" strokeDasharray="5 5"/>
      <g fill="#14566e" fontSize="18" fontWeight="700"><text x="557" y="351">B</text><text x="347" y="64">C</text><text x="415" y="192">Tᵦ꜀ = 2.5 kN</text></g>
      <g stroke="#b17a21" strokeWidth="2" fill="none"><path d="M150 325 L535 365"/><path d="M535 355 L535 376"/><path d="M150 315 L150 336"/><path d="M370 77 L410 54 L410 204"/><path d="M365 80 L390 93"/></g>
      <g fill="#916313" fontSize="16" fontWeight="700"><text x="325" y="362">6 m</text><text x="415" y="75">2.4 m vertical</text><text x="170" y="118">1 m lateral offset</text></g>
      <g stroke="#b17a21" strokeWidth="2" strokeDasharray="5 5"><path d="M135 295 L360 80"/><path d="M360 80 L360 295"/></g>
      <text x="170" y="270" fill="#61758a" fontSize="14">x along AB; y vertical; z lateral</text>
    </svg>
  );
}

function FigureTwo() {
  return (
    <svg viewBox="0 0 900 390" role="img" aria-label="Two-dimensional pin-jointed truss with a pin support at A and a roller support at E, five bottom joints, three upper joints, vertical and diagonal members, and applied loads">
      <defs><marker id="truss-load" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#b54b3b"/></marker><marker id="truss-left" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#b54b3b"/></marker><marker id="truss-reaction" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#176b87"/></marker></defs>
      <g stroke="#254d75" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 285 L260 285 L420 285 L580 285 L740 285"/>
        <path d="M260 105 L420 105 L580 105"/>
        <path d="M100 285 L260 105 M260 105 V285 M260 285 L420 105 M420 105 V285 M260 105 H580 M420 105 L580 285 M580 105 V285 M580 105 L740 285"/>
      </g>
      <g fill="#254d75" fontSize="17" fontWeight="700"><text x="83" y="310">A</text><text x="250" y="310">B</text><text x="410" y="310">C</text><text x="570" y="310">D</text><text x="740" y="310">E</text><text x="250" y="91">F</text><text x="410" y="91">G</text><text x="570" y="91">H</text></g>
      <g stroke="#b54b3b" strokeWidth="3" fill="none" markerEnd="url(#truss-load)">
        <path d="M260 26 V91"/><path d="M420 26 V91"/><path d="M580 26 V91"/>
      </g>
      <g fill="#a13f32" fontSize="17" fontWeight="700"><text x="222" y="22">10 kN</text><text x="382" y="22">16 kN</text><text x="542" y="22">16 kN</text></g>
      <path d="M675 105 H580" stroke="#b54b3b" strokeWidth="3" fill="none" markerEnd="url(#truss-left)"/><text x="678" y="98" fill="#a13f32" fontSize="17" fontWeight="700">8 kN left</text>
      <g stroke="#254d75" strokeWidth="2.5" fill="#edf3f8"><path d="M100 290 L80 322 H120 Z"/><path d="M740 290 L720 322 H760 Z"/></g>
      <g stroke="#8799aa" strokeWidth="2"><path d="M65 325 H135 M705 332 H775"/></g>
      <g stroke="#8799aa" strokeWidth="2" fill="#edf3f8"><circle cx="730" cy="327" r="5"/><circle cx="750" cy="327" r="5"/></g>
      <g stroke="#176b87" strokeWidth="3" fill="none" markerEnd="url(#truss-reaction)"><path d="M100 285 H174"/><path d="M100 285 V224"/><path d="M740 285 V224"/></g>
      <g fill="#176b87" fontSize="14" fontWeight="700"><text x="145" y="270">Aₓ = 8</text><text x="108" y="230">Aᵧ = 22.5</text><text x="750" y="230">Eᵧ = 19.5</text></g>
      <path d="M500 66 V326" stroke="#b54b3b" strokeWidth="3" strokeDasharray="8 6"/>
      <text x="510" y="150" fill="#a13f32" fontSize="14" fontWeight="700">Section</text><text x="510" y="169" fill="#a13f32" fontSize="14" fontWeight="700">GH, GD, CD</text>
      <g fill="#a16e18" fontSize="13" fontWeight="700"><text x="168" y="198">AF</text><text x="180" y="300">AB</text><text x="485" y="300">CD</text><text x="492" y="213">GD</text><text x="475" y="94">GH</text></g>
      <g stroke="#b17a21" strokeWidth="1.8" fill="none"><path d="M100 348 H260 M260 348 H420 M420 348 H580 M580 348 H740"/><path d="M100 340 V357 M260 340 V357 M420 340 V357 M580 340 V357 M740 340 V357"/></g>
      <g fill="#916313" fontSize="15" fontWeight="700"><text x="166" y="374">4 m</text><text x="326" y="374">4 m</text><text x="486" y="374">4 m</text><text x="646" y="374">4 m</text><text x="44" y="190">6 m</text></g>
    </svg>
  );
}

function FigureThree() {
  return (
    <svg viewBox="0 0 720 440" role="img" aria-label="Free-body diagram of an eight metre pole with weight at its midpoint, three ball-and-socket reactions at O, two cable tensions, and a 40 kilonewton horizontal force at five metres; anchor coordinates C equals 4, 3, 0 and D equals minus 2, 1, 0">
      <defs>
        <marker id="p3-axis" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L7 4 L0 8 Z" fill="#314b66"/></marker>
        <marker id="p3-load" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#b54b3b"/></marker>
        <marker id="p3-cable" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L7 4 L0 8 Z" fill="#176b87"/></marker>
        <marker id="p3-reaction" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L7 4 L0 8 Z" fill="#2d68b2"/></marker>
      </defs>
      <g stroke="#314b66" strokeWidth="1.8" fill="none">
        <path d="M250 330 L105 405" markerEnd="url(#p3-axis)"/>
        <path d="M250 330 H625" markerEnd="url(#p3-axis)"/>
        <path d="M250 330 V38" markerEnd="url(#p3-axis)"/>
      </g>
      <g fill="#314b66" fontSize="16" fontWeight="700">
        <text x="86" y="420">+x</text><text x="632" y="336">+y</text><text x="262" y="39">+z</text>
        <text x="232" y="354">O</text>
      </g>

      <path d="M250 330 V54" stroke="#254d75" strokeWidth="15" strokeLinecap="round"/>
      <path d="M250 222 L212 406" stroke="#176b87" strokeWidth="4.5" fill="none" markerEnd="url(#p3-cable)"/>
      <path d="M250 54 L364 292" stroke="#176b87" strokeWidth="4.5" fill="none" markerEnd="url(#p3-cable)"/>

      <g fill="#254d75" fontSize="16" fontWeight="700">
        <text x="265" y="226">A (0,0,3)</text>
        <text x="265" y="51">B (0,0,8)</text>
        <text x="163" y="427">C (4,3,0)</text>
        <text x="375" y="294">D (−2,1,0)</text>
      </g>
      <g fill="#176b87" fontSize="14" fontWeight="700">
        <text x="154" y="315">T_AC</text>
        <text x="319" y="151">T_BD</text>
      </g>

      <g stroke="#b54b3b" strokeWidth="3.5" fill="none" markerEnd="url(#p3-load)">
        <path d="M420 150 H250"/>
        <path d="M250 190 V244"/>
      </g>
      <text x="342" y="137" fill="#a13f32" fontSize="16" fontWeight="700">40 kN in −y</text>
      <text x="342" y="157" fill="#a13f32" fontSize="13">at z = 5 m</text>
      <text x="264" y="239" fill="#a13f32" fontSize="14" fontWeight="700">W = 19.62 kN</text>

      <g stroke="#2d68b2" strokeWidth="3" fill="none" markerEnd="url(#p3-reaction)">
        <path d="M250 330 L211 350"/>
        <path d="M250 330 L298 330"/>
        <path d="M250 330 L250 282"/>
      </g>
      <g fill="#2d68b2" fontSize="13" fontWeight="700">
        <text x="184" y="365">O_x</text>
        <text x="302" y="326">O_y</text>
        <text x="257" y="278">O_z</text>
      </g>

      <g stroke="#b17a21" strokeWidth="1.8" fill="none">
        <path d="M218 330 V222 M213 330 H223 M213 222 H223"/>
        <path d="M218 222 V150 M213 150 H223"/>
        <path d="M218 150 V54 M213 54 H223"/>
      </g>
      <g fill="#916313" fontSize="14" fontWeight="700">
        <text x="177" y="282">3 m</text><text x="177" y="190">2 m</text><text x="177" y="102">3 m</text>
      </g>

      <g stroke="#b17a21" strokeWidth="1.7" fill="none" strokeDasharray="5 4">
        <path d="M250 330 L98 406 L212 406"/>
        <path d="M250 330 L326 292 L364 292"/>
      </g>
      <g fill="#916313" fontSize="13" fontWeight="700">
        <text x="122" y="393">4 m (+x)</text><text x="177" y="420">3 m (+y)</text>
        <text x="282" y="294">2 m (−x)</text><text x="326" y="319">1 m (+y)</text>
      </g>

      <g fill="#edf3f8" stroke="#254d75" strokeWidth="2">
        <rect x="188" y="400" width="48" height="10" rx="2" transform="rotate(-8 212 405)"/>
        <rect x="340" y="286" width="48" height="10" rx="2" transform="rotate(-8 364 291)"/>
      </g>
      <circle cx="250" cy="330" r="10" fill="#dce9f8" stroke="#254d75" strokeWidth="3"/>
      <text x="395" y="407" fill="#61758a" fontSize="13">Blue arrows at O show assumed positive reaction directions.</text>
    </svg>
  );
}

export default function April2023PastPaperPage() {
  return (
    <main className="pastpaper-page">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Understanding Basic Mechanics home"><span className="brand-mark">∑</span><span>UNDERSTANDING <b>BASIC MECHANICS</b></span></Link>
        <nav><Link href="/">Course units</Link><a href="#two-dimensional">2D force problems</a><a href="#three-dimensional">3D force problems</a></nav>
      </header>

      <section className="pastpaper-hero">
        <span className="eyebrow">PAST EXAMINATION · APRIL 2023</span>
        <h1>Mechanics (Statics): 2D and 3D Force Analysis</h1>
        <p>Worked solutions to the force-system, boom-and-cable, truss and spatial-pole diagrams from the University of Mines and Technology examination paper.</p>
        <div className="pastpaper-meta"><span>Course: EL/CE/GL/GM/ES 167</span><span>MC 1 (SRID)</span><span>Solution guide</span></div>
        <div className="pastpaper-links"><a className="primary-button" href="#two-dimensional">Start with 2D problems ↓</a><a className="secondary-button" href="#three-dimensional">Go to 3D problems ↓</a></div>
      </section>

      <section className="solution-intro">
        <h2>How to use these solutions</h2>
        <p>Each diagram is redrawn to make the dimensions, directions and member labels easier to read. Work through the free-body diagram or vector geometry first, then follow the equations. The 2D examples use x-y components; the 3D examples use position vectors and Cartesian unit vectors. The coordinate systems are not mixed.</p>
        <div className="important-note"><b>Sign convention:</b> In the 2D examples, right and upward are positive unless stated otherwise. In the 3D examples, the positive axes are stated beside each problem. A negative member force means compression when tension was assumed positive.</div>
      </section>

      <section id="two-dimensional" className="problem-section">
        <div className="section-kicker">PART B · FIGURE 1a</div>
        <h2>Problem 1 — Resultant of three concurrent forces (2D)</h2>
        <p className="source-reference">Source: April 2023 examination, page 2, Figure 1a. The required direction is measured anticlockwise from the positive x-axis.</p>
        <div className="exam-figure"><FigureOneA/><p className="figure-caption">Figure 1a redrawn in the original two-dimensional x-y plane. The small 3-4-5 triangle defines the direction of F₁.</p></div>
        <div className="important-note"><b>Question 1(a) — Common methods for finding a resultant:</b> (1) graphical vector addition using the parallelogram or force-polygon method; (2) analytical resolution into rectangular components and summation; (3) vector addition using unit vectors in Cartesian coordinates. For this 2D figure, the component method is the clearest and most accurate.</div>
        <div className="solution-block">
          <h3>Step 1 — Resolve each force into x and y components</h3>
          <p>For F₁, the 3-4-5 triangle gives the horizontal ratio 4/5 and vertical ratio 3/5. Its arrow points right and downward.</p>
          <div className="equation-box">
            <p><b>F₁ = 850 N</b></p>
            <p>F₁x = 850(4/5) = <b>+680 N</b></p>
            <p>F₁y = −850(3/5) = <b>−510 N</b></p>
          </div>
          <p>F₂ is 30° to the left of the negative y-axis, so both components are negative.</p>
          <div className="equation-box">
            <p><b>F₂ = 625 N</b></p>
            <p>F₂x = −625 sin 30° = <b>−312.50 N</b></p>
            <p>F₂y = −625 cos 30° = <b>−541.27 N</b></p>
          </div>
          <p>F₃ is 45° to the left of the positive y-axis. Its x-component is negative and its y-component is positive.</p>
          <div className="equation-box">
            <p><b>F₃ = 750 N</b></p>
            <p>F₃x = −750 sin 45° = <b>−530.33 N</b></p>
            <p>F₃y = +750 cos 45° = <b>+530.33 N</b></p>
          </div>
          <h3>Step 2 — Add components to obtain the resultant</h3>
          <div className="equation-box">
            <p>Rₓ = 680 − 312.50 − 530.33 = <b>−162.83 N</b></p>
            <p>Rᵧ = −510 − 541.27 + 530.33 = <b>−520.94 N</b></p>
          </div>
          <h3>Step 3 — Calculate magnitude and direction</h3>
          <div className="equation-box">
            <p>R = √(Rₓ² + Rᵧ²) = √[(-162.83)² + (-520.94)²]</p>
            <p><b>R = 545.79 N</b></p>
            <p>Reference angle = tan⁻¹(|−520.94| / |−162.83|) = 72.64°</p>
            <p>Since Rₓ and Rᵧ are both negative, R is in Quadrant III.</p>
            <p>θ = 180° + 72.64° = <b>252.64° anticlockwise from +x</b></p>
          </div>
          <div className="answer-line"><b>Final answer:</b> Resultant = 545.79 N at 252.64° anticlockwise from the positive x-axis.</div>
          <p className="teaching-tip"><b>Check your understanding:</b> The two negative component sums place the resultant down and left. An answer in Quadrant I or II would therefore be inconsistent with the signs.</p>
        </div>
      </section>

      <section id="three-dimensional" className="problem-section">
        <div className="section-kicker">PART B · FIGURE 1b</div>
        <h2>Problem 2 — Moment of a 3D cable force about A</h2>
        <p className="source-reference">Source: April 2023 examination, page 2, Figure 1b. The boom AB is 6 m long and the cable tension is 2.5 kN.</p>
        <div className="exam-figure"><FigureOneB/><p className="figure-caption">Figure 1b redrawn as a spatial geometry problem. Coordinates are taken with +x along AB, +y vertically upward, and +z laterally; the anchor C is one metre in the −z direction.</p></div>
        <div className="solution-block">
          <h3>Step 1 — Write the position vectors</h3>
          <p>Place A at the origin. With the axes described above, B is six metres along the boom and C is 2.4 m above A with a 1 m lateral offset in the negative z direction.</p>
          <div className="equation-box">
            <p>r<sub>AB</sub> = 6i m</p>
            <p>r<sub>AC</sub> = 0i + 2.4j − 1k m</p>
            <p>r<sub>BC</sub> = r<sub>AC</sub> − r<sub>AB</sub> = <b>−6i + 2.4j − 1k m</b></p>
          </div>
          <h3>Step 2 — Find the cable length and unit vector</h3>
          <div className="equation-box">
            <p>|r<sub>BC</sub>| = √[(-6)² + 2.4² + (-1)²] = √42.76</p>
            <p>|r<sub>BC</sub>| = <b>6.539 m</b></p>
            <p>u<sub>BC</sub> = (−6i + 2.4j − k) / 6.539</p>
            <p>u<sub>BC</sub> = <b>−0.91756i + 0.36702j − 0.15293k</b></p>
          </div>
          <h3>Step 3 — Express the 2.5 kN tension as a Cartesian force</h3>
          <div className="equation-box">
            <p>F<sub>BC</sub> = 2.5u<sub>BC</sub></p>
            <p>F<sub>BC</sub> = <b>−2.2939i + 0.9176j − 0.3823k kN</b></p>
          </div>
          <h3>Step 4 — Calculate the moment about A</h3>
          <p>The force acts at B. Therefore, use the position vector from A to B, not the vector from A to C.</p>
          <div className="equation-box">
            <p>M<sub>A</sub> = r<sub>AB</sub> × F<sub>BC</sub></p>
            <p>= (6i) × (−2.2939i + 0.9176j − 0.3823k)</p>
            <p>= <b>2.2939j + 5.5053k kN·m</b></p>
            <p>|M<sub>A</sub>| = √(2.2939² + 5.5053²) = <b>5.964 kN·m</b></p>
          </div>
          <div className="answer-line"><b>Final answer:</b> M<sub>A</sub> = 2.294j + 5.505k kN·m; magnitude = 5.964 kN·m.</div>
          <p className="teaching-tip"><b>Important 3D lesson:</b> A cable force is tension multiplied by a unit vector along the cable. The moment is then r × F. Do not use the 2D perpendicular-distance shortcut for this spatial geometry unless you have first established the correct perpendicular distance.</p>
        </div>
      </section>

      <section className="problem-section">
        <div className="section-kicker">PART B · FIGURE 2</div>
        <h2>Problem 3 — Plane truss: support reactions and member forces (2D)</h2>
        <p className="source-reference">Source: April 2023 examination, page 3, Figure 2. Supports are a pin at A and a roller at E. The 8 kN horizontal load at H acts to the left.</p>
        <div className="exam-figure"><FigureTwo/><p className="figure-caption">The original plane truss is retained as a two-dimensional pin-jointed structure. Bottom panels are 4 m each and the truss height is 6 m.</p></div>
        <div className="solution-block">
          <h3>Step 1 — Geometry and free-body diagram of the whole truss</h3>
          <p>Take A as the origin. Joint coordinates are A(0,0), B(4,0), C(8,0), D(12,0), E(16,0), F(4,6), G(8,6) and H(12,6), all in metres. The diagonal member length is √(4² + 6²) = √52 = 7.211 m.</p>
          <p>Unknown external reactions: A<sub>x</sub> and A<sub>y</sub> at the pin; E<sub>y</sub> at the roller.</p>
          <h3>Step 2 — Find the support reactions</h3>
          <div className="equation-box">
            <p>ΣFₓ = 0: Aₓ − 8 = 0 → <b>Aₓ = 8 kN right</b></p>
            <p>ΣFᵧ = 0: Aᵧ + Eᵧ − 10 − 16 − 16 = 0</p>
            <p>Aᵧ + Eᵧ = 42 kN</p>
            <p>ΣM<sub>A</sub> = 0: 16Eᵧ − 10(4) − 16(8) − 16(12) + 8(6) = 0</p>
            <p>16Eᵧ − 360 + 48 = 0 → <b>Eᵧ = 19.50 kN up</b></p>
            <p>Aᵧ = 42 − 19.50 = <b>22.50 kN up</b></p>
          </div>
          <h3>Step 3 — Method of joints: member AF and AB</h3>
          <p>At joint A, assume the unknown member forces act away from the joint (tension positive). The diagonal AF has direction ratios 4/√52 horizontally and 6/√52 vertically.</p>
          <div className="equation-box">
            <p>ΣFᵧ = 0: 22.5 + (6/√52)F<sub>AF</sub> = 0</p>
            <p>F<sub>AF</sub> = −22.5√52/6 = −27.04 kN</p>
            <p>Negative sign means <b>AF = 27.04 kN compression</b>.</p>
            <p>ΣFₓ = 0: 8 + F<sub>AB</sub> + (4/√52)(−27.04) = 0</p>
            <p>F<sub>AB</sub> = <b>7.00 kN tension</b>.</p>
          </div>
          <h3>Step 4 — Method of sections: members CD, GD and GH</h3>
          <p>Cut through CD, GD and GH and isolate the right-hand section containing joints D, H and E. Assume the three cut-member forces are tensile on the exposed section.</p>
          <div className="equation-box">
            <p><b>Take moments about D:</b> The lines of action of CD and GD pass through D, so they create no moment about D.</p>
            <p>ΣM<sub>D</sub> = 0: 6F<sub>GH</sub> + 8(6) + 19.5(4) = 0</p>
            <p>6F<sub>GH</sub> + 48 + 78 = 0 → F<sub>GH</sub> = −21.00 kN</p>
            <p><b>GH = 21.00 kN compression.</b></p>
            <p><b>Vertical forces:</b> ΣFᵧ = 0: 19.5 − 16 + (6/√52)F<sub>GD</sub> = 0</p>
            <p>F<sub>GD</sub> = −3.5√52/6 = −4.21 kN → <b>GD = 4.21 kN compression.</b></p>
            <p><b>Horizontal forces:</b> ΣFₓ = 0: −8 − F<sub>CD</sub> − (4/√52)F<sub>GD</sub> − F<sub>GH</sub> = 0</p>
            <p>F<sub>CD</sub> = <b>15.33 kN tension.</b></p>
          </div>
          <div className="answer-line"><b>Final answers:</b> Aₓ = 8 kN right, Aᵧ = 22.5 kN up, Eᵧ = 19.5 kN up; AF compression 27.04 kN; AB tension 7.00 kN; CD tension 15.33 kN; GD compression 4.21 kN; GH compression 21.00 kN.</div>
          <p className="teaching-tip"><b>Examination habit:</b> State whether the assumed cut-member forces are tension or compression. Never report only a magnitude; the question specifically asks for the member state.</p>
        </div>
      </section>

      <section className="problem-section">
        <div className="section-kicker">PART B · FIGURE 3</div>
        <h2>Problem 4 — Spatial pole supported by two cables (3D)</h2>
        <p className="source-reference">Source: April 2023 examination, page 3, Figure 3. The pole has a mass of 2 Mg, a ball-and-socket support at O, two cables AC and BD, and a 40 kN horizontal force.</p>
        <div className="exam-figure"><FigureThree/><p className="figure-caption">Three-dimensional free-body and coordinate diagram. The weight acts at the pole midpoint; blue arrows show the assumed positive ball-and-socket reactions, and cable arrows point from the pole toward their anchors. The ground-anchor coordinates follow the examination dimensions.</p></div>
        <div className="solution-block">
          <h3>Step 1 — Identify all unknowns and draw the 3D free-body diagram</h3>
          <p>The ball-and-socket at O supplies three force reactions O<sub>x</sub>, O<sub>y</sub> and O<sub>z</sub>, but no reaction moments. The cables supply two unknown tensions T<sub>AC</sub> and T<sub>BD</sub>. There are five unknown scalar forces. Assume the reaction components initially act along +x, +y and +z; a negative result means the actual component acts in the opposite direction. Each cable tension acts from its pole attachment toward its ground anchor.</p>
          <p>The 2 Mg uniform pole is 8 m long, so its weight acts at the midpoint, 4 m above O:</p>
          <div className="equation-box">
            <p>W = mg = (2000 kg)(9.81 m/s²) = 19,620 N = <b>19.62 kN downward</b></p>
            <p>40 kN force acts in the −y direction at z = 5 m.</p>
          </div>
          <h3>Step 2 — Write the position vectors</h3>
          <p>Read the ground-anchor coordinates from the examination dimensions: C(4,3,0) m and D(−2,1,0) m. The pole is vertical, with A at 3 m, the 40 kN load at 5 m, and B at 8 m.</p>
          <div className="equation-box">
            <p>r<sub>OA</sub> = 3k m; r<sub>OB</sub> = 8k m</p>
            <p>r<sub>OC</sub> = 4i + 3j m; r<sub>OD</sub> = −2i + j m</p>
            <p>r<sub>AC</sub> = r<sub>OC</sub> − r<sub>OA</sub> = <b>4i + 3j − 3k m</b></p>
            <p>r<sub>BD</sub> = r<sub>OD</sub> − r<sub>OB</sub> = <b>−2i + j − 8k m</b></p>
          </div>
          <h3>Step 3 — Calculate cable lengths and unit vectors</h3>
          <div className="equation-box">
            <p>|r<sub>AC</sub>| = √(4² + 3² + 3²) = √34 = <b>5.831 m</b></p>
            <p>u<sub>AC</sub> = (4i + 3j − 3k)/√34</p>
            <p>|r<sub>BD</sub>| = √[(-2)² + 1² + (-8)²] = √69 = <b>8.307 m</b></p>
            <p>u<sub>BD</sub> = (−2i + j − 8k)/√69</p>
          </div>
          <h3>Step 4 — Express cable forces in Cartesian form</h3>
          <div className="equation-box">
            <p>F<sub>AC</sub> = T<sub>AC</sub>(4i + 3j − 3k)/√34</p>
            <p>F<sub>BD</sub> = T<sub>BD</sub>(−2i + j − 8k)/√69</p>
          </div>
          <h3>Step 5 — Take moments about O to solve the cable tensions</h3>
          <p>Taking moments about O eliminates the three unknown ball-and-socket reaction forces. The pole&apos;s weight acts along the z-axis through O, so it also has zero moment about O. Every applied force is located on the pole&apos;s z-axis, so its position vector from O is parallel to k; consequently each r × F has zero z-component. Thus ΣM<sub>z</sub> = 0 is satisfied identically, and the non-trivial x- and y-moment equations are sufficient to solve the two cable tensions.</p>
          <div className="equation-box">
            <p>ΣM<sub>O</sub> = r<sub>OA</sub> × F<sub>AC</sub> + r<sub>OB</sub> × F<sub>BD</sub> + (5k) × (−40j) = 0</p>
            <p>i-component: −(9/√34)T<sub>AC</sub> − (8/√69)T<sub>BD</sub> + 200 = 0</p>
            <p>j-component: (12/√34)T<sub>AC</sub> − (16/√69)T<sub>BD</sub> = 0</p>
            <p>Solving the two equations gives:</p>
            <p><b>T<sub>AC</sub> = 40√34/3 = 77.75 kN</b></p>
            <p><b>T<sub>BD</sub> = 10√69 = 83.07 kN</b></p>
          </div>
          <h3>Step 6 — Calculate the support reactions at O</h3>
          <p>First calculate the cable force components:</p>
          <div className="equation-box">
            <p>F<sub>AC</sub> = 53.33i + 40.00j − 40.00k kN</p>
            <p>F<sub>BD</sub> = −20.00i + 10.00j − 80.00k kN</p>
            <p>Applied force = −40j kN; weight = −19.62k kN</p>
          </div>
          <div className="equation-box">
            <p>ΣFₓ = 0: Oₓ + 53.33 − 20.00 = 0 → <b>Oₓ = −33.33 kN</b></p>
            <p>ΣFᵧ = 0: Oᵧ + 40.00 + 10.00 − 40 = 0 → <b>Oᵧ = −10.00 kN</b></p>
            <p>ΣFz = 0: Oᶻ − 40.00 − 80.00 − 19.62 = 0 → <b>Oᶻ = 139.62 kN</b></p>
          </div>
          <div className="answer-line"><b>Final answers:</b> T<sub>AC</sub> = 77.75 kN; T<sub>BD</sub> = 83.07 kN; O<sub>x</sub> = −33.33 kN; O<sub>y</sub> = −10.00 kN; O<sub>z</sub> = 139.62 kN.</div>
          <p className="teaching-tip"><b>Why position vectors matter:</b> The direction of each cable is determined by subtracting the coordinates of its start point from its end point. Divide by the cable length to obtain a unit vector, then multiply by the tension. This is the central 3D-force method used in this examination question.</p>
        </div>
      </section>

      <section className="revision-checklist">
        <h2>What to remember for the examination</h2>
        <div className="revision-grid">
          <article><b>2D concurrent forces</b><p>Resolve every force into signed x and y components. Add components before finding resultant magnitude and quadrant.</p></article>
          <article><b>2D trusses</b><p>Find whole-truss reactions first. Then use the method of joints or a section cut, recording tension and compression.</p></article>
          <article><b>3D cable forces</b><p>Find coordinate differences, cable length, unit vector and Cartesian force components.</p></article>
          <article><b>3D moments and equilibrium</b><p>Use M = r × F and write all three force equations and all three moment equations when required.</p></article>
        </div>
      </section>

      <footer className="pastpaper-footer"><Link href="/">← Return to all course units</Link><span>Understanding the Fundamentals of Basic Mechanics · April 2023 past-paper solutions</span></footer>
    </main>
  );
}
