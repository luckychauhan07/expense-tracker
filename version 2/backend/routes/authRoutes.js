// backend/routes/authRoutes.js
const express = require("express");
const router = express.Router();
const {
	signup,
	login,
	me,
	postLogout,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", signup);
router.post("/login", login);
router.post("/logout", authMiddleware, postLogout);
router.get("/me", authMiddleware, me);

module.exports = router;
