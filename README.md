# 💰 FinTrack — Personal Expense Tracker

A production-ready full-stack expense tracker with JWT auth, multi-user support,
advanced analytics, budget limits, dark mode, and a fully responsive UI.

---

## 📁 Project Structure

```
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, Login, GetMe
│   │   ├── transactionController.js
│   │   ├── analyticsController.js
│   │   └── budgetController.js
│   ├── middleware/
│   │   └── auth.js                # JWT protect middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   └── Budget.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   ├── analytics.js
│   │   └── budget.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── css/
    │   └── style.css              # Full design system + dark mode
    ├── js/
    │   ├── api.js                 # Centralised fetch wrapper
    │   ├── app.js                 # Theme, navigation, auth guard
    │   ├── dashboard.js           # Summary cards + charts
    │   ├── transactions.js        # CRUD, filters, pagination
    │   ├── analytics.js           # Line + pie charts, trends table
    │   └── budget.js              # Budget limits + progress bars
    ├── auth.html                  # Login / Register
    └── index.html                 # Main app shell
```

---

## 🚀 Local Setup

### 1. Prerequisites
- Node.js v18+
- MongoDB running locally **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 2. Backend

```bash
cd backend
cp .env.example .env          # Edit .env with your values
npm install
npm run dev                   # Starts on http://localhost:5000
```

**.env values:**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fintrack
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Frontend

Open `frontend/auth.html` directly in a browser, **or** serve with:

```bash
npx serve frontend
# → http://localhost:3000
```

> **Note:** If you change the backend port, update `API_BASE` in `frontend/js/api.js`.

---

## 🌐 Deployment

### Backend → Render

1. Push `backend/` folder to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set build command: `npm install`
4. Set start command: `node server.js`
5. Add environment variables from `.env.example`

### Frontend → Vercel / Netlify

1. Push `frontend/` folder to GitHub
2. Import on [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com)
3. Update `API_BASE` in `frontend/js/api.js` to your Render URL

---

## ✨ Feature List

| Feature                          | Details                                      |
|----------------------------------|----------------------------------------------|
| 🔐 JWT Authentication            | Register · Login · Logout · Auto-redirect    |
| 👥 Multi-user                    | Fully isolated per-user data                 |
| 💳 Transactions                  | Add · Edit · Delete · Sort by date           |
| 🔍 Filters & Search              | By category · type · date range · keyword    |
| 📄 Pagination                    | 15 per page, smart ellipsis                  |
| 📊 Dashboard Charts              | Monthly bar + category doughnut              |
| 📈 Analytics                     | Full-year line chart · pie · trends table    |
| 💡 Spending Insights             | Month-over-month % change per category       |
| 🎯 Budget Limits                 | Per-category · warning at 75% · over-budget  |
| 🌙 Dark Mode                     | Persisted in localStorage                    |
| 📱 Responsive                    | Mobile sidebar · stacked grids               |
| 🎨 Design System                 | CSS variables · Sora font · smooth anims     |
| 🔔 Toast Notifications           | Success / error / info                       |
| 🧹 MVC Architecture              | Models · Controllers · Routes separated      |
| 🛡️ Security                      | bcrypt passwords · JWT · input validation    |

---

## 🔌 API Reference

| Method | Endpoint                    | Auth | Description              |
|--------|-----------------------------|------|--------------------------|
| POST   | /api/auth/register          | ❌   | Create account           |
| POST   | /api/auth/login             | ❌   | Login → JWT token        |
| GET    | /api/auth/me                | ✅   | Current user info        |
| GET    | /api/transactions           | ✅   | List (filters/pagination)|
| POST   | /api/transactions           | ✅   | Create transaction       |
| PUT    | /api/transactions/:id       | ✅   | Update transaction       |
| DELETE | /api/transactions/:id       | ✅   | Delete transaction       |
| GET    | /api/transactions/summary   | ✅   | Income/expense totals    |
| GET    | /api/analytics/monthly      | ✅   | 12-month breakdown       |
| GET    | /api/analytics/category     | ✅   | Category totals (month)  |
| GET    | /api/analytics/trends       | ✅   | MoM % changes            |
| GET    | /api/budget                 | ✅   | Budgets with spending    |
| POST   | /api/budget                 | ✅   | Set/update budget        |
| DELETE | /api/budget/:id             | ✅   | Remove budget            |
