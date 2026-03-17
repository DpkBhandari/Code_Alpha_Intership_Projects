# 💼 CodeAlpha_JobBoard

<div align="center">

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A full-stack Job Board Platform built with MERN — CodeAlpha Backend Internship Task 4**

[![GitHub](https://img.shields.io/badge/GitHub-DpkBhandari-181717?style=flat-square&logo=github)](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_JobBoard)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Deepak%20Bhandari-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/deepak-bhandari-500467355/)

</div>

---

## 🔗 Links

| Resource | Link |
|----------|------|
| 📂 GitHub Repository | [DpkBhandari / Code_Alpha_Intership_Projects](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_JobBoard) |
| 👤 LinkedIn Profile | [Deepak Bhandari](https://www.linkedin.com/in/deepak-bhandari-500467355/) |
| 📢 LinkedIn Project Post | [Visit Linkedin](https://www.linkedin.com/posts/deepak-bhandari-500467355_codealpha-internship-backenddevelopment-ugcPost-7439605927097327616-v_U8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiF2BAB7Y_L34zxPGx0u4E07YFoZSF3Ab8)|

---

## 📸 Features

- ✅ Browse and search jobs with category, type and location filters
- ✅ Apply for jobs with a cover letter
- ✅ Track all your applications and their live status
- ✅ Post jobs as an employer and manage your listings
- ✅ Application status workflow: `applied → reviewing → shortlisted → hired / rejected`
- ✅ Open / close job listings at any time
- ✅ Skill tags and salary range on every listing
- ✅ Candidate profile with experience, education & skills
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
CodeAlpha_JobBoard/
├── backend/
│   ├── server.js
│   ├── .env
│   ├── package.json
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── Profile.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   ├── applications.js
│   │   └── profile.js
│   ├── controllers/
│   │   ├── jobController.js
│   │   └── applicationController.js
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
        │   ├── JobDetail.jsx
        │   ├── MyApplications.jsx
        │   └── PostJob.jsx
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
cd Code_Alpha_Intership_Projects/CodeAlpha_JobBoard
```

### 2. Setup Backend

```bash
cd backend
npm install
```

The `.env` file is pre-configured for local development:

```env
PORT=5004
MONGODB_URI=mongodb://localhost:27017/jobboard
JWT_SECRET=jobboard_secret_key_change_me
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
# Server running on http://localhost:5004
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

### Jobs
| Method | Endpoint           | Auth     | Description                        |
|--------|--------------------|----------|------------------------------------|
| GET    | /api/jobs          | Optional | List jobs (search + filter)        |
| GET    | /api/jobs/my       | Required | List jobs posted by me             |
| GET    | /api/jobs/:id      | Optional | Get single job detail              |
| POST   | /api/jobs          | Required | Post a new job                     |
| PATCH  | /api/jobs/:id      | Required | Update / open / close job          |
| DELETE | /api/jobs/:id      | Required | Delete job listing                 |

### Applications
| Method | Endpoint                          | Auth     | Description                        |
|--------|-----------------------------------|----------|------------------------------------|
| POST   | /api/applications/:jobId          | Required | Apply for a job                    |
| GET    | /api/applications/my              | Required | Get my applications                |
| GET    | /api/applications/job/:jobId      | Required | Get applicants for your job        |
| PATCH  | /api/applications/:id/status      | Required | Update application status          |

### Profile
| Method | Endpoint        | Auth     | Description             |
|--------|-----------------|----------|-------------------------|
| GET    | /api/profile    | Required | Get my profile          |
| PUT    | /api/profile    | Required | Create / update profile |

---

## 🏷️ Job Categories

`tech` · `design` · `marketing` · `sales` · `finance` · `hr` · `operations` · `other`

## 📋 Job Types

`full-time` · `part-time` · `contract` · `internship` · `remote`

## 📊 Application Status Flow

```
applied → reviewing → shortlisted → hired
                   ↘ rejected
```

---

## 📤 Pushing to GitHub

```bash
cd CodeAlpha_JobBoard
git add .
git commit -m "feat: Job Board Platform - CodeAlpha Task 4 MERN"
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
