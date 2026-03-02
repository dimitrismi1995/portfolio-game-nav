# Game-Like Portfolio Website

An interactive portfolio website with unique arrow key navigation, built for Dimitris Michailidis - IT Professional & Solution Builder.

## 🎮 Navigation

- **⬆️ Up Arrow** → Home
- **➡️ Right Arrow** → Works/Projects
- **⬇️ Down Arrow** → About
- **⬅️ Left Arrow** → Skills
- **Space Bar** → Contact

## 🚀 Features

- **Unique Game-Like Navigation**: Navigate through portfolio sections using arrow keys
- **Visual Compass**: Real-time indicator showing current section
- **Smooth Transitions**: Elegant animations between sections
- **Modern Design**: Dark theme with cyan/emerald accents
- **Responsive Layout**: Works on all devices
- **Professional Content**: Real work experience, projects, and skills

## 📁 Sections

1. **Home** - Introduction with social links
2. **Works** - Featured projects (3 SaaS + 1 App + 1 Website)
3. **About** - Bio, experience timeline, education, and languages
4. **Skills** - Categorized technical and professional skills
5. **Contact** - Contact form and social media links

## 🛠️ Tech Stack

### Frontend
- React 19
- Tailwind CSS
- Shadcn UI Components
- React Router
- Axios

### Backend
- Python
- FastAPI
- MongoDB
- Motor (Async MongoDB driver)

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- MongoDB

### Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-game-nav
```

2. Install frontend dependencies:
```bash
cd frontend
yarn install
```

3. Install backend dependencies:
```bash
cd ../backend
pip install -r requirements.txt
```

4. Set up environment variables:

**Frontend** (`frontend/.env`):
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Backend** (`backend/.env`):
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_db
```

5. Start MongoDB:
```bash
mongod
```

6. Run the backend:
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

7. Run the frontend:
```bash
cd frontend
yarn start
```

The application will be available at `http://localhost:3000`

## 📫 Contact

- **Email**: wordpressdev225@gmail.com
- **LinkedIn**: [linkedin.com/in/dimitris-michailidis-97919a134](https://www.linkedin.com/in/dimitris-michailidis-97919a134)
- **GitHub**: [github.com/dimitrismi1995](https://github.com/dimitrismi1995)

## 📄 License

This project is personal portfolio website for Dimitris Michailidis.

## 🎨 Design Credits

Built with modern web technologies and creative design principles, emphasizing user experience and innovative navigation.
