# Ian Bin Syahrul Azlan: Developer Portfolio (v2)

A bilingual (EN/FR) developer portfolio built as a React SPA, showcasing projects, skills, and a CNRS internship case study.

**Live site:** [https://portfolio-v2-bay-two.vercel.app](https://portfolio-v2-bay-two.vercel.app)

## Tech Stack
* **Frontend:** React (client-rendered SPA), Tailwind CSS
* **3D & Animations:** Three.js / React Three Fiber (lazy-loaded hero scene, Malaysia-to-France globe, and contact particles), Framer Motion, Lenis
* **Internationalization:** Custom i18n Context for EN/FR bilingual support
* **Contact Form:** Formspree (direct submission with inline client-side validation)
* **Optional Admin Backend:** Legacy Python/FastAPI service in `backend/` used only by the `/admin` route

## Key Features
* Bilingual content throughout (English and French) with localized CV/Resume PDF downloads
* Lazy-loaded 3D hero, interactive globe, and contact particle scenes respecting `prefers-reduced-motion`
* Video CV presentation and CNRS internship case study (ISfinder PHP 8.5 migration)
* Accessible flip-card project showcase with WebP screenshots and live GitHub contribution calendar
* Working Formspree contact form with inline validation and ARIA status feedback

## Local Setup

### Frontend
```bash
cd frontend
npm install
npm start
```
*(Runs via `craco start` as configured in `frontend/package.json`.)*

### Optional Legacy Backend (`/admin` only)
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload
```

## Design System
Please refer to `design_guidelines.json` for the base colors, typography, and spacing tokens.
