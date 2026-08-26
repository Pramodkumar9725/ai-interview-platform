# InterviewAI - Full-Stack AI Interview Preparation Platform (MERN + Gemini)

An enterprise-grade, full-stack AI interview preparation platform built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js) and integrated with the **Google Gemini AI API (Free Tier)**. The platform simulates realistic, real-time technical, system design, and HR/behavioral interviews tailored specifically to a candidate's target role and seniority level.

---

## 🌟 Key Features

### 1. User Authentication & Profile
- **JWT Authentication:** Access and refresh token architecture with secure password hashing using `bcryptjs`.
- **Candidate Customization:** Choose target roles (e.g. *Frontend Developer, Backend Developer, Full Stack, Data Analyst, DevOps, ML Engineer*), experience levels (*Fresher, 1-3 yrs, 3-5 yrs, 5+ yrs*), and interview formats (*Technical, HR/STAR Behavioral, Mixed*).
- **1-Click Demo Login:** Fast-track demo account with pre-loaded mock interviews and analytics.

### 2. AI Question Synthesis & Bar-Raiser Evaluation (Google Gemini Free Tier)
- **Dynamic Question Generation:** Gemini 1.5/2.0 Flash synthesizes calibrated question sets based on specific topics (e.g. React Reconciliation, Redis Caching, Distributed Systems, SQL Window Functions, STAR Behavioral).
- **Multi-Factor Criteria Scoring:** Evaluates free-text and verbal responses across *Technical Accuracy, Clarity & Communication, Depth & Completeness, and Problem-Solving Structure* (0–10 scale).
- **Instant Constructive Feedback:** Provides immediate feedback after each answer: what was done well, missing trade-offs, and an exemplary **Top 1% Model Answer**.
- **Executive Hiring Recommendation:** Provides holistic end-of-session hiring verdicts (*Strong Hire, Hire, Leaning Hire, Needs Improvement*).
- **Offline High-Fidelity Simulation:** Built-in fallback generator allows testing even if no API key is set.

### 3. Real-Time Live Interview Room
- **Voice-to-Text Transcription:** Browser Web Speech API enables candidates to speak their answers out loud with live animated audio waveforms.
- **AI Text-to-Speech (TTS):** The AI interviewer speaks questions aloud to simulate a real conversational interview.
- **Pressure Simulation Timer:** Countdown timer with visual urgent alerts when time runs low.
- **Code & Standard Modes:** Monospace editor for pseudo-code, architecture diagrams, and syntax.

### 4. Historical Analytics & Weak Topic Roadmapping
- **Progression Charts:** Interactive Recharts line charts mapping score trends across sessions.
- **Core Competencies Radar:** Visual radar breakdown covering Technical Depth, System Architecture, HR, DSA, and Structure.
- **Target Weak Area Diagnosis:** Automatically flags recurring weak topics across sessions with targeted AI study tips.
- **Full Transcript Archives:** Re-examine past interview sessions, questions, candidate answers, and AI critiques.

---

## 🏗️ Project Architecture & Directory Structure

