# OmniRoute AI — E-Commerce Multilingual Complaint Triage Platform

> **Live Multilingual Triage • Dynamic Priority & SLA Reasoning • 6 Specialized E-Commerce Desks**  
> Ready for 1-Click Deployment on **Vercel** & Local Execution.

---

## 🌟 Features Overview

- 🏠 **Interactive Home Page**: Interactive pipeline visualizer, live stats, and quick complaint ingestion test bar.
- 🏢 **Departments Directory**: Full operational directory of all 6 resolution desks with SLA targets, protocols, and 1-click simulations.
- ⚡ **Live Triage Console**: Real-time complaint routing with language translation, priority reasoning, and audit streams.
- 📊 **Analytics Monitor**: Real-time telemetry on SLA adherence, priority distribution, and multilingual ingestion mix.
- 🛡️ **Three-Tier Fallback Resilience**: 100% uptime guarantee (Gemini Live ➔ Pre-Cached Mock ➔ Heuristic Safe Harbor).

---

## 🚀 Deploy to Vercel (Step-by-Step)

This project is pre-configured with [`vercel.json`](file:///c:/Users/gilla/OneDrive/Desktop/byteforce/vercel.json), Python serverless functions in [`api/index.py`](file:///c:/Users/gilla/OneDrive/Desktop/byteforce/api/index.py), and Vite static build in [`frontend/`](file:///c:/Users/gilla/OneDrive/Desktop/byteforce/frontend/).

### Method 1: Deploy via Vercel Web Dashboard (Recommended)

1. **Push this repository to GitHub**:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [https://vercel.com/new](https://vercel.com/new).
   - Select your GitHub repository.

3. **Configure Environment Variables**:
   - In the **Environment Variables** section, add:
     - `GEMINI_API_KEY`: Your Gemini API key from [Google AI Studio](https://aistudio.google.com/) (Optional; defaults to Tier-2 mock cache if omitted).

4. **Click Deploy**:
   - Vercel will automatically build the React frontend and deploy the Python serverless API functions to `/api/...`.

---

### Method 2: Deploy via Vercel CLI

Run the following command in the project root:

```bash
npx vercel
```

1. Select your Vercel account / scope.
2. Confirm project settings (press Enter for defaults).
3. To deploy to production:
   ```bash
   npx vercel --prod
   ```
4. Set your `GEMINI_API_KEY` secret:
   ```bash
   npx vercel env add GEMINI_API_KEY
   ```

---

## 💻 Local Quick Start

### 1-Click Starter (Windows)
Double-click `run.bat` or run:
```powershell
.\start.ps1
```

### Manual Run
```bash
# Terminal 1: Backend
cd backend
python app.py

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

Open browser at `http://localhost:5173`.

---

## 🏢 The 6 E-Commerce Desks

| Resolution Desk | SLA Target | Key Responsibilities |
|---|---|---|
| 💳 **Payments & Refunds Desk** | `< 1 Hour` (P1) | Failed checkout debits, duplicate charges, delayed refunds |
| 🚚 **Logistics & Delivery Cell** | `< 4 Hours` (P2) | Missing delivered parcels, courier delays, tracking issues |
| 📦 **Returns & Quality Assurance** | `< 4 Hours` (P2) | Shattered screens, unboxed damaged goods, size exchanges |
| 🛡️ **Trust, Safety & Security** | `< 30 Minutes` (P1) | Unauthorized transactions, OTP compromise, fraud risk |
| 🛍️ **Customer Care & Shopping Assist** | `< 24 Hours` (P4) | Product specifications, international warranties, coupons |
| ⚠️ **Escalation Cell & Manual Review** | `< 2 Hours` (Safe Harbor) | Unsupported languages, low confidence (< 65%), VIP claims |
