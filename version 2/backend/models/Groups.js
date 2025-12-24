const { ObjectId } = require("mongodb");
const { getDb } = require("../config/db");

module.exports = class Group {
	constructor(groupName, groupDescription, groupAdminId, inviteCode) {
		this.groupName = groupName;
		this.groupDescription = groupDescription;
		this.groupAdminId = groupAdminId;
		this.inviteCode = inviteCode;
		this.members = [
			{
				userId: new ObjectId(groupAdminId),
				role: "admin",
				joinedAt: new Date(),
			},
		];
		this.createdAt = new Date();
	}
	save() {
		const db = getDb();
		return db.collection("groups").insertOne(this);
	}
	static findByInviteCode(inviteCode) {
		const db = getDb();
		return db.collection("groups").findOne({ inviteCode: inviteCode });
	}
	static addMember(groupId, userId, userRole) {
		const db = getDb();
		return db.collection("groups").updateOne(
			{ _id: new ObjectId(groupId) },
			{
				$push: {
					members: {
						userId: new ObjectId(userId),
						role: userRole,
						joinedAt: new Date(),
					},
				},
			}
		);
	}
};
