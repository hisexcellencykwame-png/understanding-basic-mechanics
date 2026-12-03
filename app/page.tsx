import Link from "next/link";

function DesignerCredit() {
  return (
    <div
      className="designer-credit"
      aria-label="Website designer: Nketia Victor Kwame, MC 1A"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
        flexWrap: "wrap",
        margin: "18px auto",
        padding: "15px 22px",
        maxWidth: "1100px",
        borderRadius: "14px",
        border: "1px solid rgba(229, 169, 44, 0.42)",
        background: "linear-gradient(110deg, #183f3a 0%, #285e56 55%, #183f3a 100%)",
        color: "#fff",
        boxShadow: "0 8px 24px rgba(24, 63, 58, 0.14)",
        textAlign: "center",
      }}
    >
      <span aria-hidden="true" style={{ color: "#e5a92c", fontSize: "23px", lineHeight: 1 }}>✦</span>
      <span style={{ display: "grid", gap: "3px" }}>
        <span style={{ color: "#e5a92c", fontSize: "10px", fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Designed by
        </span>
        <strong style={{ fontSize: "clamp(14px, 2vw, 18px)", letterSpacing: "0.045em", lineHeight: 1.3 }}>
          NKETIA VICTOR KWAME
        </strong>
        <span style={{ color: "#d9e6f5", fontSize: "12px", fontWeight: 700, letterSpacing: "0.14em" }}>
          MC 1A
        </span>
      </span>
      <span aria-hidden="true" style={{ color: "#e5a92c", fontSize: "23px", lineHeight: 1 }}>✦</span>
    </div>
  );
}

