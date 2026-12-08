# VITALIS Career Development — Healthcare Technology Academic Catalog (2026–2027)

An executive academic catalog Single Page Application (SPA) built with **React + Vite** for **VITALIS Career Development (Hyderabad • Classroom Live Training)**, modeled on an editorial university course-catalog layout.

## Curriculum Portfolio Covered

### Specialised Programmes (90 Days | 810 Scheduled Hours)
1. **Advanced Healthcare AI & Technology Professional Programme** — ₹1,43,998 + 18% GST *(8 modules)*
2. **Healthcare Artificial Intelligence & Machine Learning** — ₹1,19,998 + 18% GST *(8 modules)*
3. **Healthcare Data Science & Analytics** — ₹95,998 + 18% GST *(8 modules)*

### Professional Certifications (45 Days | 405 Scheduled Hours)
4. **Healthcare Software Development & EHR Systems** — ₹71,998 + 18% GST *(6 modules)*
5. **Generative AI Applications in Healthcare** — ₹55,998 + 18% GST *(6 modules)*
6. **Medical IoT & Smart Healthcare Technology** — ₹63,998 + 18% GST *(6 modules)*
7. **Healthcare Cloud Computing & Cybersecurity** — ₹71,998 + 18% GST *(6 modules)*
8. **Digital Healthcare Systems & Hospital Information Systems** — ₹47,998 + 18% GST *(6 modules)*
9. **Healthcare AI Project Development & Practical Training** — ₹63,998 + 18% GST *(7 modules)*

## Key Features
- **Interactive 9-Programme Catalog**: Track tier filtering (90-day vs 45-day), focus-area chips, keyword search, tuition/duration sorting, and side-by-side comparison modal (up to 3 tracks).
- **Module-by-Module Syllabus Explorer**: Proportional day-allocation timeline ribbon, module accordions with expected deliverables, capstone specification, tool badges, career pathways, and an SVG assessment weighting chart.
- **9-Hour Daily Academic Timetable & Institutional QA**: 6-session daily breakdown, faculty model, supervision ratios (`1:25` theory, `1:15` practical labs, `1:10` AI/ML mentoring, `1:5–10` small-group supervision), KPIs, academic policies, and interactive Certificate of Completion preview.
- **Real Toolchain Showcase**: Category-filterable showcase of 18 tools including Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, TensorFlow, Keras, Hugging Face, SpaCy, NLTK, 3D Slicer, FIJI, MATLAB, Apache Spark, AWS, Google Cloud Platform, and Streamlit.
- **Demo Session & Admissions Conversion**:
  - Opening welcome popup modal and persistent floating scroll card linked to the Demo Session Google Registration Form (`12th Dec • 5:00 PM IST • Live Online`).
  - Admissions / syllabus inquiry modal routing submitted form details directly to WhatsApp (`+91 7036955133`), alongside direct WhatsApp chat buttons in the header, hero, floating widget, and footer.
- **Scroll Choreography**: Reading progress indicator, `IntersectionObserver` section/card reveals, animated counters, and `prefers-reduced-motion` support.

## Project Structure
```text
├── public/images/
│   ├── vitalis-logo.jpg
│   ├── vitalis-demo-hero.jpg
│   ├── why-choose-vitalis.jpg
│   ├── hero-medtech.jpg
│   ├── classroom-immersion.jpg
│   ├── capstone-systems.jpg
│   └── tools/                  # 18 cropped real tool logos
├── src/
│   ├── components/
│   │   ├── AcademicFrameworkSection.jsx
│   │   ├── DemoPopupWidgets.jsx
│   │   ├── DemoRegisterBanner.jsx
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LearningPillars.jsx
│   │   ├── Modals.jsx
│   │   ├── ProgramCatalog.jsx
│   │   ├── ScrollReveal.jsx
│   │   ├── SyllabusExplorer.jsx
│   │   └── ToolsShowcase.jsx
│   ├── data/
│   │   └── curriculumData.js
│   ├── styles/
│   │   └── hbs-theme.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Local Development

```bash
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

## Deploying to Vercel & Cashfree Payment Setup
`vercel.json` is configured for Vite (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, and SPA rewrites that keep `/api/*` routed to Vercel Serverless Functions).

1. Import this GitHub repository in the [Vercel Dashboard](https://vercel.com/new).
2. Add the following **Environment Variables** in **Vercel Project Settings → Environment Variables** (never commit your secret key to GitHub):
   - `CASHFREE_APP_ID`: Your Cashfree App ID
   - `CASHFREE_SECRET_KEY`: Your Cashfree Secret Key
   - `CASHFREE_ENV`: `production` *(or `sandbox` for testing)*
   - `REGISTRATION_AMOUNT_INR`: `1200` *(initial registration amount enforced server-side; set to `1416` if collecting ₹1,200 + 18% GST)*
3. Click **Deploy**.
4. Once payment succeeds, learners receive a verified receipt linking directly to the VITALIS LMS portal at `https://academy.genquantaa.com/` (plus optional WhatsApp receipt confirmation to `+91 7036955133`).

To test both the SPA and `/api/*` Cashfree endpoints locally before pushing:
```bash
vercel dev
```
