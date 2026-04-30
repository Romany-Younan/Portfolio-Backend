const Skill = require("../models/skill");

exports.getSkills = async (req, res) => {
  try {
    const mySkills = await Skill.find();
    res.status(200).json({ message: "Skills fetched successfully", data: mySkills });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch skills", error: err.message });
  }
};

exports.createSkill = async (req, res) => {
  try {
    const { skillName, icon, category } = req.body;
    const mySkill = await Skill.create({ skillName, icon, category });
    res.status(201).json({ message: "Skill created successfully", data: mySkill });
  } catch (err) {
    res.status(400).json({ message: "Failed to create skill", error: err.message });
  }
};