const units = [
  {
    number: "01",
    title: "Introduction and Fundamental Concepts",
    topics: [
      "What is Mechanics?",
      "Fundamental Concepts",
      "Fundamental Principles",
      "System of Units",
      "Method of Problem Solution",
    ],
    note: "Start with the language, principles and methods used throughout engineering statics.",
  },
  {
    number: "02",
    title: "Forces and Moments",
    topics: [
      "System of Forces",
      "Resultant of Two Forces",
      "Addition of Forces",
      "Resultant of Several Concurrent Forces",
      "Rectangular Components of a Force",
      "Addition by Summing Components",
      "Rectangular Components in Space",
      "Directional Cosines and Unit Vector",
      "Moments and Couple",
      "Vector Product of Two Vectors",
      "Moment of a Force about a Point",
      "Varignon's Theorem",
      "Moment of a Couple",
      "Equivalent Force-Couple System",
      "Introduction to Three-Dimensional Force Systems",
      "Position Vectors and Coordinate Geometry in 3D",
      "Forces Along Cables and 3D Members",
      "Resultant of Several 3D Forces",
      "Equilibrium of a Particle in 3D",
      "Moment of a 3D Force about a Point",
      "Moment of a Force about a Coordinate Axis",
      "Couples and Equivalent Systems in 3D",
    ],
    note: "Explore force systems, vector components, resultants, moments, couples and three-dimensional force analysis.",
  },
  {
    number: "03",
    title: "Equilibrium of Particles and Rigid Bodies",
    topics: [
      "Introduction to Equilibrium and the Conditions for Equilibrium",
      "Free-Body Diagrams: Isolation and External Forces",
      "Equilibrium of a Particle in Two Dimensions",
      "Equilibrium of a Particle in Three Dimensions",
      "Equilibrium of a Rigid Body in Two Dimensions",
      "Equilibrium of a Rigid Body in Three Dimensions",
      "Types of Supports and Their Reaction Components",
      "Solving Support Reactions for Beams",
      "Distributed Loads and Equivalent Resultant Loads",
      "Equilibrium of Simply Supported Beams with Multiple Loads",
      "Frames, Machines and Connected Rigid Bodies",
      "Static Determinacy, Stability and Equilibrium Checks",
    ],
    note: "Learn to isolate particles and rigid bodies, analyse supports and beams, and check equilibrium in two and three dimensions.",
  },
  {
    number: "04",
    title: "Structures",
    topics: [
      "Introduction to Structures and Load Paths",
      "Idealisation and Assumptions of a Plane Truss",
      "Joints, Members, Supports and Truss Geometry",
      "Tension and Compression in Truss Members",
      "Support Reactions of a Plane Truss",
      "Method of Joints: Procedure and Equations",
      "Method of Joints: Worked Analysis of an Inclined Member",
      "Zero-Force Members",
      "Method of Sections: Cutting a Truss",
      "Choosing Between the Method of Joints and Sections",
      "Truss Stability, Determinacy and Common Structural Forms",
      "Complete Truss Analysis and Engineering Applications",
    ],
    note: "Analyse trusses from support reactions to member forces using the methods of joints and sections.",
  }
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Understanding Basic Mechanics home">
          <span className="brand-mark">∑</span>
          <span>UNDERSTANDING <b>BASIC MECHANICS</b></span>
        </Link>
        <nav>
          <a href="#course">Course units</a>
          <a href="#approach">Learning approach</a>
          <Link href="/past-papers/april-2023">Past paper solutions</Link>
          <Link href="/force-vectors-practice">2D + 3D vector practice</Link>
          <a className="nav-cta" href="#course">Explore course</a>
        </nav>
      </header>

      <DesignerCredit />

      <aside className="accuracy-notice" role="note" aria-labelledby="accuracy-notice-title">
        <span className="accuracy-notice-icon" aria-hidden="true">!</span>
        <div className="accuracy-notice-copy">
          <span className="accuracy-notice-label">Important academic notice</span>
          <h2 id="accuracy-notice-title">Please verify information before relying on it</h2>
          <p>
            This website is intended to support your learning. Although care is taken to make
            the explanations, diagrams and worked solutions accurate, errors or omissions may
            occasionally occur. Always cross-check formulas, assumptions, units and final
            answers with your prescribed textbooks, lecture notes and lecturer’s guidance.
            Use this website as a study aid, not as your only academic reference—especially
            when preparing assignments or examinations.
          </p>
        </div>
      </aside>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">FIRST-YEAR UNIVERSITY ENGINEERING</span>
          <h1>Understanding the Fundamentals of <em>Basic Mechanics</em></h1>
          <p className="tagline">Build Strong Foundations. Become a Better Engineer.</p>
          <p className="hero-description">
            A free learning resource focused on Engineering Statics, designed to
            help you understand the principles, follow the mathematics and solve
            problems with confidence.
          </p>
          <a className="primary-button" href="#course">Explore the course <span>→</span></a>
          <div className="hero-note"><span className="live-dot" /> Free learning materials · No student account required</div>
        </div>
        <div className="hero-visual" aria-label="Engineering statics illustration">
          <div className="diagram-card">
            <div className="diagram-top"><span /><span /><span /> <b>STATICS / 01</b></div>
            <svg viewBox="0 0 520 330" role="img" aria-label="Beam with downward load and support reactions">
              <defs>
                <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="#e5a92c" /></marker>
                <marker id="blueArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="#2d68b2" /></marker>
              </defs>
              <line x1="70" y1="185" x2="450" y2="185" stroke="#153b70" strokeWidth="9" strokeLinecap="round" />
              <path d="M90 196 L65 230 L115 230 Z" fill="#dce9f8" stroke="#2d68b2" strokeWidth="3"/>
              <path d="M430 196 L405 230 L455 230 Z" fill="#dce9f8" stroke="#2d68b2" strokeWidth="3"/>
              <line x1="55" y1="234" x2="125" y2="234" stroke="#8799aa" strokeWidth="2"/>
              <path d="M65 234 l-7 8 M78 234 l-7 8 M91 234 l-7 8 M104 234 l-7 8 M117 234 l-7 8" stroke="#8799aa" strokeWidth="1.5"/>
              <circle cx="417" cy="237" r="5" fill="#edf3f8" stroke="#2d68b2" strokeWidth="2"/>
              <circle cx="443" cy="237" r="5" fill="#edf3f8" stroke="#2d68b2" strokeWidth="2"/>
              <line x1="395" y1="245" x2="465" y2="245" stroke="#8799aa" strokeWidth="2"/>
              <path d="M405 245 l-7 8 M418 245 l-7 8 M431 245 l-7 8 M444 245 l-7 8 M457 245 l-7 8" stroke="#8799aa" strokeWidth="1.5"/>
              <line x1="260" y1="55" x2="260" y2="157" stroke="#e5a92c" strokeWidth="4" markerEnd="url(#arrow)"/>
              <text x="276" y="75" fill="#9b6a10" fontSize="17" fontWeight="700">F</text>
              <line x1="90" y1="278" x2="90" y2="210" stroke="#2d68b2" strokeWidth="4" markerEnd="url(#blueArrow)"/>
              <line x1="15" y1="185" x2="80" y2="185" stroke="#2d68b2" strokeWidth="4" markerEnd="url(#blueArrow)"/>
              <line x1="430" y1="278" x2="430" y2="210" stroke="#2d68b2" strokeWidth="4" markerEnd="url(#blueArrow)"/>
              <text x="102" y="270" fill="#2d68b2" fontSize="15" fontWeight="700">Aᵧ</text>
              <text x="20" y="174" fill="#2d68b2" fontSize="15" fontWeight="700">Aₓ</text>
              <text x="442" y="270" fill="#2d68b2" fontSize="15" fontWeight="700">Bᵧ</text>
              <text x="73" y="197" fill="#52677e" fontSize="13" fontWeight="700">A</text>
              <text x="435" y="197" fill="#52677e" fontSize="13" fontWeight="700">B</text>
              <text x="235" y="215" fill="#64748b" fontSize="13">BEAM</text>
              <line x1="90" y1="250" x2="430" y2="250" stroke="#9aaec6" strokeWidth="1.5" strokeDasharray="5 5"/>
              <text x="240" y="275" fill="#64748b" fontSize="12">L</text>
            </svg>
            <div className="diagram-caption"><span>FREE-BODY DIAGRAM</span><span>ΣF = 0 · ΣM = 0</span></div>
          </div>
          <div className="floating-chip chip-one">Force systems</div>
          <div className="floating-chip chip-two">Equilibrium</div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Course highlights">
        <div><strong>04</strong><span>Core course units</span></div>
        <div><strong>51</strong><span>Lessons</span></div>
        <div><strong>39</strong><span>Unit practice questions</span></div>
        <div><strong>20</strong><span>Vector exercises</span></div>
      </section>

      <section className="section course-section" id="course">
        <div className="section-heading">
          <div><span className="eyebrow">YOUR LEARNING PATH</span><h2>Explore the course units</h2></div>
          <p>Follow the four units in order, from fundamental mechanics through force analysis and equilibrium to structural analysis. Each unit includes explanations, diagrams, worked examples and practice.</p>
        </div>
        <div className="unit-grid">
          {units.map((unit) => (
            <article className="unit-card" key={unit.number}>
              <div className="unit-card-top"><span className="unit-number">{unit.number}</span><span className="unit-label">UNIT {unit.number}</span></div>
              <h3>{unit.title}</h3>
              <p>{unit.note}</p>
              <details>
                <summary>View {unit.topics.length} topics <span>＋</span></summary>
                <ol>{unit.topics.map((topic) => <li key={topic}>{topic}</li>)}</ol>
              </details>
              <Link className="unit-open-link" href={`/course/unit-${Number(unit.number)}`}>Open this unit →</Link>
              <div className="unit-footer"><span>Lecture notes and learning resources</span><span className="resource-status">Available</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="pastpaper-home-promo" aria-labelledby="pastpaper-promo-title">
        <div className="pastpaper-promo-copy">
          <span className="eyebrow">SELECTED EXAM PRACTICE · APRIL 2023</span>
          <h2 id="pastpaper-promo-title">Selected April 2023 examination solutions</h2>
          <p>Study four figure-based Part B problems: the three-force resultant, 3D boom cable, plane truss, and 3D pole with cables. Each includes its diagram, equations and step-by-step answer. This is a selected solution set, not a complete solution to the examination paper.</p>
          <Link className="pastpaper-promo-button" href="/past-papers/april-2023">Open the selected April 2023 solutions <span>→</span></Link>
        </div>
        <div className="pastpaper-promo-counts"><strong>4</strong><span>Redrawn exam figures</span><strong>2D + 3D</strong><span>Separate coordinate methods</span></div>
      </section>


      <section className="pastpaper-home-promo">
        <div className="pastpaper-promo-copy">
          <span className="eyebrow">CHAPTER 2 · FORCE VECTORS</span>
          <h2>Practise 20 worked 2D and 3D force-vector problems</h2>
          <p>Study five 2D force problems, five 3D position-vector problems, five azimuth-angle questions and five general 3D force problems. Each includes a redrawn schematic and a step-by-step solution showing a different approach.</p>
          <Link className="pastpaper-promo-button" href="/force-vectors-practice">Open the 20 worked vector problems <span>→</span></Link>
        </div>
        <div className="pastpaper-promo-counts"><strong>20</strong><span>Worked questions</span><strong>2D + 3D</strong><span>Four solution groups</span></div>
      </section>

      <section className="learning-section" id="approach">
        <div className="section-heading">
          <div><span className="eyebrow">HOW TO STUDY</span><h2>Understand the ideas. Master the method.</h2></div>
          <p>The four units build from fundamental mechanics to force analysis, equilibrium and truss structures, with explanations and worked methods to support study and revision.</p>
        </div>
        <div className="feature-grid">
          <article><span className="feature-icon">▤</span><h3>Structured lesson notes</h3><p>Study the course topics in sequence with explanations, key relations and practical engineering context.</p></article>
          <article><span className="feature-icon">∑</span><h3>Worked calculations</h3><p>Follow the equations, symbols, units and solution steps in detail.</p></article>
          <article><span className="feature-icon">◇</span><h3>Engineering diagrams</h3><p>Use clear diagrams to understand forces, supports and structures.</p></article>
          <article><span className="feature-icon">✓</span><h3>Unit practice questions</h3><p>Attempt the practice questions at the end of each unit and use the worked examples to check your method.</p></article>
        </div>
      </section>

      <section className="closing-cta">
        <span className="eyebrow">START WITH THE FUNDAMENTALS</span>
        <h2>Build strong foundations.<br /><em>Become a better engineer.</em></h2>
        <a className="light-button" href="#course">Start exploring the units <span>→</span></a>
      </section>

      <DesignerCredit />
      <footer><span>Understanding the Fundamentals of Basic Mechanics</span><span>Engineering Statics · Free educational resource</span></footer>
    </main>
  );
}
