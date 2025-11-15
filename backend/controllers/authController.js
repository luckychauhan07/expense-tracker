// backend/controllers/authController.js
const { getDb } = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");

const jwtSecret = process.env.JWT_SECRET || "SECRET_KEY";
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "7d";

exports.signup = async (req, res) => {
	try {
		const db = getDb();
		const { name, email, password } = req.body;
		if (!name || !email || !password)
			return res
				.status(400)
				.json({ msg: "name,email,password required" });

		const existing = await db
			.collection("users")
			.findOne({ email: email.toLowerCase() });
		if (existing)
			return res.status(400).json({ msg: "Email already registered" });

		const hashed = await bcrypt.hash(password, 10);
		const result = await db.collection("users").insertOne({
			name,
			email: email.toLowerCase(),
			password: hashed,
			createdAt: new Date(),
			wins: 0,
			losses: 0,
		});

		const user = {
			id: result.insertedId.toString(),
			name,
			email: email.toLowerCase(),
		};
		const token = jwt.sign({ id: user.id }, jwtSecret, {
			expiresIn: jwtExpiresIn,
		});

		res.status(201).json({ user, token });
	} catch (err) {
		console.error("signup err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

exports.login = async (req, res) => {
	try {
		const db = getDb();
		const { email, password } = req.body;
		if (!email || !password)
			return res.status(400).json({ msg: "email,password required" });

		const user = await db
			.collection("users")
			.findOne({ email: email.toLowerCase() });
		if (!user) return res.status(401).json({ msg: "Invalid credentials" });

		const match = await bcrypt.compare(password, user.password);
		if (!match) return res.status(401).json({ msg: "Invalid credentials" });

		const token = jwt.sign({ id: user._id.toString() }, jwtSecret, {
			expiresIn: jwtExpiresIn,
		});
		const safeUser = {
			id: user._id.toString(),
			name: user.name,
			email: user.email,
		};
		res.json({ user: safeUser, token });
	} catch (err) {
		console.error("login err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

exports.me = async (req, res) => {
	try {
		const db = getDb();
		const user = await db
			.collection("users")
			.findOne(
				{ _id: new ObjectId(req.userId) },
				{ projection: { password: 0 } }
			);
		if (!user) return res.status(404).json({ msg: "User not found" });
		user.id = user._id.toString();
		delete user._id;
		res.json({ user });
	} catch (err) {
		console.error("me err", err);
		res.status(500).json({ msg: "Server error" });
	}
};
