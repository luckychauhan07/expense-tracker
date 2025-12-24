// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET || "SECRET_KEY";

module.exports = function (req, res, next) {
	const authHeader = req.headers.authorization;
	if (!authHeader)
		return res.status(401).json({ msg: "Authorization header missing" });

	const token = authHeader.split(" ")[1];
	if (!token) return res.status(401).json({ msg: "Token missing" });

	try {
		const payload = jwt.verify(token, jwtSecret);
		// payload.id is expected to be string representation of ObjectId
		req.user = {
			userId: payload.id,
		};
		next();
	} catch (err) {
		return res.status(401).json({ msg: "Invalid or expired token" });
	}
};
