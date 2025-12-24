const { getDb } = require("../config/db");

module.exports = class User {
	constructor(firstName, lastName, email, password) {
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
		this.password = password;
	}
	save() {
		const db = getDb();
		return db.collection("users").insertOne(this);
	}
	static findUserByEmail(email) {
		const db = getDb();
		return db.collection("users").findOne({ email: email });
	}
};
