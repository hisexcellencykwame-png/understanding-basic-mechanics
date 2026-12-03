# Understanding Basic Mechanics

A free learning resource for first-year engineering students studying Engineering Statics.

## Course structure

The course is organised into four units:

1. **Introduction and Fundamental Concepts** — mechanics, scalars and vectors, mass and weight, Newton's laws, SI units, and a repeatable engineering problem-solving process.
2. **Forces and Moments** — planar and spatial force systems, Cartesian components, resultants, unit vectors, moments, couples, Varignon's theorem, and equivalent force-couple systems.
3. **Equilibrium of Particles and Rigid Bodies** — 2D and 3D particle/rigid-body equilibrium, free-body diagrams, supports, beam reactions, distributed loads, frames, and stability checks.
4. **Structures** — load paths, ideal plane trusses, support reactions, tension/compression, method of joints, method of sections, zero-force members, and determinacy/stability.

Each lesson includes concept notes, symbols and units, an engineering application, a check-your-understanding prompt, a diagram, and a worked calculation where relevant. End-of-unit questions have expandable answer explanations.

## Additional practice

- `/force-vectors-practice` contains 20 worked 2D/3D force-vector exercises based on selected Hibbeler Chapter 2 questions. The problem references and printed page numbers are shown beside each exercise.
- `/past-papers/april-2023` presents worked solutions to four figure-based Part B problems from the April 2023 Mechanics (Statics) examination.

## Technology

- Next.js 16.4.6
- React / React DOM 19.3.1
- TypeScript
- ESLint with Next.js Core Web Vitals and TypeScript rules
- Vercel deployments from the GitHub `main` branch

## Local development

Use Node.js 20.9 or newer (the deployed Vercel project currently uses Node.js 26).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The production build runs ESLint before the Next.js build.

## Deployment

Push changes to `main`. Vercel builds the connected repository automatically. Confirm the deployment reports **Ready** before treating a change as live.

## Academic basis and attribution

The course uses original explanations and diagrams, with R. C. Hibbeler's *Engineering Mechanics: Statics and Dynamics*, 14th edition (2016), as a supporting reference. The vector practice page paraphrases selected problem statements and redraws study schematics; it does not reproduce publisher artwork.

The April 2023 past-paper page identifies the figure-based problems it solves. It is a worked solution set for those selected questions, not a claim that every question in the examination paper is solved.
