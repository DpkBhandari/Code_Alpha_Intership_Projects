# 🔗 CodeAlpha_URLShortener

<div align="center">

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A full-stack URL Shortener built with MERN — CodeAlpha Backend Internship Task 1**

[![GitHub](https://img.shields.io/badge/GitHub-DpkBhandari-181717?style=flat-square&logo=github)](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_URLShortener)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Deepak%20Bhandari-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/deepak-bhandari-500467355/)

</div>

---

## 🔗 Links

| Resource | Link |
|----------|------|
| 📂 GitHub Repository | [DpkBhandari / Code_Alpha_Intership_Projects](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_URLShortener) |
| 👤 LinkedIn Profile | [Deepak Bhandari](https://www.linkedin.com/in/deepak-bhandari-500467355/) |
| 📢 LinkedIn Project Post |[Visit Linkedin](https://www.linkedin.com/posts/deepak-bhandari-500467355_codealpha-internship-backenddevelopment-ugcPost-7438920250101997568-joXj?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiF2BAB7Y_L34zxPGx0u4E07YFoZSF3Ab8) |

---

## 📸 Features

- ✅ Shorten any long URL instantly (works as guest or logged-in user)
- ✅ Custom slugs — e.g. `localhost:5001/my-brand`
- ✅ QR code generation for every short link
- ✅ Click analytics — total, unique, browser, device, OS, hourly & daily charts
- ✅ Expiry dates & click limits per link
- ✅ Pause / resume links anytime
- ✅ Tag-based organisation
- ✅ JWT authentication with secure routes
- ✅ Rate limiting, CORS, Helmet security headers
- ✅ Responsive React UI with Tailwind CSS + Framer Motion animations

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
| Charts     | Recharts                          |
| QR Code    | qrcode (server-side)              |
| Build Tool | Vite                              |

---

## 📁 Folder Structure

```
CodeAlpha_URLShortener/
├── backend/
│   ├── server.js
│   ├── .env
│   ├── package.json
│   ├── models/
│   │   ├── User.js
│   │   └── Url.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── url.js
│   │   ├── analytics.js
│   │   └── redirect.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── urlController.js
│   └── middleware/
│       ├── auth.js
│       ├── errorHandler.js
│       └── validate.js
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
        │   └── Analytics.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── UrlCard.jsx
        │   ├── CreateUrlModal.jsx
        │   ├── StatsCard.jsx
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
cd Code_Alpha_Intership_Projects/CodeAlpha_URLShortener
```

### 2. Setup Backend

```bash
cd backend
npm install
```

The `.env` file is pre-configured for local development:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/urlshortener
JWT_SECRET=supersecretjwtkey_changeme_in_production
JWT_EXPIRES_IN=7d
BASE_URL=http://localhost:5001
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
# Server running on http://localhost:5001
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

| Method | Endpoint                    | Auth     | Description                  |
|--------|-----------------------------|----------|------------------------------|
| POST   | /api/auth/register          | —        | Register new user            |
| POST   | /api/auth/login             | —        | Login                        |
| GET    | /api/auth/me                | Required | Get current user             |
| POST   | /api/urls                   | Optional | Create short URL             |
| GET    | /api/urls                   | Required | List your URLs (paginated)   |
| PATCH  | /api/urls/:id               | Required | Update URL settings          |
| DELETE | /api/urls/:id               | Required | Delete URL                   |
| GET    | /api/analytics/overview     | Required | Dashboard summary stats      |
| GET    | /api/analytics/:id          | Required | Per-URL analytics            |
| GET    | /:code                      | —        | Redirect to original URL     |

---

## 📊 Analytics Tracked

- Total clicks & unique clicks
- Browser breakdown (Chrome, Firefox, Safari…)
- Device type (desktop, mobile, tablet)
- Clicks by hour of day (bar chart)
- Clicks over last 30 days (line chart)

---

## 📤 Pushing to GitHub

```bash
cd CodeAlpha_URLShortener
git add .
git commit -m "feat: URL Shortener - CodeAlpha Task 1 MERN"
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
