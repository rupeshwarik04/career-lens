# Career Lens 🚀

### AI-Powered Career Guidance & Skill Gap Analyzer

Career Lens is a full-stack web application that analyzes a user's current technical skills, recommends the most suitable career path, identifies missing skills, and generates a personalized learning roadmap.

The project combines a React frontend with a FastAPI backend and a rule-based career matching engine.

---

## ✨ Features

- 🎯 Career recommendation based on user skills
- 📊 Career match percentage
- ✅ Displays skills the user already has
- ⚠️ Identifies missing skills
- 🗺️ Generates a personalized learning roadmap
- 🔄 Skill normalization and alias handling
- 📈 Compares multiple career paths
- 🌐 React frontend with responsive UI
- ⚡ FastAPI REST API
- 🔒 Environment files and dependencies excluded from Git

---

## 🧠 How It Works

The application follows a simple pipeline:

```text
User enters skills
        ↓
React Frontend
        ↓
FastAPI Backend
        ↓
Skill Normalization
        ↓
Compare skills with career database
        ↓
Calculate career match scores
        ↓
Identify missing skills
        ↓
Generate personalized roadmap
        ↓
Display results