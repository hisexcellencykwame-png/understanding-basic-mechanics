import "./course.css";
import Link from "next/link";

const units = [
  { id: "unit-1", number: "01", title: "Introduction and Fundamental Concepts", topics: 5, description: "Understand mechanics, statics, units, fundamental principles and a reliable problem-solving method." },
  { id: "unit-2", number: "02", title: "Forces and Moments", topics: 22, description: "Master planar and three-dimensional force systems, cable forces, Cartesian vectors, resultants, moments, couples and spatial force-couple systems." },
  { id: "unit-3", number: "03", title: "Equilibrium of Particles and Rigid Bodies", topics: 12, description: "Apply particle and rigid-body equilibrium in 2D and 3D, calculate support reactions, analyse beams, distributed loads, frames and stability." },
  { id: "unit-4", number: "04", title: "Structures", topics: 12, description: "Understand structural load paths, ideal truss assumptions, support reactions, tension and compression, methods of joints and sections, zero-force members, determinacy and complete truss analysis." },
];

export default function CoursePage() {
  return <main className="course-page">
    <header className="course-header"><Link href="/" className="course-brand"><span className="brand-mark">∑</span> UNDERSTANDING BASIC MECHANICS</Link><Link href="/">Home</Link></header>
    <section className="course-intro"><span className="eyebrow">ENGINEERING STATICS · COURSE CONTENTS</span><h1>Your learning pathway</h1><p>Study the four units in sequence. Each topic is designed to explain the engineering idea, introduce its symbols and units, and show how to approach calculations on paper.</p><div className="course-callout"><b>Study tip</b><span>Keep a notebook beside you. Draw every diagram yourself and write out each calculation instead of only reading the solution.</span></div></section>
    <section className="course-unit-list">{units.map(u=><article className="course-unit" key={u.id}><div className="course-unit-number">{u.number}</div><div className="course-unit-content"><span className="unit-label">UNIT {u.number} · {u.topics} TOPICS</span><h2>{u.title}</h2><p>{u.description}</p><Link className="primary-button" href={`/course/${u.id}`}>Open unit <span>→</span></Link></div></article>)}</section>
    <footer><span>Understanding the Fundamentals of Basic Mechanics</span><span>Engineering Statics · Free educational resource</span></footer>
  </main>;
}