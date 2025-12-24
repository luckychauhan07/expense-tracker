const Group = require("../models/Groups");

function generateInviteCode() {
	const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
	let code = "";

	for (let i = 0; i < 6; i++) {
		code += chars.charAt(Math.floor(Math.random() * chars.length));
	}

	return code;
}

exports.createGroups = async (req, res) => {
	try {
		const { groupName, groupDescription } = req.body;
		const { userId } = req.user;
		if (!groupName)
			return res.status(400).json({ msg: "missing group name" });
		if (!userId)
			return res.status(400).json({ msg: "user is not authenticated" });
		let inviteCode;
		let exists = true;
		while (exists) {
			inviteCode = generateInviteCode();
			exists = await Group.findByInviteCode(inviteCode);
		}

		const group = new Group(
			groupName,
			groupDescription,
			userId,
			inviteCode
		);
		await group.save();

		return res.status(200).json({
			msg: "create group successfully",
			inviteCode: group.inviteCode,
		});
	} catch (error) {
		return res.status(500).json({ msg: "internal server error", error });
	}
};
exports.addMembers = async (req, res) => {
	try {
		const { userId } = req.user;
		const { inviteCode, userRole } = req.body;
		console.log(userId, inviteCode);
		if (!userId) {
			return res.status(401).json({ msg: "user not authenticated" });
		}

		if (!inviteCode) {
			return res.status(400).json({ msg: "invite code is missing" });
		}

		const group = await Group.findByInviteCode(inviteCode);

		if (!group) {
			return res.status(400).json({ msg: "invalid invite code" });
		}

		// check if user already exists
		const exists = group.members.some(
			(mem) => mem.userId.toString() === userId.toString()
		);

		if (exists) {
			return res
				.status(400)
				.json({ msg: "member already present in group" });
		}
		await Group.addMember(
			group._id,
			userId,
			userRole ? userRole : "member"
		);
		return res.status(200).json({
			msg: "joined group successfully",
			groupId: group._id,
		});
	} catch (error) {
		console.error(error);
		return res.status(500).json({ msg: "internal server error" });
	}
};
exports.removeMembers = (req, res) => {};

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDkzMWNhM2UwMDdlYWI5NDMxMTc0YSIsImlhdCI6MTc2NjQwNDc0MywiZXhwIjoxNzY3MDA5NTQzfQ.k05KLRSjYsTnp3oVCWL-FiLH7qaczQp-4WL_nUGUnpo
