const { getAllMembers } = require("../../data/members");

module.exports = (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json(getAllMembers());
};
