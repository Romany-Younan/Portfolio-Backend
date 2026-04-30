const mongoose = require("mongoose");

const skill = new mongoose.Schema({
  skillName: {
    type: String,
    required: true,
  },
  icon: String,
  category: String,
});
module.exports = mongoose.model("Skill", skill);
