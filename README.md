<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&pause=1000&color=4CAF50&center=true&vCenter=true&width=600&lines=🌱+AgroScanAI;Crop+Disease+Detection+%7C+AI+Powered;Built+with+Groq+%2B+Llama-4+Scout" alt="Typing SVG" />

<br/>

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Groq](https://img.shields.io/badge/Groq_API-FF6B35?style=for-the-badge&logo=artificial-intelligence&logoColor=white)

<br/>

> **🤖 AI-powered crop disease detection for farmers & gardeners**  
> Snap a leaf → Get instant diagnosis → Take action

<br/>

![GitHub stars](https://img.shields.io/github/stars/kanika29082008-collab/AgroScanAI?style=social)
![GitHub forks](https://img.shields.io/github/forks/kanika29082008-collab/AgroScanAI?style=social)
![License](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## ✨ What is AgroScanAI?

**AgroScanAI** is a React Native + Expo mobile app that lets farmers and gardeners **photograph a crop leaf** and get back an instant AI diagnosis — disease name, confidence score, severity level, and actionable treatment recommendations.

Powered by **Groq API** with the **Llama‑4 Scout** vision model for lightning-fast inference.

---

## 🚀 Features

| Feature | Description |
|---|---|
| 📷 **Image Input** | Capture via Camera or pick from Gallery |
| 🌾 **Crop Selection** | Tomato, Corn, Potato, Wheat, Rice, Soybean |
| 🤖 **AI Diagnosis** | Groq Llama‑4 Scout vision model |
| 📊 **Structured Output** | JSON with confidence % & severity level |
| 💡 **Recommendations** | Treatment & prevention guidance |
| 📋 **Scan History** | Filter by All / Disease / Healthy |
| 🌐 **Web Support** | Runs on browser via Expo Web |

---

## 🛠️ Tech Stack

```
🧠  Groq API           →  Llama-4 Scout (Vision Model)
📱  React Native       →  Cross-platform mobile
⚡  Expo               →  Fast dev & deployment
🔷  TypeScript         →  Type-safe codebase
🖼️  Expo Image Picker  →  Camera & gallery access
🎨  @expo/vector-icons →  Icon library
```

---

## 📂 Project Structure

```
AgroScanAI/
│
├── 📁 src/
│   └── 📁 screens/
│       └── 📄 ScanScreen.tsx       ← Main scan & analyze screen
│
├── 📁 assets/                      ← Images, icons
├── 📄 App.tsx                      ← Entry point
├── 📄 package.json
├── 📄 .env                         ← API keys (not committed)
└── 📄 README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repo
```bash
git clone https://github.com/kanika29082008-collab/AgroScanAI.git
cd AgroScanAI
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Add your API key
Create a `.env` file in the root:
```env
GROQ_KEY=your_groq_api_key_here
```

### 4️⃣ Start the app
```bash
npx expo start
```

> 📱 Open **Expo Go** on your phone → Scan the QR code → Done!

---

## 📊 Sample AI Output

```json
{
  "disease": "Healthy",
  "confidence": 95,
  "severity": "None",
  "recommendations": [
    "Monitor regularly for early pest signs",
    "Maintain optimal watering schedule",
    "Ensure adequate sunlight exposure"
  ]
}
```

---

## 📸 App Screenshots

<div align="center">

### 📱 Mobile App

| 🌱 Splash Screen | 📷 Scan Crop | ✅ Analysis Result |
|:---:|:---:|:---:|
| <img src="assets/screenshots/splash.png" width="180"/> | <img src="assets/screenshots/scan.png" width="180"/> | <img src="assets/screenshots/analysis.png" width="180"/> |
| App launch & branding | Upload leaf + select crop | AI diagnosis with confidence % |

<br/>

| 📋 History — All | 🔴 History — Diseased | 🟢 History — Healthy |
|:---:|:---:|:---:|
| <img src="assets/screenshots/history_all.png" width="180"/> | <img src="assets/screenshots/history_disease.png" width="180"/> | <img src="assets/screenshots/history_healthy.png" width="180"/> |
| All 5 scans listed | Filtered: diseased crops | Filtered: healthy crops |

</div>

<br/>

<div align="center">

### 🌐 Web Version

| 💻 Web App (localhost:8081) |
|:---:|
| <img src="assets/screenshots/web.png" width="600"/> |
| Full web support via Expo Web — same features, bigger screen |

</div>

> 💡 **To add screenshots:** Create `assets/screenshots/` folder in your repo and add these files:
> `splash.png` · `scan.png` · `analysis.png` · `history_all.png` · `history_disease.png` · `history_healthy.png` · `web.png`

---

## 🛣️ Roadmap

- [x] 🌾 Basic crop disease detection
- [x] 📷 Camera + gallery support
- [x] 📊 Structured JSON output
- [x] 📋 Scan history with filters
- [x] 🌐 Web deployment support
- [ ] 🔍 More crops (Cotton, Sugarcane, Mango)
- [ ] 🌐 Multi‑language support (Hindi, English)
- [ ] ☁️ Cloud storage for analysis history
- [ ] 📈 Dashboard with disease trend analytics

---

## 👩‍💻 Author

<div align="center">

**Kanika Verma**

B.Tech Computer Science Engineering  
@ JECRC University, Jaipur

*Passionate about AI · NLP · Mobile App Development*

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kanika-verma-a00527312/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kanika29082008-collab)

</div>

---

## 📜 License

```
MIT License — Free to use, modify, and distribute with attribution.
```

---

<div align="center">

Made with 💚 by Kanika Verma  
*If this helped you, drop a ⭐ on the repo!*

</div>
