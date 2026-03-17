# 🍽️ CodeAlpha_RestaurantMgmt

<div align="center">

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A full-stack Restaurant Management System built with MERN — CodeAlpha Backend Internship Task 3**

[![GitHub](https://img.shields.io/badge/GitHub-DpkBhandari-181717?style=flat-square&logo=github)](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_RestaurantMgmt)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Deepak%20Bhandari-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/deepak-bhandari-500467355/)

</div>

---

## 🔗 Links

| Resource | Link |
|----------|------|
| 📂 GitHub Repository | [DpkBhandari / Code_Alpha_Intership_Projects](https://github.com/DpkBhandari/Code_Alpha_Intership_Projects/tree/main/CodeAlpha_RestaurantMgmt) |
| 👤 LinkedIn Profile | [Deepak Bhandari](https://www.linkedin.com/in/deepak-bhandari-500467355/) |
| 📢 LinkedIn Project Post | [Visit Linkdin](https://www.linkedin.com/posts/deepak-bhandari-500467355_codealpha-internship-backenddevelopment-ugcPost-7439602927608152064-Lhp6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiF2BAB7Y_L34zxPGx0u4E07YFoZSF3Ab8)  |

---

## 📸 Features

- ✅ Full menu management — add items, toggle availability, filter by category
- ✅ Order creation with multi-item selection and live status updates
- ✅ Kitchen status workflow: `pending → preparing → ready → served`
- ✅ Table management — add tables, update status (available / occupied / reserved / cleaning)
- ✅ Inventory tracking with low-stock alerts
- ✅ Daily revenue & order count report dashboard
- ✅ Auto-calculates subtotal, 5% tax and total for every order
- ✅ Auto-generates unique order numbers (e.g. `ORD-482931`)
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
CodeAlpha_RestaurantMgmt/
├── backend/
│   ├── server.js
│   ├── .env
│   ├── package.json
│   ├── models/
│   │   ├── User.js
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── Table.js
│   │   └── Inventory.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── menu.js
│   │   ├── orders.js
│   │   ├── tables.js
│   │   └── inventory.js
│   ├── controllers/
│   │   ├── menuController.js
│   │   ├── orderController.js
│   │   ├── tableController.js
│   │   └── inventoryController.js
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
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── Menu.jsx
        │   ├── Orders.jsx
        │   ├── Tables.jsx
        │   └── Inventory.jsx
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
cd Code_Alpha_Intership_Projects/CodeAlpha_RestaurantMgmt
```

### 2. Setup Backend

```bash
cd backend
npm install
```

The `.env` file is pre-configured for local development:

```env
PORT=5003
MONGODB_URI=mongodb://localhost:27017/restaurantmgmt
JWT_SECRET=restaurant_secret_key_change_me
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
# Server running on http://localhost:5003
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

### Menu
| Method | Endpoint          | Auth     | Description          |
|--------|-------------------|----------|----------------------|
| GET    | /api/menu         | —        | Get all menu items   |
| POST   | /api/menu         | Required | Add new menu item    |
| PATCH  | /api/menu/:id     | Required | Update menu item     |
| DELETE | /api/menu/:id     | Required | Delete menu item     |

### Orders
| Method | Endpoint                     | Auth     | Description              |
|--------|------------------------------|----------|--------------------------|
| POST   | /api/orders                  | Required | Create new order         |
| GET    | /api/orders                  | Required | List orders (filterable) |
| PATCH  | /api/orders/:id/status       | Required | Advance order status     |
| GET    | /api/orders/report/daily     | Required | Today's revenue report   |

### Tables
| Method | Endpoint          | Auth     | Description           |
|--------|-------------------|----------|-----------------------|
| GET    | /api/tables       | Required | Get all tables        |
| POST   | /api/tables       | Required | Add new table         |
| PATCH  | /api/tables/:id   | Required | Update table status   |

### Inventory
| Method | Endpoint              | Auth     | Description              |
|--------|-----------------------|----------|--------------------------|
| GET    | /api/inventory        | Required | Get inventory items      |
| POST   | /api/inventory        | Required | Add inventory item       |
| PATCH  | /api/inventory/:id    | Required | Update stock quantity    |
| DELETE | /api/inventory/:id    | Required | Delete item              |

---

## 🍕 Menu Categories

`starter` · `main` · `dessert` · `beverage` · `special`

## 📦 Inventory Categories

`vegetable` · `meat` · `dairy` · `grain` · `spice` · `beverage` · `other`

## 🔄 Order Status Flow

```
pending → preparing → ready → served
```

---

## 📤 Pushing to GitHub

```bash
cd CodeAlpha_RestaurantMgmt
git add .
git commit -m "feat: Restaurant Management System - CodeAlpha Task 3 MERN"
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
