# 🏥 Health Monitor - Web App

A modern, responsive web application for monitoring blood pressure and body temperature with instant health insights and warnings.

## ✨ Features

- 📊 Real-time health assessment based on BP and temperature
- 🎨 Beautiful, modern UI with gradient design
- 📱 Fully responsive (works on mobile, tablet, and desktop)
- ⚠️ Instant warnings for abnormal readings
- ✅ Simple, intuitive form with visual feedback

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   The app will automatically open at `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 🔍 Health Metrics

- **Blood Pressure (Systolic/Diastolic):**
  - Normal: < 120/80 mm Hg
  - Elevated: 120-129/< 80 mm Hg
  - High: ≥ 140/90 mm Hg
  - Crisis: ≥ 180/120 mm Hg

- **Temperature:**
  - Normal: < 37.5°C
  - Low-grade fever: 37.5-37.9°C
  - Fever: ≥ 38°C

## ⚠️ Disclaimer

This app provides general health information based on common medical thresholds. It is **not** a substitute for professional medical advice, diagnosis, or treatment. Always consult with a healthcare provider for medical concerns.

## 🛠️ Tech Stack

- React 18
- Vite
- Modern CSS with gradients and animations
