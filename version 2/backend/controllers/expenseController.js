// backend/controllers/expenseController.js
const { getDb } = require("../config/db");
const { ObjectId } = require("mongodb");

const DEFAULT_PAGE_SIZE = 10;

function parseNumber(v, fallback = 0) {
	const n = Number(v);
	return Number.isFinite(n) ? n : fallback;
}

exports.addExpense = async (req, res) => {
	try {
		const db = getDb();
		const { amount, category, description, date } = req.body;
		if (amount == null || !category)
			return res
				.status(400)
				.json({ msg: "amount and category required" });

		const doc = {
			userId: new ObjectId(req.userId),
			amount: parseFloat(amount),
			category,
			description: description || "",
			date: date ? new Date(date) : new Date(),
			createdAt: new Date(),
		};

		const result = await db.collection("expenses").insertOne(doc);
		res.status(201).json({
			msg: "Expense added",
			id: result.insertedId.toString(),
		});
	} catch (err) {
		console.error("addExpense err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

exports.getExpenses = async (req, res) => {
	try {
		const db = getDb();
		const userId = new ObjectId(req.userId);

		// Query params: page, pageSize, category, fromDate, toDate, sortBy (amount/date), sortOrder (asc/desc), minAmount, maxAmount, search
		const {
			page = 1,
			pageSize = DEFAULT_PAGE_SIZE,
			category,
			fromDate,
			toDate,
			sortBy = "date",
			sortOrder = "desc",
			minAmount,
			maxAmount,
			search,
		} = req.query;

		const query = { userId };

		if (category) query.category = category;
		if (fromDate || toDate) {
			query.date = {};
			if (fromDate) query.date.$gte = new Date(fromDate);
			if (toDate) query.date.$lte = new Date(toDate);
		}
		if (minAmount)
			query.amount = { ...query.amount, $gte: parseNumber(minAmount) };
		if (maxAmount)
			query.amount = { ...query.amount, $lte: parseNumber(maxAmount) };
		if (search) {
			const s = search.trim();
			query.$or = [
				{ description: { $regex: s, $options: "i" } },
				{ category: { $regex: s, $options: "i" } },
			];
		}

		const sortField = sortBy === "amount" ? "amount" : "date";
		const sortDir = sortOrder === "asc" ? 1 : -1;

		const p = Math.max(1, parseInt(page));
		const ps = Math.max(1, parseInt(pageSize));

		const cursor = db
			.collection("expenses")
			.find(query)
			.sort({ [sortField]: sortDir });
		const total = await cursor.count();
		const expenses = await cursor
			.skip((p - 1) * ps)
			.limit(ps)
			.toArray();

		// Convert ObjectId and dates for client friendliness
		const items = expenses.map((e) => ({
			id: e._id.toString(),
			amount: e.amount,
			category: e.category,
			description: e.description,
			date: e.date,
			createdAt: e.createdAt,
		}));

		res.json({ total, page: p, pageSize: ps, items });
	} catch (err) {
		console.error("getExpenses err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

exports.getExpenseById = async (req, res) => {
	try {
		const db = getDb();
		const id = req.params.id;
		if (!ObjectId.isValid(id))
			return res.status(400).json({ msg: "Invalid id" });

		const doc = await db.collection("expenses").findOne({
			_id: new ObjectId(id),
			userId: new ObjectId(req.userId),
		});
		if (!doc) return res.status(404).json({ msg: "Not found" });

		res.json({
			id: doc._id.toString(),
			amount: doc.amount,
			category: doc.category,
			description: doc.description,
			date: doc.date,
			createdAt: doc.createdAt,
		});
	} catch (err) {
		console.error("getExpenseById err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

exports.updateExpense = async (req, res) => {
	try {
		const db = getDb();
		const id = req.params.id;
		if (!ObjectId.isValid(id))
			return res.status(400).json({ msg: "Invalid id" });

		const { amount, category, description, date } = req.body;
		const update = {};
		if (amount != null) update.amount = parseFloat(amount);
		if (category) update.category = category;
		if (description != null) update.description = description;
		if (date) update.date = new Date(date);
		if (Object.keys(update).length === 0)
			return res.status(400).json({ msg: "No fields to update" });

		const result = await db
			.collection("expenses")
			.findOneAndUpdate(
				{ _id: new ObjectId(id), userId: new ObjectId(req.userId) },
				{ $set: update },
				{ returnDocument: "after" }
			);

		if (!result.value)
			return res
				.status(404)
				.json({ msg: "Expense not found or not yours" });

		res.json({
			msg: "Updated",
			expense: { id: result.value._id.toString(), ...update },
		});
	} catch (err) {
		console.error("updateExpense err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

exports.deleteExpense = async (req, res) => {
	try {
		const db = getDb();
		const id = req.params.id;
		if (!ObjectId.isValid(id))
			return res.status(400).json({ msg: "Invalid id" });

		const result = await db.collection("expenses").deleteOne({
			_id: new ObjectId(id),
			userId: new ObjectId(req.userId),
		});
		if (result.deletedCount === 0)
			return res
				.status(404)
				.json({ msg: "Expense not found or not yours" });

		res.json({ msg: "Deleted" });
	} catch (err) {
		console.error("deleteExpense err", err);
		res.status(500).json({ msg: "Server error" });
	}
};

// Category summary for charts: returns { category: totalAmount }
exports.categorySummary = async (req, res) => {
	try {
		const db = getDb();
		const userId = new ObjectId(req.userId);

		const pipeline = [
			{ $match: { userId } },
			{
				$group: {
					_id: "$category",
					total: { $sum: "$amount" },
				},
			},
			{ $sort: { total: -1 } },
		];

		const agg = await db
			.collection("expenses")
			.aggregate(pipeline)
			.toArray();
		// convert to { categoryName: total }
		const result = {};
		agg.forEach((r) => {
			result[r._id] = r.total;
		});

		res.json(result);
	} catch (err) {
		console.error("categorySummary err", err);
		res.status(500).json({ msg: "Server error" });
	}
};
