// backend/routes/expenseRoutes.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const expenseController = require("../controllers/expenseController");

// All routes require auth
router.use(authMiddleware);

router.post("/", expenseController.addExpense);
router.get("/", expenseController.getExpenses);
router.get("/summary/categories", expenseController.categorySummary);
router.get("/:id", expenseController.getExpenseById);
router.put("/:id", expenseController.updateExpense);
router.delete("/:id", expenseController.deleteExpense);

module.exports = router;
