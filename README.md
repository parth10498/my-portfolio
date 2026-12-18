# Parth Chaudhari - Personal Portfolio Website

A personal portfolio website for **Parth Chaudhari**, Senior Laravel Backend Developer & REST API Architect with 3+ years of professional experience. 

Built with **React.js**, **Vite**, modern **Vanilla CSS design system**, and a focus on clean typography, responsive layout, and dark-mode aesthetic.

---

## 🌟 Live Features & Sections

- **Header & Sticky Glass Navigation**:
  - Branded monogram `<PC />`
  - Smooth section scrolling & active link tracking
  - Light/Dark theme toggle with local storage persistence
  - Quick action to view & print complete resume
  - Direct social link buttons (LinkedIn & Instagram)
  - Full-screen responsive mobile drawer menu

- **Hero Section**:
  - Live availability indicator (`Available for Backend & SaaS Roles • Vadodara & Surat, Gujarat`)
  - Animated role text rotator (`Laravel Backend Developer`, `REST API Architect`, `MySQL Optimizer`, etc.)
  - Clear CTAs: **View My Projects**, **Contact Me**, **Connect on LinkedIn**, and Instagram
  - Developer avatar portrait with verified status pill
  - Quick stats row (3+ Years Experience, Laravel, MySQL Tuning, 2023 Award)
  - Interactive live API route inspector card (`GET /api/v1/developer/parth`) with 1-click JSON copy

- **About Me Section**:
  - Verified career narrative based on professional background
  - 4 Engineering Pillars: REST APIs, MySQL Query Optimization, RBAC & Security, AI-Assisted Acceleration
  - Core professional values & soft skills chips
  - Academic background (B.E. Computer Engineering GTU & Diploma UTU)

- **Technical Skills & Tooling**:
  - Interactive filter tabs (Languages, Frameworks, Databases, Backend Concepts, AI-Assisted, Tools & Testing)
  - Skill level progress bars and contextual usage descriptions from production environments

- **Work Experience (Interactive Timeline)**:
  - **Kode Creators** | Laravel Developer (04/2026 – Present, Vadodara)
  - **Netizens Technologies** | Software Engineer (01/2024 – 02/2026, Surat)
  - **Trainee - PHP & Laravel** (01/2022 – 05/2022, Surat)
  - Exact verified achievements, query tuning metrics, and tech badges

- **Featured Backend Projects**:
  - **CMS (Content Management System)**: Employee attendance tracking, salary computation modules, and database query latency reduction.
  - **Admin Panel Development**: Secure administrative dashboards with granular Role-Based Access Control (RBAC), data security, and audit logs.
  - **E-Commerce Backend Platform**: Product inventory management, order pipelines, payment gateways (Stripe, PayPal), and multi-tier role permissions.
  - **Dating Application Backend**: Matching algorithms, WebSocket notification dispatch, and sub-50ms query optimizations.
  - **Architecture Modal**: Deep dive into problems, solutions, architecture highlights, and technology stack.

- **Interactive Developer API Console**:
  - Simulated REST API console allowing recruiters and clients to test real endpoints (`GET /profile`, `GET /skills`, `GET /experience`, `POST /inquire`) with real-time response latency, status codes (200 OK), and 1-click JSON copying.

- **Contact & Connectivity**:
  - One-click copy for email (`chaudhariparth9@gmail.com`)
  - One-click copy for phone (`+91 9712165616`)
  - Direct LinkedIn (`https://www.linkedin.com/in/parth-chaudhari-88968a193/`) and Instagram (`https://www.instagram.com/jony_chaudhari10/`) buttons
  - Interactive contact form with category selector (Full-time Hiring, SaaS Project, API Architecture) and instant feedback toasts

- **Printable / Downloadable Resume Modal**:
  - Formatted Curriculum Vitae modal ready for 1-click browser printing or PDF saving

---

## 🛠️ Tech Stack

- **Framework**: React.js 18+ (Vite)
- **Styling**: Modern Vanilla CSS (Custom properties, Glassmorphism, Responsive Grid/Flexbox)
- **Icons**: Lucide React + Custom SVG Brand Icons (LinkedIn, Instagram)
- **Typography**: Google Fonts (*Plus Jakarta Sans* & *JetBrains Mono*)
- **Performance**: Zero bulky CSS frameworks; lightweight bundle with fast load speeds

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

---

## 📝 Updating Your Profile Information

All data is decoupled from presentation components and cleanly managed inside:
```
src/data/portfolioData.js
```
Whenever you add a new project, experience, skill, or achievement, simply edit that file and the entire site updates automatically!

## Live demo

[View the deployed portfolio](https://parth-portfolio-gilt-delta.vercel.app/)

The developer API console is a simulated demonstration of API design, not a hosted production backend.
