# Deployment Guide - Portfolio Game Nav

## 📦 Your Portfolio is Ready!

Your complete game-like portfolio website is ready to deploy. Here's everything you need to know.

## 🎯 Live Preview
Your portfolio is currently running at: https://portfolio-game-nav.preview.emergentagent.com

## 📂 Project Structure

```
portfolio-game-nav/
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── sections/   # Home, Works, About, Skills, Contact
│   │   │   ├── ui/         # Shadcn UI components
│   │   │   └── NavigationCompass.jsx
│   │   ├── data/
│   │   │   └── mock.js     # Your portfolio data
│   │   ├── App.js          # Main app with navigation logic
│   │   └── index.css       # Styles
│   ├── package.json
│   └── .env
├── backend/                 # FastAPI Backend
│   ├── server.py
│   ├── requirements.txt
│   └── .env
└── README.md

```

## 🚀 How to Download Your Code

### Option 1: From Emergent Interface
1. Look for the **Download** or **Export** button in Emergent
2. Download the entire `/app` folder
3. Extract the files on your local machine

### Option 2: Clone from GitHub (After Push)
Once you push to GitHub, anyone can clone:
```bash
git clone https://github.com/dimitrismi1995/portfolio-game-nav.git
cd portfolio-game-nav
```

## 🔧 Local Setup Instructions

### 1. Install Dependencies

**Frontend:**
```bash
cd frontend
yarn install
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

### 2. Environment Setup

Create `.env` files:

**frontend/.env:**
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

**backend/.env:**
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_db
```

### 3. Run Locally

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
yarn start
```

Visit: http://localhost:3000

## 📤 Push to GitHub

Your code is ready to push! Run these commands from your local machine:

```bash
cd portfolio-game-nav
git push -u origin main
```

If prompted for credentials, use your GitHub username and Personal Access Token.

### Generate GitHub Personal Access Token:
1. Go to GitHub.com → Settings
2. Developer settings → Personal access tokens → Tokens (classic)
3. Generate new token → Select "repo" scope
4. Copy the token and use it as your password

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend)
- **Frontend**: Connect GitHub to Vercel, auto-deploy
- **Backend**: Deploy to Railway with MongoDB

### Option 2: Netlify + Heroku
- **Frontend**: Netlify with GitHub integration
- **Backend**: Heroku with MongoDB Atlas

### Option 3: Full Stack on Render
- Deploy both frontend and backend on Render.com
- Use managed MongoDB or MongoDB Atlas

## 📋 Pre-Deployment Checklist

- [ ] Update environment variables for production
- [ ] Set up MongoDB (MongoDB Atlas recommended)
- [ ] Update REACT_APP_BACKEND_URL to production backend URL
- [ ] Test contact form functionality
- [ ] Verify all social links work
- [ ] Check mobile responsiveness

## 🔗 Important Links

- **GitHub Repo**: https://github.com/dimitrismi1995/portfolio-game-nav
- **Live Preview**: https://portfolio-game-nav.preview.emergentagent.com
- **Your LinkedIn**: https://www.linkedin.com/in/dimitris-michailidis-97919a134
- **Your GitHub**: https://github.com/dimitrismi1995

## 📞 Support

If you need help with deployment, reach out to the Emergent community or check the documentation.

---

Built with ❤️ using Emergent AI
