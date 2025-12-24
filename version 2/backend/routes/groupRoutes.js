// backend/routes/authRoutes.js
const express = require("express");
const { createGroups, addMembers } = require("../controllers/groupController");
const router = express.Router();

router.post("/", (req, res) => {
	console.log("welcome to groups api routes");
	res.status(200).json({ msg: "welcome to groups api routes" });
});
router.post("/create-group", createGroups);
router.post("/add-members", addMembers);

module.exports = router;
