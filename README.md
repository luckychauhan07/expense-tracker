# 💰 MERN Expense Tracker

A full-stack Expense Tracker built using **MongoDB (Native Driver)**, **Express**, **React + Vite**, and **Node.js**.

This app includes:

-   User Authentication (JWT)
-   Add / Edit / Delete Expenses
-   Expense Filtering & Search
-   Pagination
-   Category-Wise Charts (Chart.js)
-   Dark/Light Mode System
-   Modern UI (TailwindCSS)
-   Fully Deployable on Vercel + Render
-   MongoDB Atlas Integration

## 🌐 Live Demo

- **Frontend (Vercel):** [Expense Tracker](https://expense-tracker-two-pied.vercel.app)
- **Backend API (Render):** [Expense Tracker API](https://expense-tracker-krbw.onrender.com)

---

## 🛠 Tech Stack

### **Frontend**

-   React + Vite
-   TailwindCSS
-   React Router
-   Chart.js + react-chartjs-2
-   JWT decoding
-   Context API (Auth + Theme)

### **Backend**

-   Node.js
-   Express.js
-   MongoDB Native Driver (not Mongoose)
-   JWT Authentication
-   CORS Enabled

### **Database**

-   MongoDB Atlas (free tier)

---

# 📂 Folder Structure

    expense-tracker/
    │
    ├── backend/
    │ ├── server.js
    │ ├── package.json
    │ ├── .env
    │ ├── config/
    │ ├── controllers/
    │ ├── middleware/
    │ ├── routes/
    │ ├── utils/
    │
    └── frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env
    ├── package.json
    ├── public/
    ├── src/
    ├── App.jsx
    ├── main.jsx
    ├── api.js
    ├── index.css
    ├── context/
    ├── components/
    ├── pages/

---

🧪 **API ROUTES**
**#Auth**

Method Route Description
POST /api/auth/signup Register user
POST /api/auth/login Login user
Expenses
Method Route Description
POST /api/expenses Add expense
GET /api/expenses List (filters + pag.)
DELETE /api/expenses/:id Delete expense
GET /api/expenses/summary/categories Category summary

🙌 Author

Lucky Chauhan
3rd year B.Tech (CSE)
Full Stack Developer
GitHub: https://github.com/luckychauhan07

LinkedIn: https://linkedin.com/in/lucky-3v7

⭐ Contributing

Pull requests are welcome.
For major changes, open an issue first.

📝 License

MIT License
© 2025 Lucky Chauhan
