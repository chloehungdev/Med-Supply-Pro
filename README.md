# 🏥 MedSupplyPro — Modern B2B Medical Supply Platform  

**Developed by [Chloe Hung](https://github.com/chloehungdev)**  

MedSupplyPro is a clean, conversion-optimized e-commerce platform designed for **medical distributors, hospitals, and government procurement teams**.  
It blends a professional, compliant interface with dynamic RFQ (Request for Quote) tools and seamless CRM integration — turning healthcare supply management into a smooth digital experience.

---

## Project Overview

Originally prototyped on **Base44**, this version has been **refactored into a fully local React app** with modular APIs and independent deployment.  
It demonstrates how medical suppliers can build an **interactive, scalable, and trustworthy online presence** tailored for institutional buyers.

Designed for clarity.  
Built for performance.  
Trusted by procurement.

---

## Core Features

| Feature | Description |
|----------|-------------|
| **Interactive RFQ Portal** | Hospitals and government agencies can submit quotes directly with integrated form validation and feedback. |
| **Government Procurement Section** | Displays DUNS, CAGE codes, and capability statement highlights for compliance trust. |
| **Product Catalog** | Category-based product grid with medical-grade styling and simple inventory logic. |
| **CRM-Ready Architecture** | Local API stubs that can easily connect to HubSpot, Zoho, or Google Sheets. |
| **Responsive Layout** | Seamlessly adapts across desktop, tablet, and mobile. |
| **High Performance** | Built with React + Vite for lightning-fast load times. |
| **Secure Deployment** | No external SDKs; all data flows are locally controlled or serverless. |

---

## Technical Stack

| Category | Tools |
|-----------|-------|
| Framework | React (Vite) |
| Styling | TailwindCSS + custom CSS modules |
| Animation | Framer Motion / GSAP |
| Mock API | Local stubs replacing Base44 SDK |
| Hosting | Vercel |
| Version Control | GitHub |

---

## Architecture Notes

- Removed Base44 SDK & editor dependencies.  
- Added local API stubs under `src/api/entities.js` and `src/api/integrations.js`.  
- Mock product and RFQ data included for demo functionality.  
- Ready for headless CMS or CRM API connection.  
- Deployed via Vercel with static output (`dist`).  

---

## Deployment

**Live Preview:**  
👉 [med-supply-pro.vercel.app](#)

**Local Setup:**
```bash
# 1️⃣ Install dependencies
npm install

# 2️⃣ Start development server
npm run dev

# 3️⃣ Build for production
npm run build