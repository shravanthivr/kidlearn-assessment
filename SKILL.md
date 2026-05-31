# KidLearn Assessment — Project Skill Context
> Provide this file to the AI when you want to add features, fix bugs, or extend the app.

---

## 📁 Project Location
`/home/user/Desktop/kidlearn-assessment/`

## 🛠 Tech Stack
- **Framework:** Vite + React (functional components, hooks)
- **Charts:** D3.js v7 (pie charts via `useEffect` + `useRef` on SVG)
- **Styling:** Plain CSS in `src/App.css` (no Tailwind, no CSS modules)
- **State:** Local React state only (no Redux, no Zustand)
- **Data:** Static JS files in `src/data/`

---

## 📂 File Structure
```
src/
  App.jsx                  # Page router: SETUP → TEST → RESULTS
  App.css                  # All styles (single file)
  index.css                # Minimal reset
  main.jsx                 # React root entry
  components/
    SetupPage.jsx          # Page 1 – Name, grade (1/2/3), county selection
    TestPage.jsx           # Page 2 – 15 questions + whiteboard canvas side panel
    ResultsPage.jsx        # Page 3 – Score, pie charts, band feedback, resources
    PieChart.jsx           # D3 donut chart (accepts {label, value, color}[])
    Whiteboard.jsx         # HTML5 canvas drawing tool with color palette + eraser
  data/
    questions.js           # All question sets, county standards, YouTube/practice links
```

---

## 🎯 Core Features

### Questions (`src/data/questions.js`)
- **`QUESTIONS`** – Object keyed by grade (1, 2, 3), each with exactly 15 questions
  - Q1–Q8: Math (Number Sense, Addition, Subtraction, Multiplication, Division, Fractions, Shapes, Measurement, Area, Patterns, Word Problems)
  - Q9–Q15: Reading (Phonics, Vocabulary, Comprehension, Sight Words, Grammar, Main Idea, Inference, Text Structure)
  - Each question: `{ id, subject, category, question, options[], answer, standard }`
- **`COUNTY_STANDARDS`** – Keyed by county name: `{ description, stateStandards, avgProficiencyTarget (%), gradeNotes }`
  - Current counties: Fairfax VA, Montgomery MD, Los Angeles CA, Harris TX, Cook IL
- **`YOUTUBE_RESOURCES`** – Nested: `{ Math: { CategoryName: [{title, url}] }, Reading: {...} }`
- **`COGAT_RESOURCES`** – Array of `{title, url}` for gifted/advanced students
- **`PRACTICE_LINKS`** – `{ Math: [{title,url}], Reading: [{title,url}] }`

### Performance Bands (`ResultsPage.jsx → getBand()`)
| Band | Condition | Action |
|------|-----------|--------|
| **exceeds** | score ≥ target + 10% | Show CogAT resources + advanced practice |
| **meets** | target-10% ≤ score < target+10% | Encourage harder problems + practice links |
| **below** | score < target - 10% | Show YouTube videos for missed categories + practice links |

### Retake Logic (`App.jsx`)
- `retakeCount` state starts at 0
- `handleRetake` increments it and navigates back to TEST
- Max retakes = 1 (guarded by `canRetake = retakeCount < 1`)
- Future: replace `useState(0)` with localStorage to persist across sessions

### Whiteboard (`Whiteboard.jsx`)
- HTML5 Canvas (400×340 logical pixels, scales via CSS)
- Mouse + touch support
- Tools: color palette (7 colors), eraser, clear all, brush size slider

---

## 🧩 Adding Features — Common Patterns

### Add a new county
In `src/data/questions.js`, add to `COUNTY_STANDARDS`:
```js
"New County, ST": {
  description: "District Name",
  stateStandards: "Standards Name",
  avgProficiencyTarget: 75,
  gradeNotes: { 1: "...", 2: "...", 3: "..." }
}
```

### Add a new grade (e.g. Grade 4)
1. Add `4: [ ...15 questions... ]` to `QUESTIONS` in `questions.js`
2. Add grade notes for grade 4 in each county in `COUNTY_STANDARDS`
3. In `SetupPage.jsx`, add `4` to the `.map([1,2,3])` grade buttons

### Add a new resource category
Add to `YOUTUBE_RESOURCES` under the appropriate subject:
```js
"New Category": [
  { title: "Video Title", url: "https://youtube.com/..." }
]
```
The category name must match the `category` field on questions exactly.

### Persist results (future)
In `App.jsx`, replace `useState` for `answers` / `retakeCount` with a `useLocalStorage` hook or `localStorage.setItem/getItem` calls. Hook point: `handleComplete` (save) and initial load (restore).

### Add a timer to the test
In `TestPage.jsx`, add a `useEffect` with `setInterval` counting down from e.g. 15 minutes. Pass elapsed time to `onComplete` and display in results.

### Add a parent/teacher report
In `ResultsPage.jsx`, add a "Download Report" button that calls `window.print()` or generates a PDF blob using `jsPDF` (install: `npm install jspdf`).

---

## 🚀 Dev Commands
```bash
cd /home/user/Desktop/kidlearn-assessment
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # Production build → dist/
npm run preview   # Preview production build
```

---

## ⚠️ Constraints & Notes
- All CSS lives in `src/App.css` (single file, class-based, no CSS modules)
- D3 charts use `useEffect` + `useRef` pattern — do NOT use React state inside D3 callbacks
- Canvas in Whiteboard uses `touch-action: none` for mobile compatibility
- No backend — fully client-side static app
- Questions are intentionally fixed (not randomized) per grade for consistent benchmarking across students
