// backend/config/db.js
const { MongoClient } = require("mongodb");
const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";

let client;
let db;

async function connectDB() {
	if (db) return db;
	client = new MongoClient(uri, { maxPoolSize: 10 });
	await client.connect();
	const dbName = process.env.DB_NAME || "expenseTrackerVersion";
	db = client.db(dbName);
	console.log("✅ MongoDB connected (native driver) to", dbName);
	return db;
}

function getDb() {
	if (!db) throw new Error("Database not initialized. Call connectDB first.");
	return db;
}

function getClient() {
	return client;
}

module.exports = { connectDB, getDb, getClient };
