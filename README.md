# 🛡️ RakshaMed — Senior Care & Smart Medication Suite

> **"Because healing is more than just taking pills."**
>
> RakshaMed is an award-winning, all-in-one patient companion and caregiver suite designed during a 24-hour hackathon. Built specifically to support elderly patients and their loved ones, RakshaMed simplifies daily medicine tracking, ensures safety with emergency guides, connects patients to doctors via secure video, and offers compassionate emotional support through a custom-trained AI companion.

---

## 📖 Table of Contents
- [✨ Key Features](#-key-features)
- [🧠 Technical Stack](#-technical-stack)
- [📂 Repository Architecture](#-repository-architecture)
- [🚀 Quick Start & Installation](#-quick-start--installation)
- [⚙️ Configuration & Features In-Depth](#-configuration--features-in-depth)
- [👨‍💻 Authors & Hackathon Team](#-authors--hackathon-team)
- [📝 License](#-license)

---

## ✨ Key Features

### 🧓 1. Elderly-Centric Dashboard
A gorgeous, modern, and high-contrast user interface tailored for seniors. Includes a high-level overview of medication adherence metrics, dynamic compliance charts, and floating quick-launch actions.

### 👪 2. Family & Caregiver Dashboard
An adherence-tracking panel where caregivers can monitor whether elderly dependents have taken their medications. Features include:
- A 7-day visual adherence matrix (✔️/❌/⚠️).
- Low inventory automatic indicators.
- CSV report exporting for physicians (weekly, monthly, or yearly compliance reports).

### 🎙️ 3. Voice-Activated Reminders
A completely hands-free voice command interface leveraging the native browser Speech Recognition system. Seniors can speak instructions such as *"Set alarm at 10:30 AM for Paracetamol"* to register alarms and mark them as taken via follow-up voice confirmation.

### 💬 4. "Raksha" — Emotional AI Chatbot
An intelligent emotional companion powered by the **Groq Llama 3 API** that delivers warm motivational prompts, comfort, and gentle medical symptom analysis, formatted specially for the elderly without confusing jargon.

### 📹 5. Direct Video Consultation
A built-in secure telehealth video room using the **Jitsi Meet API** that lets patients establish stable, high-quality, and instant calls with doctors, logging sessions automatically in the backend.

### 🔍 6. Medicine Composition Verification
A searchable catalog that matches medicine names with active ingredients, compositions, manufacturers, types, and MRP prices, powered by a comprehensive local dataset.

---

## 🧠 Technical Stack

- **Frontend**: HTML5, Vanilla CSS3, Javascript (ES6), Bootstrap 4 (SB Admin 2 Design Tokens)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose ODM), `localStorage` (as progressive enhancement fallback)
- **APIs & Frameworks**:
  - **Jitsi Meet External API** (WebRTC Video Rooms)
  - **Groq Llama 3 API** (AI Emotional Chatbot)
  - **Web Speech API** (`SpeechRecognition` & `SpeechSynthesis`)
  - **Chart.js** (Data Visualizations)

---

## 📂 Repository Architecture

```bash
RakshaMed/
├── .gitignore                    # Master exclusion file for system and dependency folders
├── package.json                  # Parent metadata file
├── RakshaMed_Final/              # Core Application Directory
│   ├── server.js                 # Main Express server (Port 5001)
│   ├── index.html                # Main Dashboard
│   ├── family.html               # Family Caretaker Panel
│   ├── verify.html               # Medicine Composition Search
│   ├── period-tracker.html       # Patient Cycle & Symptom tracker
│   ├── public/                   # Shared static files (timezone, video room, emergency)
│   ├── routes/                   # Express controller endpoints
│   ├── models/                   # Mongoose Database Schemas
│   ├── data/                     # Medicine and mock user datasets (99MB JSON)
│   ├── js/                       # Client-side core logic files
│   ├── css/                      # Styles and design system sheets
│   └── groq-chatbot/             # Independent AI Assistant Folder
│       ├── backend/              # AI server on Port 3001 (Groq API gateway)
│       └── frontend/             # Support bot HTML panel
└── README.md                     # Beautiful master guide
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (Optional fallback, server runs statically if database is offline)

### Setup Instructions

1. **Clone and Install Dependencies**
   ```bash
   git clone <your-new-repository-url>
   cd RakshaMed/RakshaMed_Final
   npm install
   ```

2. **Configure Environment Variables**
   For the emotional chatbot support, set your Groq API key in `groq-chatbot/backend/.env`:
   ```env
   GROQ_API_KEY=your_gsk_api_key_here
   ```

3. **Start the Main Application Server**
   Start the Node.js server on port **`5001`**:
   ```bash
   npm start
   ```
   *Visit:* **[http://localhost:5001/index.html](http://localhost:5001/index.html)** in your browser!

4. **Start the Chatbot Server (Optional)**
   If you want the support chatbot to respond dynamically, run the second server on port **`3001`**:
   ```bash
   cd groq-chatbot/backend
   npm install
   node chatbot-server.js
   ```

---

## ⚙️ Configuration & Features In-Depth

### Port 5001 Port-Binding Resolve
To bypass the default macOS Monterey+ port 5000 binding conflict (where the system AirPlay Receiver intercepts local ports causing `403 Forbidden` errors), **RakshaMed is fully configured to run natively on port 5001**. All HTML assets and client fetches use robust relative paths to prevent any connection loss.

---

## 👨‍💻 Authors & Hackathon Team

- **Aditi** — UI Architecture, Mood Tracking module, and Support AI Assistant.
- **Nishita** — System Logic, Emergency Missed Dose Guides, and Timezone Synchronization.
- **Mrunmai** — Family Dashboard, Web Speech Voice parsing, and Data pipeline management.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
