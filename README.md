# Claims Automation Hub

### Autonomous FNOL Extraction & Routing System

- Extract key information from FNOL documents
- Validate mandatory fields
- Detect missing or inconsistent values
- Classify and route claims automatically
- Provide human-readable reasoning for routing decisions

It supports **raw text, PDF uploads, and .txt files**, enabling quick
ingestion of claim data.

---

## 🚀 Features

✔ Upload FNOL documents in PDF/TXT formats  
✔ Extract claim information using an LLM (Gemini)  
✔ Automatic classification (Fast-track, Manual Review, Special Handling, etc.)  
✔ Validation of mandatory fields  
✔ Clean, minimal UI designed for enterprise/internal tools  
✔ Analysis dashboard with policy, incident, and party information  
✔ Error handling and file/text fallback  

Frontend (React + JS)  
↓  
Backend (Node + Express)  
↓  
Gemini API (Google GenAI)

---

## 📁 Project Structure

```text
SYNPAX-ASSIGNMENT
│
├── backend
│   ├── node_modules
│   ├── routes
│   │   └── claim.routes.js
│   ├── services
│   │   ├── gemini.service.js
│   │   └── routing.service.js
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend
│   ├── node_modules
│   ├── public
│   ├── src
│   │   ├── api
│   │   │   └── axios.js
│   │   ├── assets
│   │   ├── components
│   │   │   ├── AnalysisDashboard.jsx
│   │   │   ├── ClaimInput.jsx
│   │   │   └── Header.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env
│
├── .gitignore
└── README.md
```

---

## 🧠 Approach

1. Input Handling  
2. Pre-processing  
3. Document Interpretation (LLM Processing)  
4. Agent Decision Logic  
5. Result  

---

## ⚙️ How to Run the Project

## 1. Clone Repository

```bash
git clone https://github.com/SureNarendra341/synpax-assignment.git
cd synpax-assignment
```

---

## 2. Backend Setup

```bash
cd backend
npm install
```

---

## 3. Create Backend `.env` file

```bash
GEMINI_API_KEY=your_key
PORT=your_port
```

---

## 4. Start Backend Server

```bash
npm run dev
```

---

## 5. Frontend Setup

```bash
cd ../frontend
npm install
```

---

## 6. Create Frontend `.env` file

```bash
VITE_API_BASE=your_backend_api
```

---

## 7. Start Frontend Server

```bash
npm run dev
```

# 📬 Credits

Developed by **Narendra Sure**\