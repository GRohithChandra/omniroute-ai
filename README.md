# OmniRoute AI — Multilingual Customer Complaint Router & Triage Console

> **90-Minute Hackathon MVP Deliverable**  
> AI handles ambiguity; deterministic business logic controls department routing.

---

## 🌟 Executive Summary

OmniRoute AI is a resilient, multilingual support-triage console that eliminates the triage bottleneck for global customer service teams.

### The Problem
Support teams receive complaints in multiple languages (**English, Hindi, Spanish**), but their internal resolution queues are divided by department (**Finance, Technical Support, Security & Access, General Support**). Tickets sit unrouted until human agents manually translate and triage them.

### The Solution
1. **Detects Language** (English, Hindi, Spanish, or Unsupported fallback)
2. **Translates to English** for standardized internal processing
3. **Classifies Issue Category** and assigns urgency **Priority**
4. **Applies Deterministic Routing Rules** (maps category to department queue without LLM hallucination)
5. **Guarantees 100% Resilience** via Three-Tier fallback (Gemini Live → Cached Mocks → Safe Harbor Manual Review)

---

## 🚀 Quick Start (< 2 minutes)

### Prerequisites
- Python 3.9+ (tested on Python 3.13)
- Node.js 18+ (tested on Node 20)
- (Optional) Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### 1. Run Everything (One-Click)

On Windows:
```cmd
run.bat
```
or with PowerShell:
```powershell
.\start.ps1
```

---

### 2. Manual Step-by-Step Setup

#### Backend Setup
```bash
cd backend
# (Optional) Add your Gemini API key in backend/.env
# GEMINI_API_KEY=AIzaSy...
pip install -r requirements.txt
python app.py
```
*Backend runs on `http://127.0.0.1:5000`*

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`*

---

## 🎯 4 Golden Demo Test Cases (< 2.5 Minutes)

| Test Case | Customer Complaint Input | Detected Language | Translated Output | Category | Department Queue | Priority |
|---|---|---|---|---|---|---|
| **1. Hindi Billing** | `मेरा पैसा दो बार कट गया है।` | **Hindi** 🇮🇳 | *"My payment was deducted twice."* | Billing & Payments | **Finance Team** | **High** |
| **2. Spanish Tech** | `Mi aplicación se cierra cuando intento subir un archivo.` | **Spanish** 🇪🇸 | *"My application crashes when uploading a file."* | Technical Support | **Tech Support Queue** | **Medium** |
| **3. English Security** | `I cannot log into my account and password reset is not working.` | **English** 🇬🇧 | *(Original preserved)* | Account & Security | **Security & Access** | **High** |
| **4. Unsupported Language** | `我无法登录我的账户。` *(Chinese)* | **Unsupported** ⚠️ | *"I cannot log into my account."* | General Inquiry | **Manual Review** | **Medium** |

---

## 🛡️ Three-Tier Resilience Architecture

```
                       ┌─────────────────────────────┐
                       │  Incoming Customer Request  │
                       └──────────────┬──────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │ Tier 1: Gemini Live API │
                         └─────┬──────────────┬────┘
                    Success    │              │ Failure / Rate-limit / Offline
                               ▼              ▼
                        [Valid Output]  ┌──────────────────────────────┐
                               │        │ Tier 2: Pre-Cached Mocks     │
                               │        └──────┬────────────────┬──────┘
                               │          Hit  │                │ Miss
                               │               ▼                ▼
                               │        [Mock Result]  ┌──────────────────────┐
                               │               │       │ Tier 3: Heuristic    │
                               │               │       │ Fallback             │
                               │               │       └──────────┬───────────┘
                               ▼               ▼                  ▼
                         ┌──────────────────────────────────────────────┐
                         │   Deterministic Business Routing Engine      │
                         │   • Billing ➔ Finance Team                   │
                         │   • Tech ➔ Tech Support Queue                │
                         │   • Security ➔ Security & Access             │
                         │   • General ➔ General Support                │
                         │   • Low Confidence / Unsupported ➔ Manual    │
                         └──────────────────────────────────────────────┘
```

---

## 🎙️ 60-Second Judge Pitch

> *"Customer support teams receive complaints in different languages, but their queues are organized by internal departments. That creates a translation and triage bottleneck.*  
> *OmniRoute AI solves that in one step. A customer complaint comes in, our AI detects the language, translates it to English, identifies the complaint category and priority, and our routing rules place it into the correct support queue.*  
> *We support English, Hindi, and Spanish, with a Manual Review path for unsupported or uncertain cases. The important architectural choice is that **AI handles understanding, while deterministic business rules control the final department assignment**.*  
> *That makes the prototype fast to build, easy to audit, and ready to connect to real support systems later."*
>
> **Closing:** *"We are not replacing the support team; we are eliminating the time between receiving a complaint and getting it to the right team."*

---

## 📁 Repository Structure

```
omniroute-ai/
├── backend/
│   ├── app.py                 # Flask server, /api/route-complaint, /api/health
│   ├── mock_responses.py      # 8 pre-cached golden mock responses + fuzzy normalizer
│   ├── requirements.txt       # Dependencies (Flask, CORS, Google GenAI SDK)
│   ├── .env.example           # Environment template
│   └── .env                   # Local configuration
├── frontend/
│   ├── index.html             # Typography & viewport settings
│   ├── package.json           # React, Vite, Tailwind CSS, Lucide icons
│   ├── vite.config.ts         # Proxy config to port 5000
│   ├── tailwind.config.js     # Glassmorphic themes & glow tokens
│   └── src/
│       ├── types.ts           # Shared TypeScript interfaces
│       ├── api.ts             # Backend client with error resilience
│       ├── components/
│       │   ├── Header.tsx            # Navigation, engine status, pitch modal trigger
│       │   ├── QueueBoard.tsx        # 5 live department queues with load distribution
│       │   ├── SampleButtons.tsx     # 1-click test cases with autofill & instant route
│       │   ├── ComplaintForm.tsx     # Clean textarea with keyboard shortcut support
│       │   ├── ResultCard.tsx        # Live translation diff, category & confidence meter
│       │   ├── HistoryLog.tsx        # Processed triage audit stream & search
│       │   └── ArchDiagramModal.tsx  # 60s pitch & system architecture viewer
│       ├── App.tsx            # Main application layout & state management
│       └── main.tsx           # React bootstrap entrypoint
├── README.md                  # Project documentation & pitch
├── run.bat                    # Windows 1-click starter
└── start.ps1                  # PowerShell 1-click starter
```
