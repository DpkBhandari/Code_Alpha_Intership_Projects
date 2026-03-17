# 🎟️ CodeAlpha_EventRegistration

<div align="center">

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A full-stack Event Registration System built with MERN — CodeAlpha Backend Internship Task 2**

[![GitHub](https://img.shields.io/badge/GitHub-DpkBhandari-181717?style=flat-square&logo=github)](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_EventRegistration)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Deepak%20Bhandari-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/deepak-bhandari-500467355/)

</div>

---

## 🔗 Links

| Resource | Link |
|----------|------|
| 📂 GitHub Repository | [DpkBhandari / Code_Alpha_Intership_Projects](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_EventRegistration) |
| 👤 LinkedIn Profile | [Deepak Bhandari](https://www.linkedin.com/in/deepak-bhandari-500467355/) |
| 📢 LinkedIn Project Post |[Visit Linkedin](https://www.linkedin.com/posts/deepak-bhandari-500467355_codealpha-internship-backenddevelopment-ugcPost-7439596413367435264-XXsH?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiF2BAB7Y_L34zxPGx0u4E07YFoZSF3Ab8)|

---

## 📸 Features

- ✅ Browse and search events with category and upcoming filters
- ✅ Register for events with one click — auto waitlist when full
- ✅ Cancel registrations from your personal dashboard
- ✅ Create and manage your own events as an organiser
- ✅ Seat capacity tracking with live progress bar
- ✅ Waitlist system when event reaches capacity
- ✅ View all your registrations in one place
- ✅ JWT authentication with protected routes
- ✅ Responsive UI with Tailwind CSS + Framer Motion animations

---

## 🛠 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Node.js, Express.js               |
| Database   | MongoDB + Mongoose                |
| Auth       | JWT + bcryptjs                    |
| Frontend   | React 18, React Router v6         |
| Styling    | Tailwind CSS v3                   |
| Animation  | Framer Motion                     |
| Build Tool | Vite                              |

---

## 📁 Folder Structure

```
CodeAlpha_EventRegistration/
├── backend/
│   ├── server.js
│   ├── .env
│   ├── package.json
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── events.js
│   │   └── registrations.js
│   ├── controllers/
│   │   ├── eventController.js
│   │   └── registrationController.js
│   └── middleware/
│       ├── auth.js
│       └── errorHandler.js
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── .env
    ├── package.json
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── pages/
        │   ├── Home.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── EventDetail.jsx
        │   ├── MyRegistrations.jsx
        │   └── CreateEvent.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   └── Loader.jsx
        ├── context/
        │   └── AuthContext.jsx
        └── utils/
            └── api.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB running locally (`mongod`) or a MongoDB Atlas URI

### 1. Clone the repository

```bash
git clone https://github.com/DpkBhandari/Code_Alpha_Intership_Projects.git
cd Code_Alpha_Intership_Projects/CodeAlpha_EventRegistration
```

### 2. Setup Backend

```bash
cd backend
npm install
```

The `.env` file is pre-configured for local development:

```env
PORT=5002
MONGODB_URI=mongodb://localhost:27017/eventregistration
JWT_SECRET=event_reg_secret_key_change_me
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
# Server running on http://localhost:5002
```

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
# App running on http://localhost:5173
```

---

## 🌐 API Endpoints

| Method | Endpoint                              | Auth     | Description                       |
|--------|---------------------------------------|----------|-----------------------------------|
| POST   | /api/auth/register                    | —        | Register new user                 |
| POST   | /api/auth/login                       | —        | Login                             |
| GET    | /api/auth/me                          | Required | Get current user                  |
| GET    | /api/events                           | Optional | List events (search + filter)     |
| GET    | /api/events/:id                       | Optional | Get single event details          |
| POST   | /api/events                           | Required | Create a new event                |
| PATCH  | /api/events/:id                       | Required | Update your event                 |
| DELETE | /api/events/:id                       | Required | Delete your event                 |
| POST   | /api/registrations/:eventId           | Required | Register for an event             |
| GET    | /api/registrations/my                 | Required | List my registrations             |
| PATCH  | /api/registrations/:id/cancel         | Required | Cancel a registration             |
| GET    | /api/registrations/event/:eventId     | Required | List registrations for your event |

---

## 🎫 Event Categories

`conference` · `workshop` · `webinar` · `meetup` · `concert` · `sports` · `other`

---

## 📤 Pushing to GitHub

```bash
cd CodeAlpha_EventRegistration
git add .
git commit -m "feat: Event Registration System - CodeAlpha Task 2 MERN"
git push origin main
```

---

## 👨‍💻 Author

**Deepak Bhandari**

[![GitHub](https://img.shields.io/badge/GitHub-DpkBhandari-181717?style=flat-square&logo=github)](https://github.com/DpkBhandari)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Deepak%20Bhandari-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/deepak-bhandari-500467355/)

---

## 📞 Contact — CodeAlpha

Made with ❤️ for **CodeAlpha Backend Internship**

- Website: [www.codealpha.tech](https://www.codealpha.tech)
- Email: services@codealpha.tech
