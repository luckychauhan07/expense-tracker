// EXTERNAL MODULES
require("dotenv").config();
const express = require("express");
const cors = require("cors");

// INTERNAL MODULES
const { connectDB } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const groupRoutes = require("./routes/groupRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

// health
app.get("/", (req, res) => res.json({ msg: "Expense Tracker API - running" }));

// routes
app.use("/api/auth", authRoutes);
app.use(authMiddleware);
app.use("/api/expenses", expenseRoutes);
app.use("/api/groups", groupRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
	try {
		await connectDB();
		app.listen(PORT, () =>
			console.log(`🚀 Server listening on port ${PORT}`)
		);
	} catch (err) {
		console.error("Failed to start server:", err);
		process.exit(1);
	}
}

start();
