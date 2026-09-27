# 🌿 AyuCare – Smart Ayurvedic Health Assistant

AyuCare is an intelligent platform that combines traditional Ayurvedic knowledge with modern technology to provide personalized health insights and natural remedies. It aims to promote holistic wellness through safe, natural, and accessible healthcare solutions.

---

## 🎯 Objective

AyuCare is designed to:

* Promote natural and Ayurvedic healthcare practices
* Provide personalized remedies based on user symptoms
* Bridge the gap between traditional knowledge and modern technology
* Demonstrate real-world problem solving using full-stack development

---

## 🧠 Key Features

* 🌿 Symptom-based Ayurvedic remedy suggestions
* 📊 Health tracking dashboard
* 🤖 Intelligent recommendation system (rule-based / ML-based)
* 🔐 Secure user authentication system
* 📱 Fully responsive and user-friendly interface

---

## 🛠️ Tech Stack

**Frontend:** React, Tailwind CSS
**Backend:** Node.js / Express OR Flask
**Database:** MongoDB
**Tools & Technologies:** Git, Docker (optional), REST APIs

---

## 💡 How It Works

User Input → Symptom Analysis → Ayurvedic Knowledge Base → Personalized Recommendations

---

## 🏗️ Architecture

Frontend (React) communicates with Backend APIs (Node.js/Flask), which process user data and fetch relevant remedies from the database.

---

## 🖼️ Screenshots

*Add screenshots or GIFs of your UI here to showcase the application.*

---

## ⚙️ Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (optional, for local MongoDB)
- [Google Gemini API key](https://aistudio.google.com/apikey) (optional, for AI chatbot)

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd Ayu-Care-main
```

### 2. Install all dependencies

From the project root:

```bash
npm run install:all
```

Or install separately:

```bash
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configure environment variables

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` and set:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — any long random string for development
- `GEMINI_API_KEY` — your Google Gemini API key (for AI chatbot)

### 4. Start MongoDB (for backend auth + AI chatbot)

**Option A — Docker (recommended):**

```bash
npm run db:up
```

**Option B — MongoDB Atlas:**

Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and paste the connection string into `MONGO_URI` in `backend/.env`.

### 5. Run the project

**Full stack (frontend + mock API + backend):**

```bash
npm run dev
```

**Frontend + mock data only (no backend; demo login still works via JSON Server):**

```bash
npm run dev:frontend
```

Open **http://127.0.0.1:5173** in your browser (not `0.0.0.0`).

| Service | URL | Purpose |
|---------|-----|---------|
| React frontend | http://127.0.0.1:5173 | Main UI (proxies API + mock data) |
| JSON Server | http://127.0.0.1:3001 | Mock page data |
| Express backend | http://127.0.0.1:5000 | Auth API & AI chatbot |

MongoDB is optional. If it is not running, the backend still starts and stores accounts in `backend/data/users.json`.

### Demo login

Use the seeded account (works with or without MongoDB):

- **Email:** `kush@gmail.com`
- **Username:** `kush_dutta`
- **Password:** `12345678`

Or create a new account on the Register tab with any email (including Gmail).

### Troubleshooting

- **Port already in use / project will not start:** Stop other apps using ports 5173, 3001, or 5000, then run `npm run dev` from the project root (not from `frontend` and `backend` at the same time).
- **Login fails:** Use the demo account above, or register first. Login talks to the Express backend through the Vite proxy, so start the app with `npm run dev`.
- **Cannot open localhost:** Use `http://127.0.0.1:5173`. If Vite prints a different port, use that URL instead.
- **AI chatbot not working:** Add a valid `GEMINI_API_KEY` in `backend/.env`. Login is not required for chat.

---

## 🤝 Contributing

Contributions are welcome!

Steps to contribute:

1. Fork the repository
2. Create a new branch (`feature/your-feature`)
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 🚀 Future Scope

* 🌍 Multi-language support
* 📱 Mobile application integration
* ⌚ Integration with wearable health devices
* 📊 Advanced analytics for health insights

---

## 🌟 Why This Project?

AyuCare demonstrates:

* Real-world healthcare application
* Integration of traditional Ayurvedic knowledge with modern technology
* Scalable full-stack architecture
* Team collaboration and clean project structure

---

## 📄 License

This project is licensed under the MIT License.
