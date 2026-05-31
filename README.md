# 🌟 KidLearn Assessment

A fun, interactive assessment app for **Grade 1–3 students** covering Math and Reading. Built with Vite + React and D3.js, it tests kids against their county's academic standards and gives personalized feedback, YouTube resources, and practice links based on performance.

---

## ✨ Features

- **3-page flow** — Setup → Test → Results
- **15 fixed questions per grade** (Grades 1, 2, 3) covering Math and Reading
- **County-aware benchmarking** — scores are compared against your district's proficiency target
- **Interactive whiteboard** — built-in canvas for kids to work out problems while answering
- **D3 pie charts** — animated donut charts for Overall, Math, and Reading scores
- **Performance bands** — Exceeds / Meets / Below Expectations with tailored feedback
- **Smart resource suggestions** — YouTube videos for missed topics, CogAT materials for advanced students, practice site links for all
- **Retake option** — one retake allowed per session

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node)

### Install & Run
```bash
# 1. Unzip or clone the project
cd kidlearn-assessment

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build       # Outputs to /dist
npm run preview     # Preview the production build locally
```

---

## 🗂 Project Structure

```
kidlearn-assessment/
├── public/
├── src/
│   ├── components/
│   │   ├── SetupPage.jsx       # Page 1 – Student info, grade & county selection
│   │   ├── TestPage.jsx        # Page 2 – 15 questions + whiteboard side panel
│   │   ├── ResultsPage.jsx     # Page 3 – Score, charts, feedback & resources
│   │   ├── PieChart.jsx        # D3 animated donut chart
│   │   └── Whiteboard.jsx      # HTML5 canvas drawing tool
│   ├── data/
│   │   └── questions.js        # Questions, county standards, YouTube & practice links
│   ├── App.jsx                 # Page router (Setup → Test → Results)
│   ├── App.css                 # All styles
│   └── main.jsx                # React entry point
├── SKILL.md                    # AI context file — read this before asking AI to add features
├── README.md
└── package.json
```

---

## 📐 Questions

Each grade has **15 consistent, fixed questions** (not randomized) so scores across different students are comparable.

| Questions | Subject | Topics Covered |
|-----------|---------|----------------|
| Q1–Q8 | Math | Number Sense, Addition, Subtraction, Multiplication/Division, Fractions, Shapes, Measurement, Area, Patterns, Word Problems |
| Q9–Q15 | Reading | Phonics, Vocabulary, Comprehension, Sight Words, Grammar, Main Idea, Inference, Text Structure |

Questions are aligned to real academic standards:
- **Virginia:** SOL (Standards of Learning)
- **Maryland:** College and Career Ready Standards
- **California:** Common Core State Standards
- **Texas:** TEKS (Texas Essential Knowledge and Skills)
- **Illinois:** Illinois Learning Standards

---

## 🏫 Supported Counties

| County | District | Standards |
|--------|----------|-----------|
| Fairfax County, VA | FCPS | Virginia SOL |
| Montgomery County, MD | MCPS | Maryland CCRS |
| Los Angeles County, CA | LAUSD | California CCSS |
| Harris County, TX | HISD | Texas TEKS |
| Cook County, IL | Chicago Public Schools | Illinois Learning Standards |

To add a new county, see `SKILL.md → Adding a new county`.

---

## 📊 Performance Bands

| Band | Score vs. District Target | Response |
|------|--------------------------|----------|
| 🏆 **Exceeds** | 10+ points above target | Encourages CogAT / gifted materials |
| ⭐ **Meets** | Within 10 points of target | Encourages harder practice problems |
| 💪 **Below** | 10+ points below target | YouTube videos for missed topics + foundational practice |

---

## 🔄 Retake Policy

Students get **one retake** per session. After the retake is used, the button is disabled and a message prompts them to return the next day. The retake count is held in React state — see `SKILL.md` for how to persist it to `localStorage` in a future update.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Build tool | [Vite](https://vitejs.dev/) |
| UI framework | [React](https://react.dev/) (hooks, functional components) |
| Charts | [D3.js v7](https://d3js.org/) |
| Styling | Plain CSS (single `App.css` file) |
| Canvas | HTML5 Canvas API |
| State | React `useState` (no external store) |

---

## 🤖 Extending with AI

The project includes a `SKILL.md` file at the root. When asking an AI assistant (like Claude) to add features, paste the contents of `SKILL.md` into your prompt first. It contains:

- Full file structure and component responsibilities
- Data shape for questions, counties, and resources
- Patterns for adding grades, counties, resource categories
- Hook points for persistence, timers, and reporting

---

## 📄 License

MIT — free to use, modify, and distribute.
