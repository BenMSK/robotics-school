# Robotics School

A two-week, plain-English course on robotics, from frames and kinematics to robot foundation models (as of October 2026). It also has a "Paper Bible" of 18 landmark papers, each explained three ways (in one sentence, for a 10-year-old, and step by step), and a searchable glossary of 140 terms. It is one self-contained web page with 64 interactive widgets (10 of them 3-D viewers, 14 derivation steppers), 259 figures, 156 quiz questions, and a source link on every claim.

| Where | URL | Notes |
|---|---|---|
| GitHub Pages | https://benmsk.github.io/robotics-school/ | Progress (days done) and theme are saved only in the browser. Add it to the iPhone home screen for an app icon. |
| Local | double-click `index.html` | Works offline except Google Fonts. |

Built with the `school` skill (`~/.claude/skills/school`), in the same house style as [LLM School](https://benmsk.github.io/llm-school/), [RL School](https://benmsk.github.io/rl-school/) and [Convex Optimization School](https://benmsk.github.io/convexopt-school/). The research notes are in `../research/` (one per 2–3 days, every source URL, an "Unverified / caution" list at the end of each, and the Python snippets with a `.venv`). The lesson and paper fragments this page was assembled from are in `../build/`. Both sit outside this folder so they are not published.

## Files

```
school/                     ← git root (github.com/BenMSK/robotics-school, branch main)
├─ index.html               ← the whole site: CSS + content + script. The only source.
├─ apple-touch-icon.png     ← iOS home-screen icon 180px (a two-link robot arm with a gripper)
├─ icon-192.png, icon-512.png, manifest.webmanifest   ← Android / PWA icon and manifest
├─ img/papers/*.png         ← 40 figures reproduced from the reviewed papers (≤1400px wide; credit and link under each)
├─ .nojekyll                ← GitHub Pages serves files as-is
├─ tools/htmlcheck.js       ← tag balance + quiz answer range + every widget defined + no duplicate ids
├─ tools/mathcheck.js       ← unit checks of the page's math helpers (FK, quaternions, IK, …)   node tools/mathcheck.js index.html
├─ tools/review.py          ← audit and screenshot every diagram/widget of one lesson            python tools/review.py d8
├─ tools/makeicon.js        ← icon rasterizer (ICON spec matches the header logo)                node tools/makeicon.js .
├─ tools/figcrop.py         ← crops "Figure N" out of a paper PDF (needs pymupdf)                python tools/figcrop.py paper.pdf 2 out.png
└─ README.md
```

## Inside index.html

- `<head>`: meta, icons, manifest, Google Fonts (Inter, Space Grotesk, JetBrains Mono), one `<style>` block. The design tokens live in `:root` (indigo skin) and are redefined for dark mode twice: under `@media (prefers-color-scheme: dark)` guarded by `:root:not([data-theme="light"])`, and under `:root[data-theme="dark"]` for the toggle. Per-day CSS is scoped under `#dN` or `.viz[data-viz="name"]`.
- `<header class="top">`: brand, version `v1.x (date)`, theme button, three tabs.
- `.pane[data-pane=course]`: day chips (built by script), `#d0` overview (hero, how-to, syllabus table built from the day headers, notation table, box legend), then `section.day[data-day=1..14]`.
- `.pane[data-pane=papers][data-lib]`: library hero, tag filter and cards (built by script from the entries), then `article.entry#p-…[data-year][data-tags]`.
- `.pane[data-pane=glossary]`: search box, five category chips, `section.qa-group > details.qa[data-cat]`. Each term has a "Day N" button (`data-go`) and, where one exists, a link to its paper.
- `<script>`: config (`LS="robotics-school"`, `WEEK`, `T` UI strings), theme, routing (`#d7`, `#papers`, `#p-rrt`, `#glossary`), progress, quiz handling, phone table-to-card labels, the helpers (`lineChart`, `plane`, `contour`, `stepper`, `scene3d`, `drawArm`, `dragOn`, `loop`, and the math core: transforms, DH, quaternions, planar FK/IK/Jacobian), the `VIZ` registry (one function per widget), and `fitText`, which shrinks an SVG label that overflows its box or the canvas.

### Content conventions

- Every claim worth checking carries a source chip `<a class="src" href="…">Author Year</a>` linking to the primary source (Modern Robotics, Probabilistic Robotics, original papers, official docs and data sheets).
- Lesson structure: `header.day-h` → `.box.key` → 5–8 numbered `h3` sections, each opening with a figure or widget → `.box.tip` / `.kid` / `.dont` / `.note` (including "Try it in Python" with real output) → a cheat-sheet figure → `.quiz` (6 × `.q[data-a=index]`, four `.opt`, hidden `.exp`) → `.box.ok` recap → `.refs` → `p.next`.
- Paper structure: header → in one sentence → for a 10-year-old → problem → key idea → how it works → results → why it mattered → limitations → how to read the paper → quiz (4) → references.
- Inline SVG uses only CSS-variable colours, so it works in both themes. Frame axes are x red, y green, z blue everywhere. Widgets are real, seeded computations, and the "Notice:" caption quotes what the widget prints in its default state.
- Bold marks a term where it is first defined; the glossary was written from those.
- Widget names (all in `VIZ`): anatomy3d, dof, spa, d1derive, frames3d, gimbal3d, rot2d, slerp, d2derive, arm2, dh3d, workspace, d3derive, d4derive, ik2, iknum, ellipse, ik3d, pendulum, gravity, gear, d5derive, pid, ctorque, impedance, d6derive, cone, antipodal, d7derive, pickplace3d, bayes1d, kalman, particles, d8derive, pinhole3d, d9derive, stereo, lidar, nms, occgrid, icp, posegraph, d10derive, cspace, astar, rrt, trajopt, d11derive, diffdrive, purepursuit, mppi, lipm, quad3d, d12derive, drift, d13derive, multimodal, chunk, domrand, vla, d14derive, scale, humanoid3d, timeline.
- Day ids `d1`…`d14`, paper ids `p-…` and widget names are link targets. Do not rename them.

## Editing and publishing

1. Edit `index.html`.
2. `node tools/htmlcheck.js index.html` → must print `errors: 0`. If you touched the math helpers: `node tools/mathcheck.js index.html`.
3. If you changed a diagram or widget: `python tools/review.py d8` (or `p-rrt`; add `dark` for the dark theme). It lists labels that run off the canvas, overlap another label, or are crossed by a line, and screenshots each diagram. Known finding: in `dh3d` a frame line crosses the label «x₆» at the default view.
4. If you changed the script, open the page in a browser and check the console.
5. Bump the version in the header `.ver` span and in the footer, and add a line to the change log below.
6. `git add -A && git commit -m "…" && git push` → live in 1–2 minutes.
7. To change the icon: edit the `<svg class="logo">` in the header and the matching `ICON` shapes in `tools/makeicon.js`, run `node tools/makeicon.js .`, then on the phone remove and re-add the home-screen icon.

## Change log

| Date | Version | Git tag | What |
|---|---|---|---|
| 2026-11-09 | v1.0 | `v1.0` | First release. 14 lessons (Week 1: what a robot is, frames and rotations, forward kinematics, inverse kinematics and the Jacobian, dynamics and actuators, control from PID to impedance, grasping; Week 2: state estimation, perception, mapping and SLAM, motion planning, wheels/legs/wings, robot learning, robot foundation models). 18 paper reviews with 40 figures from the papers. 64 widgets (10 in 3-D), 259 figures, 156 quiz questions, a 140-term glossary. Light/dark theme, phone layout, home-screen icon and manifest. |

## Known gaps and things to re-check later

- Lessons were checked against their sources on 2026-10-26 and the Paper Bible on 2026-11-09. Fast-moving facts (humanoid specs, VLA results, dataset sizes) are stated "as of Oct 2026" and will age. Day 14 and its `scale`, `timeline` and `humanoid3d` widgets are the first places to refresh.
- Denavit & Hartenberg 1955 and Hogan 1985 are paywalled and were not opened. Those entries rest on Crossref, the abstracts and Modern Robotics, say so in the text, and quote no numbers from the papers.
- Kalman 1960 is quoted from a hand-typed transcription (flagged in the entry). The A* 1972 correction is mentioned but its contents are not described.
- FastSLAM: the official AAAI PDF says 50,000 landmarks "with as few as 100 particles" and "approximately 0.3%" of the EKF's parameters; a widely copied preprint says 250 and 0.1%. Day 10 and the entry quote the AAAI version, and the entry notes the difference.
- PRM: at 70 s the preprint's text and table disagree on which scenes failed, so the entry names none. PRM figure numbers are the preprint's.
- ORB-SLAM3's accuracy multiple is left out (the arXiv abstract's wording differs from the research note).
- RT-2 and Open X-Embodiment venues are given as "arXiv" because no conference was verified. The 256-bin formula in the RT-2 entry is labelled "one common convention". The k = 10 success rate in the ALOHA chunking diagram ("about 21%") is read off the paper's Figure 8a.
- Taken from the research notes and not re-opened for the Paper Bible: the MCL ICRA figures (MINERVA), the Thrun 2001 claims, the Durrant-Whyte & Bailey limitations, the 0.3–0.5 cm simulation error for domain randomization, and the Peng, Dactyl and Lee 2020 numbers.
- Figure numbering follows the PDF version used for each crop (for ALOHA, RT-2 and OXE this differs from the arXiv HTML numbering). Each entry's "How to read the paper" says which it uses. If a paper is revised, re-check the numbers.
- `img/papers/p-rrtstar-f1.png` and `-f2.png` are about 240 KB, above the 200 KB target; compressing further changed the path colour.
- About 150 bolded sub-terms have no glossary entry of their own. Many are folded into a parent definition so search still finds them (SO(3)/SE(3), UKF, ICC, CVAE, anti-windup, disparity); some are absent (axis–angle, Lagrangian, harmonic drive, mAP, Gauss–Newton, RRT-Connect, mecanum).
- Phone widths below about 500 px were checked only through headless Edge's minimum window; check on a real phone.
