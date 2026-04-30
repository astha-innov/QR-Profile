const { getMemberById } = require("../../data/members");

module.exports = (req, res) => {
  const { memberId } = req.query;
  const member = getMemberById(memberId);

  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (!member) {
    res.status(404).json({ message: "Member not found" });
    return;
  }

  res.status(200).json(member);
};
