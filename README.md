<div align="center">

# 🌿 Wellnest

### Your Personal Health & Wellness Companion

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-61.9%25-F7DF1E?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS](https://img.shields.io/badge/CSS-37.8%25-1572B6?style=for-the-badge&logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.5-FF6384?style=for-the-badge&logo=chartdotjs)](https://www.chartjs.org/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter)](https://reactrouter.com/)

> **Wellnest** is a modern, beautifully designed wellness tracking application built with React + Vite. Track your health metrics, monitor your habits, and visualize your progress — all in one clean, responsive dashboard.

</div>

---

## 📋 Table of Contents

- [🌟 Overview](#-overview)
- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Quick Start](#-quick-start)
- [📁 Project Structure](#-project-structure)
- [📊 Charts & Visualizations](#-charts--visualizations)
- [🎨 UI & Styling](#-ui--styling)
- [🗺️ Roadmap](#️-roadmap)
- [🤝 Contributing](#-contributing)

---

## 🌟 Overview

Wellnest is a single-page wellness dashboard built for people who want to take control of their health journey. With a clean, intuitive interface and interactive charts, it helps users log, monitor, and understand their wellness data at a glance.

Whether you're tracking daily habits, monitoring health metrics, or reviewing weekly progress — Wellnest puts all your data in one beautiful, organized place.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Interactive Charts** | Visualize health trends with Chart.js — line, bar, and doughnut charts |
| 🧭 **Multi-Page Navigation** | Smooth SPA routing with React Router v7 |
| 📱 **Responsive Design** | Fully mobile-friendly layout with custom CSS |
| 🏠 **Dashboard Overview** | Snapshot view of all key wellness metrics at a glance |
| 📅 **Progress Tracking** | Log and review daily/weekly wellness data |
| 🎨 **Clean UI** | Minimal, calming design aesthetic suited for a health app |
| ⚡ **Blazing Fast** | Powered by Vite 7 with Hot Module Replacement for instant dev feedback |

---

## 🏗️ Architecture

Wellnest is a **React SPA (Single Page Application)** built on top of Vite for lightning-fast builds and development experience.

```
┌─────────────────────────────────────────────────┐
│                  Browser (SPA)                  │
│                                                 │
│  ┌──────────────────────────────────────────┐   │
│  │              React Router v7              │   │
│  │                                          │   │
│  │  /          → Dashboard / Home           │   │
│  │  /tracker   → Health Tracker             │   │
│  │  /progress  → Charts & Progress View     │   │
│  │  /profile   → User Profile & Settings    │   │
│  └──────────────────────────────────────────┘   │
│                                                 │
│  ┌──────────────┐   ┌────────────────────────┐  │
│  │  Chart.js    │   │   React Components     │  │
│  │  react-      │   │   Custom CSS Modules   │  │
│  │  chartjs-2   │   │   State Management     │  │
│  └──────────────┘   └────────────────────────┘  │
└─────────────────────────────────────────────────┘
              Built & Bundled by Vite 7
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.1.1 | UI component framework |
| **Vite** | 7.1.2 | Build tool & dev server |
| **React Router DOM** | 7.8.2 | Client-side routing & navigation |
| **Chart.js** | 4.5.0 | Data visualization library |
| **react-chartjs-2** | 5.3.0 | React wrapper for Chart.js |
| **ESLint** | 9.33.0 | Code linting & quality |
| **CSS** | — | Custom styling (37.8% of codebase) |

---

## 🚀 Quick Start

### Prerequisites

- Node.js `≥ 18`
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/Pranavkale11/Wellnest_project.git
cd Wellnest_project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

The app will be live at **http://localhost:5173** with Hot Module Replacement enabled.

### 4. Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder, ready for deployment on any static hosting platform (Vercel, Netlify, GitHub Pages, etc.).

### 5. Preview the Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
Wellnest_project/
│
├── public/                    # Static assets (icons, images, fonts)
│   └── vite.svg
│
├── src/                       # Application source code
│   ├── components/            # Reusable UI components
│   │   ├── Navbar/            # Navigation bar
│   │   ├── Dashboard/         # Main dashboard widgets
│   │   ├── Charts/            # Chart.js visualization components
│   │   ├── Tracker/           # Health metric logging components
│   │   └── Profile/           # User profile components
│   │
│   ├── pages/                 # Page-level components (linked to routes)
│   │   ├── Home.jsx           # Landing / Dashboard page
│   │   ├── Tracker.jsx        # Health tracker page
│   │   ├── Progress.jsx       # Progress & charts page
│   │   └── Profile.jsx        # Profile & settings page
│   │
│   ├── styles/                # Global and component CSS
│   ├── App.jsx                # Root app component with router setup
│   └── main.jsx               # Application entry point
│
├── index.html                 # HTML shell
├── vite.config.js             # Vite configuration
├── eslint.config.js           # ESLint rules
└── package.json               # Dependencies & scripts
```

---

## 📊 Charts & Visualizations

Wellnest uses **Chart.js 4.5** via the `react-chartjs-2` wrapper to render interactive, animated charts:

```jsx
// Example: Weekly wellness trend chart
import { Line } from 'react-chartjs-2';

const data = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Wellness Score',
    data: [72, 78, 74, 85, 80, 90, 88],
    borderColor: '#4CAF50',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    tension: 0.4,
    fill: true,
  }]
};
```

Chart types used across the app: **Line** (trends over time), **Bar** (weekly comparisons), **Doughnut** (metric breakdowns).

---

## 🎨 UI & Styling

Wellnest uses **pure custom CSS** (37.8% of the codebase) — no external UI library. The design follows a calm, wellness-inspired aesthetic:

- 🌿 **Soft greens and neutrals** for a calming health vibe
- 📐 **CSS Flexbox & Grid** for clean, responsive layouts
- 📱 **Mobile-first breakpoints** for a great experience on any device
- ✨ **Smooth transitions** for interactive feedback
- 🔠 **Clean typography hierarchy** for excellent readability

---

## 🗺️ Roadmap

| Feature | Status |
|---|---|
| 🏠 Dashboard with key metrics | ✅ Done |
| 📊 Interactive Chart.js visualizations | ✅ Done |
| 🧭 Multi-page routing with React Router | ✅ Done |
| 📱 Responsive mobile layout | ✅ Done |
| 🔐 User authentication (login/signup) | 🔜 Planned |
| 💾 Backend & database integration | 🔜 Planned |
| 🔔 Reminders & notifications | 🔜 Planned |
| 🌙 Dark mode toggle | 🔜 Planned |
| 📤 Export data as PDF/CSV | 🔜 Planned |
| 🤖 AI-powered wellness recommendations | 💡 Future |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

<div align="center">

Made with 💚 by [My team :- Mrityunjay, Pranav, Ajinkya](github.com/Mrityunjay-Chaudhary)

⭐ Star this repo if you like it!

*Your wellness journey starts here.*

</div>
