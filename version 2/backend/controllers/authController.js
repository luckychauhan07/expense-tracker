// backend/controllers/authController.js
const { getDb } = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");
const { findUserByEmail } = require("../models/Users");
const User = require("../models/Users");
const { check, validationResult } = require("express-validator");

const jwtSecret = process.env.JWT_SECRET || "SECRET_KEY";
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "7d";

exports.signup = [
	check("firstName")
		.trim()
		.notEmpty()
		.withMessage("First name is required.")
		.isLength({ min: 2 })
		.withMessage("First name must be at least 2 characters long."),

	// --- Last Name Validation ---
	check("lastName")
		.trim()
		.notEmpty()
		.withMessage("Last name is required.")
		.isLength({ min: 2 })
		.withMessage("Last name must be at least 2 characters long."),

	// --- Email Validation ---
	check("email")
		.isEmail()
		.withMessage("Please enter a valid email address.")
		.normalizeEmail(),

	// --- Password Validation ---
	check("password")
		.isLength({ min: 8 })
		.withMessage("Password must be at least 8 characters long.")
		.matches(/[A-Z]/)
		.withMessage("Password must contain at least one uppercase letter.")
		.matches(/[0-9]/)
		.withMessage("Password must contain at least one number.")
		.matches(/[^A-Za-z0-9]/) // Matches any character that is not a letter or a number
		.withMessage("Password must contain at least one special character."),

	// --- Confirm Password Validation ---
	check("confirmPassword").custom((value, { req }) => {
		if (value !== req.body.password) {
			throw new Error("Passwords do not match.");
		}
		return true; // Indicates the success of this synchronous custom validator
	}),
	async (req, res) => {
		const errorsObjects = validationResult(req);
		let errors = [];
		errorsObjects.array().forEach((err) => {
			errors.push(err.msg);
		});
		if (errors.length > 0) {
			console.log("errors are occured");
			return res.status(422).status(422).json({
				msg: "validation failed",
				errors,
			});
		}
		try {
			let { firstName, lastName, email, password, confirmPassword } =
				req.body;
			if (!firstName || !email || !password || !confirmPassword)
				return res
					.status(400)
					.json({ msg: "firstName,email,password required" });

			const existing = await findUserByEmail(email);
			if (existing)
				return res
					.status(400)
					.json({ msg: "Email already registered" });
			if (password !== confirmPassword) {
				res.status(400).json({ msg: "password not matched" });
			}
			const hashed = await bcrypt.hash(password, 10);
			const user = new User(
				firstName,
				lastName,
				email,
				(password = hashed)
			);
			const result = await user.save();
			console.log(result);
			const createdUser = {
				id: result.insertedId.toString(),
				firstName,
				email,
			};
			const token = jwt.sign({ id: user.id }, jwtSecret, {
				expiresIn: jwtExpiresIn,
			});

			res.status(201).json({ createdUser, token });
		} catch (err) {
			console.error("signup err", err);
			res.status(500).json({ msg: "Server error" });
		}
	},
];

exports.login = async (req, res) => {
	try {
		const db = getDb();
		const { email, password } = req.body;
		if (!email || !password)
			return res.status(400).json({ msg: "email,password required" });

		const user = await findUserByEmail(email);
		if (!user) return res.status(401).json({ msg: "Invalid credentials" });
		console.log(user);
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
exports.postLogout = (req, res) => {
	console.log(req.user.userId);
	res.status(200).json({
		msg: "remove the cookie from localstorage on client side",
	});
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
