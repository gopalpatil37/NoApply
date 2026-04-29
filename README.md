# NoApply — Reverse Job Board

A modern SaaS web application where companies reach out to candidates, not the other way around.

Built with **React + Vite + Tailwind CSS + React Router**.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ installed
- npm (comes with Node.js)

### Step-by-step Setup

**1. Navigate into the project folder**
```bash
cd noapply
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the development server**
```bash
npm run dev
```

**4. Open in your browser**

Visit: [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
noapply/
├── index.html                  # HTML entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Router + layout
    ├── index.css               # Tailwind + global styles
    ├── data/
    │   └── profiles.js         # Dummy data (profiles + conversations)
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ProfileCard.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx            # Landing page
        ├── Browse.jsx          # Talent search + filters
        ├── Profile.jsx         # Individual profile view
        ├── CreateProfile.jsx   # Multi-step form
        └── Messages.jsx        # Chat interface
```

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder. Preview it with:
```bash
npm run preview
```

---

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool + dev server |
| Tailwind CSS 3 | Utility-first styling |
| React Router 6 | Client-side routing |
| DM Sans + Sora | Typography (Google Fonts) |