```
ai-interview-platform/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # MongoDB connection handler
│   │   │   └── env.js             # Environment configuration
│   │   ├── controllers/
│   │   │   ├── authController.js      # Register, login, demo, profile
│   │   │   ├── interviewController.js # Session generation, answer scoring
│   │   │   └── analyticsController.js # Aggregated metrics and charts
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js      # JWT Bearer protection
│   │   │   └── errorMiddleware.js     # Centralized error handler
│   │   ├── models/
│   │   │   ├── User.js                # User & preferences schema
│   │   │   ├── InterviewSession.js    # Interview metadata & scores
│   │   │   ├── Question.js            # Question, answer, AI feedback
│   │   │   └── Analytics.js           # Score history & weak topics
│   │   ├── routes/
│   │   │   ├── authRoutes.js          # /api/auth endpoints
│   │   │   ├── interviewRoutes.js     # /api/interviews endpoints
│   │   │   └── analyticsRoutes.js     # /api/analytics endpoints
│   │   ├── services/
│   │   │   └── aiService.js           # Gemini API & offline fallback
│   │   ├── utils/
│   │   │   ├── jwtUtils.js            # Token generation & verification
│   │   │   ├── mockData.js            # Offline simulation generator
│   │   │   └── promptTemplates.js     # Prompt engineering templates
│   │   └── server.js                  # Express application entry point
│   ├── .env.example
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/                # Navbar, Footer, ProtectedRoute, Loader, Modal
    │   │   ├── interview/             # SetupForm, QuestionCard, AnswerInput, VoiceRecorder, Timer, InstantFeedbackModal
    │   │   └── analytics/             # ScoreChart, CategoryRadar, StrengthsWeaknesses, SessionHistoryList, SessionDetailModal
    │   ├── context/
    │   │   ├── AuthContext.jsx        # User & JWT session state
    │   │   └── InterviewContext.jsx   # Live session & question state
    │   ├── hooks/
    │   │   ├── useSpeechRecognition.js # Web Speech Voice-to-Text hook
    │   │   ├── useSpeechSynthesis.js   # Browser Text-to-Speech hook
    │   │   └── useTimer.js             # Countdown timer hook
    │   ├── pages/
    │   │   ├── LandingPage.jsx        # Landing hero, demo preview, features
    │   │   ├── LoginPage.jsx          # Login & 1-Click demo access
    │   │   ├── RegisterPage.jsx       # Registration with role selection
    │   │   ├── DashboardPage.jsx      # Candidate dashboard & stats
    │   │   ├── SetupInterviewPage.jsx # Interview configuration wizard
    │   │   ├── LiveInterviewPage.jsx  # Live timed interview room
    │   │   ├── ResultsPage.jsx        # Comprehensive post-interview report
    │   │   ├── AnalyticsPage.jsx      # Performance charts & history
    │   │   ├── ProfilePage.jsx        # Candidate preferences & API key
    │   │   └── NotFoundPage.jsx       # 404 handler
    │   ├── services/
    │   │   ├── api.js                 # Axios instance with interceptors
    │   │   ├── authService.js         # Auth API calls
    │   │   ├── interviewService.js    # Interview API calls
    │   │   └── analyticsService.js    # Analytics API calls
    │   ├── App.jsx                    # Router & providers
    │   ├── main.jsx                   # React root mount
    │   └── index.css                  # Tailwind styles & dark theme
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (Local instance or free MongoDB Atlas cluster)
- **Google Gemini API Key** (Free from [Google AI Studio](https://aistudio.google.com/app/apikey))

---

### 1. Backend Setup

1. Open your terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your `.env` file (copy from `.env.example`):
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/ai_interview_platform
   JWT_SECRET=your_jwt_secret_key_here
   JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-1.5-flash
   CLIENT_URL=http://localhost:5173
   ```

4. Start the backend server:
   ```bash
   npm run dev
   # or
   npm start
   ```
   The backend API will run on `http://localhost:5000`.

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

---

## 📡 REST API Reference

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new candidate account | Public |
| `POST` | `/api/auth/login` | Authenticate user & receive tokens | Public |
| `POST` | `/api/auth/demo-login` | 1-Click instant login for demo candidate | Public |
| `POST` | `/api/auth/refresh` | Refresh access token | Public |
| `GET` | `/api/auth/me` | Get currently authenticated profile | Private |
| `PUT` | `/api/auth/profile` | Update profile preferences & custom API key | Private |

### Interview Management (`/api/interviews`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/interviews/start` | Synthesize questions via AI & launch session | Private |
| `GET` | `/api/interviews` | Get user interview history (filterable) | Private |
| `GET` | `/api/interviews/:sessionId` | Get single session with all questions & feedback | Private |
| `POST` | `/api/interviews/:sessionId/questions/:questionId/answer` | Submit answer for instant AI rubric evaluation | Private |
| `POST` | `/api/interviews/:sessionId/complete` | Complete interview & generate comprehensive report | Private |

### Analytics & Diagnostics (`/api/analytics`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/analytics/dashboard` | Aggregated metrics, score trends, radar, weak topics | Private |
| `DELETE` | `/api/analytics/reset` | Clear analytics history | Private |

---

## 🌐 Deployment Ready

### Deploy Backend (Render / Railway)
- Set Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `GEMINI_API_KEY`, `CLIENT_URL`.
- Build command: `npm install`
- Start command: `node src/server.js`

### Deploy Frontend (Vercel / Netlify)
- Set Environment Variable: `VITE_API_URL=https://your-backend-service.onrender.com/api`
- Build command: `npm run build`
- Output directory: `dist`
