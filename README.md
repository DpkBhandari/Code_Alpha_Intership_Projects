<div align="center">

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=32&duration=3000&pause=1000&color=6366F1&center=true&vCenter=true&width=600&lines=Code+Alpha+Internship+Projects;Backend+Development+%7C+MERN+Stack;by+Deepak+Bhandari" alt="Typing SVG" />

<br/>

![Made with MERN](https://img.shields.io/badge/Stack-MERN-6366f1?style=for-the-badge&logo=mongodb&logoColor=white)
![Internship](https://img.shields.io/badge/CodeAlpha-Backend%20Internship-10b981?style=for-the-badge)
![Duration](https://img.shields.io/badge/Duration-1%20Month-f59e0b?style=for-the-badge)
![Projects](https://img.shields.io/badge/Projects-4%20Completed-ef4444?style=for-the-badge)

<br/>

**👨‍💻 Deepak Bhandari** &nbsp;|&nbsp; Backend Development Intern &nbsp;|&nbsp; CodeAlpha

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Deepak%20Bhandari-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/deepak-bhandari-500467355/)
[![GitHub](https://img.shields.io/badge/GitHub-DpkBhandari-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects)

</div>

---

## 📌 About This Repository

This repository contains **4 full-stack web applications** built during my **1-month Backend Development Internship at CodeAlpha**. Each project is built using the **MERN stack** (MongoDB, Express.js, React, Node.js) with Tailwind CSS for styling and Framer Motion for animations, following industry-standard architecture and best practices.

---

## 🗂️ Projects Overview

| # | Project | Description | Port |
|---|---------|-------------|------|
| 1 | [🔗 URL Shortener](#-task-1--url-shortener) | Shorten URLs with analytics & QR codes | 5001 |
| 2 | [🎫 Event Registration](#-task-2--event-registration-system) | Create & register for events with waitlist | 5002 |
| 3 | [🍽️ Restaurant Management](#️-task-3--restaurant-management-system) | Full restaurant ops — menu, orders, inventory | 5003 |
| 4 | [💼 Job Board](#-task-4--job-board-platform) | Post & apply for jobs with application tracking | 5004 |

---

## 🔗 Task 1 — URL Shortener

> **Repo:** `CodeAlpha_URLShortener`

A production-grade URL shortening service with real-time click analytics, QR code generation, and custom branded slugs.

### Features
- ⚡ Instant URL shortening (works as guest or logged-in user)
- 🎯 Custom slugs — e.g. `localhost:5001/my-brand`
- 📊 Click analytics — browser, device, OS, hourly & daily charts
- 🔲 QR code generation for every short link
- ⏰ Expiry dates & per-link click limits
- 🔄 Pause / resume links anytime
- 🏷️ Tag-based link organisation

### Tech Used
`Node.js` `Express.js` `MongoDB` `Mongoose` `JWT` `bcryptjs` `nanoid` `qrcode` `ua-parser-js` `React` `Tailwind CSS` `Framer Motion` `Recharts` `Vite`

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/urls` | Create short URL |
| GET | `/api/urls` | Get all user URLs |
| DELETE | `/api/urls/:id` | Delete URL |
| GET | `/api/analytics/overview` | Dashboard stats |
| GET | `/:code` | Redirect to original URL |

---

## 🎫 Task 2 — Event Registration System

> **Repo:** `CodeAlpha_EventRegistration`

A full-featured event management platform where organisers can create events and attendees can register, view details, and manage their registrations.

### Features
- 🔍 Browse & search events with category filters
- 🎟️ Register / cancel registrations
- ⏳ Automatic waitlist when event is full
- 📋 Organiser dashboard with registration counts
- 🎨 Category-based event cards (conference, workshop, webinar, concert, etc.)
- 📅 Capacity tracking with progress bar

### Tech Used
`Node.js` `Express.js` `MongoDB` `Mongoose` `JWT` `bcryptjs` `React` `Tailwind CSS` `Framer Motion` `Vite`

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | List all events |
| POST | `/api/events` | Create event |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations/:eventId` | Register for event |
| PATCH | `/api/registrations/:id/cancel` | Cancel registration |
| GET | `/api/registrations/my` | Get my registrations |

---

## 🍽️ Task 3 — Restaurant Management System

> **Repo:** `CodeAlpha_RestaurantMgmt`

A complete restaurant operations platform covering menu management, order lifecycle, table management, inventory tracking, and daily sales reports.

### Features
- 🍕 Full menu management — add items, toggle availability, filter by category
- 📋 Order creation with live kitchen status pipeline (Pending → Preparing → Ready → Served)
- 🪑 Table management — track occupancy status in real time
- 📦 Inventory management with low-stock alerts
- 📊 Daily revenue and order status breakdown dashboard
- 🔢 Auto-generated order numbers

### Tech Used
`Node.js` `Express.js` `MongoDB` `Mongoose` `JWT` `bcryptjs` `React` `Tailwind CSS` `Framer Motion` `Vite`

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | Get menu items |
| POST | `/api/menu` | Add menu item |
| POST | `/api/orders` | Place new order |
| PATCH | `/api/orders/:id/status` | Update order status |
| GET | `/api/orders/report/daily` | Daily revenue report |
| GET | `/api/tables` | Get all tables |
| GET | `/api/inventory` | Get inventory |

---

## 💼 Task 4 — Job Board Platform

> **Repo:** `CodeAlpha_JobBoard`

A professional job board where employers can post listings and candidates can search, filter, apply with cover letters, and track application status.

### Features
- 🔍 Search & filter jobs by category, type, experience level
- 📝 Apply with a cover letter
- 📬 Application status tracking — Applied → Reviewing → Shortlisted → Hired / Rejected
- 🏢 Employer dashboard to manage listings
- 💼 Skill tags and salary range display
- 🔄 Open / close job listings

### Tech Used
`Node.js` `Express.js` `MongoDB` `Mongoose` `JWT` `bcryptjs` `React` `Tailwind CSS` `Framer Motion` `Vite`

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | Browse all jobs |
| POST | `/api/jobs` | Post a job |
| POST | `/api/applications/:jobId` | Apply to a job |
| GET | `/api/applications/my` | My applications |
| PATCH | `/api/applications/:id/status` | Update app status |

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology |
|-------|-----------|
| **Runtime** | Node.js |
| **Backend Framework** | Express.js |
| **Database** | MongoDB Atlas / Local |
| **ODM** | Mongoose |
| **Authentication** | JSON Web Tokens (JWT) |
| **Password Hashing** | bcryptjs |
| **Frontend** | React 18 + Vite |
| **Styling** | Tailwind CSS v3 |
| **Animations** | Framer Motion |
| **HTTP Client** | Axios |
| **Charts** | Recharts |
| **Security** | Helmet, CORS, Rate Limiting |

</div>

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Git

### Run any project

```bash
# Clone the repository
git clone https://github.com/DpkBhandari/Code_Alpha_Intership_Projects.git

# Navigate to any project
cd CodeAlpha_URLShortener       # or EventRegistration, RestaurantMgmt, JobBoard

# Backend
cd backend
npm install
npm run dev        # runs on respective port (5001–5004)

# Frontend (new terminal)
cd ../frontend
npm install
npm run dev        # runs on http://localhost:5173
```

> Make sure MongoDB is running before starting the backend.

---

## 📁 Folder Structure

Each project follows the same clean architecture:

```
CodeAlpha_ProjectName/
├── backend/
│   ├── server.js              # Express app entry point
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API route definitions
│   ├── controllers/           # Business logic
│   ├── middleware/            # Auth, error handler, validation
│   └── .env                   # Environment variables
└── frontend/
    ├── src/
    │   ├── pages/             # Route-level components
    │   ├── components/        # Reusable UI components
    │   ├── context/           # React Context (Auth)
    │   └── utils/             # Axios API service
    ├── tailwind.config.js
    └── vite.config.js
```

---

## 🔐 Security Features Applied

- ✅ JWT-based stateless authentication
- ✅ Password hashing with bcryptjs (salt rounds: 12)
- ✅ Helmet.js HTTP security headers
- ✅ CORS configured for specific frontend origin
- ✅ Global API rate limiting (100 req / 15 min)
- ✅ Input validation on all endpoints
- ✅ MongoDB injection protection via Mongoose
- ✅ Environment variables for all secrets

---

## 🎓 Internship Details

| Field | Details |
|-------|---------|
| **Company** | CodeAlpha |
| **Role** | Backend Development Intern |
| **Duration** | 1 Month |
| **Domain** | Backend Development |
| **Tasks Completed** | 4 / 4 |
| **Stack** | MERN (MongoDB, Express, React, Node.js) |

---

## 👨‍💻 Author

<div align="center">

**Deepak Bhandari**

[![LinkedIn](https://img.shields.io/badge/Connect%20on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/deepak-bhandari-500467355/)
[![GitHub](https://img.shields.io/badge/Follow%20on-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects)

*Built with ❤️ during the CodeAlpha Backend Development Internship*

</div>

---

<div align="center">
<sub>⭐ If you found this helpful, give it a star!</sub>
</div>