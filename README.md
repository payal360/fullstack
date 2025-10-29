# 🏥 HealthMonitor - Professional Health Tracking Website

A comprehensive, modern **full-stack** web application for monitoring blood pressure and body temperature with instant health insights, warnings, and recommendations. Features MongoDB backend for persistent data storage.

## 🌟 Features

### Frontend (React + Vite)
- **🏠 Hero/Landing Page** - Eye-catching introduction with animated health cards
- **✨ Features Section** - 6 key benefits showcasing the platform
- **📋 How It Works** - 4-step process guide with visual flow
- **📊 Health Tracker** - Interactive tool for vital signs monitoring
- **📈 Statistics & Info** - Medical reference values and guidelines
- **📄 Footer** - Complete with links and resources
- **🔄 Multi-Page Routing** - React Router for seamless navigation

### Backend (Node.js + Express + MongoDB)
- **💾 MongoDB Integration** - Persistent storage of health readings
- **🔌 RESTful API** - Complete CRUD operations
- **📊 Statistics API** - Get averages and status breakdowns
- **🔒 Data Validation** - Server-side validation for all inputs
- **🌐 CORS Enabled** - Secure cross-origin requests

### Health Tracker Capabilities
- ✅ Real-time BP and temperature analysis
- ⚠️ Instant warnings for abnormal readings
- 📜 History tracking (last 5 readings)
- 🎯 Medical-grade thresholds (WHO/AHA guidelines)
- 🔔 Emergency alerts for critical values
- 📱 Fully responsive across all devices

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation OR MongoDB Atlas account)
- npm or yarn

### Option 1: Automated Start (Recommended)
```bash
./start.sh
```
This will start both backend and frontend automatically.

### Option 2: Manual Start

**1. Start MongoDB**
```bash
# If using local MongoDB
sudo systemctl start mongod

# OR use MongoDB Atlas - update backend/.env with your connection string
```

**2. Start Backend**
```bash
cd backend
npm install
npm run dev
```
Backend will run on `http://localhost:5000`

**3. Start Frontend** (in a new terminal)
```bash
cd web
npm install
npm run dev
```
Frontend will run on `http://localhost:3000`

### MongoDB Setup

**Option A: Local MongoDB**
```bash
# Ubuntu/Debian
sudo apt-get install -y mongodb-org
sudo systemctl start mongod

# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Option B: MongoDB Atlas (Cloud - Free Tier)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthmonitor
   ```

## 📦 Build for Production

```bash
cd web
npm run build
npm run preview
```

## 🏗️ Project Structure

```
/home/sama/fullstack/
├── README.md (this file)
├── start.sh (automated startup script)
├── backend/
│   ├── package.json
│   ├── server.js (Express API server)
│   ├── .env (MongoDB connection config)
│   ├── .gitignore
│   └── README.md
└── web/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── .env (API URL config)
    ├── README.md
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── styles.css
        ├── services/
        │   └── api.js (Backend API integration)
        ├── components/
        │   ├── Navigation.jsx
        │   ├── Hero.jsx
        │   ├── Features.jsx
        │   ├── HowItWorks.jsx
        │   ├── HealthTracker.jsx (Connected to backend)
        │   ├── Statistics.jsx
        │   └── Footer.jsx
        └── pages/
            ├── HomePage.jsx
            ├── FeaturesPage.jsx
            ├── HowItWorksPage.jsx
            └── TrackerPage.jsx
```

## 🎨 Design Features

- **Modern Gradient Design** - Purple gradient theme throughout
- **Smooth Animations** - Floating cards, hover effects, smooth scrolling
- **Responsive Layout** - Mobile-first design, works on all screen sizes
- **Sticky Navigation** - Smart navigation that adapts on scroll
- **Visual Feedback** - Icons, color-coded messages, and status indicators
- **Professional Typography** - Inter font with proper hierarchy

## 🔍 Health Metrics Reference

### Blood Pressure Categories
- **Normal**: < 120/80 mm Hg
- **Elevated**: 120-129/< 80 mm Hg
- **Stage 1 Hypertension**: 130-139/80-89 mm Hg
- **Stage 2 Hypertension**: ≥ 140/90 mm Hg
- **Hypertensive Crisis**: ≥ 180/120 mm Hg (Emergency!)

### Body Temperature
- **Normal Range**: 36.1°C - 37.2°C
- **Average**: 36.6°C
- **Low-grade Fever**: 37.5°C - 37.9°C
- **Fever**: ≥ 38°C
- **Hypothermia Risk**: < 35°C

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern component-based UI
- **Vite 4** - Lightning-fast build tool
- **React Router** - Multi-page navigation
- **Axios** - HTTP client for API calls
- **Vanilla CSS** - Custom styles with CSS variables

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## � API Endpoints

The backend provides the following RESTful API endpoints:

- `GET /api/health` - Check API and MongoDB status
- `GET /api/readings` - Get all health readings (with pagination)
- `GET /api/readings/:id` - Get specific reading
- `POST /api/readings` - Create new health reading
- `GET /api/stats` - Get statistics (totals, averages, breakdown)
- `DELETE /api/readings/:id` - Delete a reading

See `backend/README.md` for detailed API documentation.

## �📱 Sections Overview

1. **Navigation** - Sticky header with smooth scroll navigation
2. **Hero** - Compelling headline, CTA buttons, floating health cards
3. **Features** - 6-card grid highlighting platform benefits
4. **How It Works** - 4-step visual guide with gradient cards
5. **Health Tracker** - Main tool with form, validation, and history
6. **Statistics** - Medical reference values in attractive cards
7. **Footer** - Complete with links to health resources

## ⚠️ Medical Disclaimer

This website provides general health information based on standard medical guidelines. It is **NOT** a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

## 🎯 Use Cases

- **Personal Health Monitoring** - Track daily vitals
- **Patient Education** - Learn about normal ranges
- **Health Awareness** - Understand when to seek medical care
- **Emergency Reference** - Quick identification of critical values

## 🔒 Privacy & Security

- ✅ No user accounts required
- ✅ No data sent to servers
- ✅ All processing happens in your browser
- ✅ Optional local storage for history

## 📄 License

Free to use for personal and educational purposes.

## 🤝 Contributing

This is a demo project. Feel free to fork and customize for your needs!

---

**Made with ❤️ for better health monitoring**
