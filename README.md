# ⚡ TaskFlow — To-Do List Web Application

A fully responsive, modern To-Do List web application built with pure **HTML**, **CSS**, and **JavaScript**. Features glassmorphism UI, gradient animations, night mode, and persistent Local Storage support.

---

## 📸 Preview

> Open `index.html` in any modern browser to launch the app instantly — no build tools or installations required.

---

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** — Type a task and press `Enter` or click the **Add** button
- 🚫 **Empty Input Prevention** — Shake animation + toast alert if input is blank
- 🗑️ **Delete Tasks** — Instant removal with a smooth slide-out animation
- ☑️ **Mark as Completed** — Custom animated checkbox with strike-through styling
- 💾 **Local Storage** — Tasks persist across page refreshes and browser restarts
- 🧹 **Clear Completed** — Remove all done tasks in one click

### Filtering & Stats
- 🔍 **Filter Tabs** — View All / Pending / Completed tasks
- 📊 **Live Stats Bar** — Real-time count of Total, Pending, and Done tasks
- 📈 **Progress Bar** — Animated shimmer bar showing % of tasks completed
- 💬 **Empty State Messages** — Context-aware messages per active filter

### UI / UX
- 🌙 **Night Mode** — Toggle between light and dark themes (saved to storage)
- 🔔 **Toast Notifications** — Feedback for every user action
- 🔢 **Character Counter** — Live count with warning at 90/120 characters
- 📅 **Date Display** — Shows today's date in the header

---

## 🎨 Design Highlights

| Feature | Details |
|---|---|
| **Glassmorphism** | `backdrop-filter: blur` on all cards and panels |
| **Gradient Orbs** | 4 animated floating background orbs (red, yellow, purple, violet) |
| **Gradient Text** | Logo, stats, and accents use multi-stop CSS gradients |
| **Task Borders** | Each task card has a unique colored left border (cycles 3 gradients) |
| **Animations** | Slide-in on add, slide-out on delete, pop on checkbox, bounce on empty icon |
| **Hover Effects** | Cards lift on hover, buttons have ripple/scale effects |
| **Night Mode** | Deep navy/purple dark palette with reduced orb opacity |
| **Responsive** | Fully adaptive layout for mobile, tablet, and desktop |

---

## 🗂️ Project Structure

```
task 5 synent/
│
├── index.html      # App structure, layout, and semantic HTML
├── style.css       # All styling — glassmorphism, gradients, animations, responsive
└── script.js       # App logic — tasks, storage, filtering, theme, toasts
```

---

## 🚀 Getting Started

1. **Clone or download** this repository
2. Open the project folder
3. Double-click `index.html` — it opens directly in your browser

No npm, no build step, no dependencies to install.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure, accessibility attributes |
| **CSS3** | Glassmorphism, CSS variables, keyframe animations, media queries |
| **JavaScript (ES6+)** | DOM manipulation, Local Storage API, event handling |
| **Google Fonts** | Inter font family |
| **Font Awesome 6** | Icons throughout the UI |

---

## 📱 Responsive Breakpoints

| Screen | Behavior |
|---|---|
| **Desktop** (> 600px) | Full layout with side-by-side input and button |
| **Tablet** (≤ 600px) | Input and button stack vertically, badges hidden |
| **Mobile** (≤ 380px) | Compact font sizes, smaller logo and icons |

---

## 💡 How It Works

### Adding a Task
```
User types → clicks Add (or presses Enter)
→ Input validated (empty check)
→ Task object created with unique ID + timestamp
→ Prepended to tasks array
→ Saved to localStorage
→ UI re-rendered
```

### Data Model
Each task is stored as a JSON object:
```json
{
  "id": 1718000000000,
  "text": "Buy groceries",
  "completed": false,
  "createdAt": "2026-05-23T10:00:00.000Z"
}
```

### Local Storage Key
```
taskflow_tasks   → JSON array of all tasks
taskflow_theme   → "light" or "dark"
```

---

## 🌙 Night Mode

Click the **moon icon** (top-right corner) to toggle night mode. The preference is saved to Local Storage and restored on next visit.

| Mode | Background | Cards |
|---|---|---|
| Light | Warm peach → purple gradient | `rgba(255,255,255,0.18)` glass |
| Dark | Deep navy → purple gradient | `rgba(255,255,255,0.06)` glass |

---

## 🔒 Security

- All user input is sanitized via `escapeHTML()` before rendering to prevent XSS injection
- No external API calls — fully client-side

---

## 📄 License

This project is open source and free to use for personal and educational purposes.

---

> Built with 💜 using HTML, CSS & JavaScript — no frameworks, no dependencies.
