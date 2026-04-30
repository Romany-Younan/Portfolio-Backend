const Experience = require("../models/experience");

exports.getExperiences = async (req, res) => {
  try {
    const myExperiences = await Experience.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ message: "Experiences fetched successfully", data: myExperiences });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch experiences", error: err.message });
  }
};

exports.createExperience = async (req, res) => {
  try {
    const { name, imageUrl, level, description } = req.body;
    const myExperience = await Experience.create({ name, imageUrl, level, description });
    res.status(201).json({ message: "Experience created successfully", data: myExperience });
  } catch (err) {
    res.status(400).json({ message: "Failed to create experience", error: err.message });
  }
};

exports.updateExperience = async (req, res) => {
  try {
    const { name, imageUrl, level, description } = req.body;
    const updatedExperience = await Experience.findByIdAndUpdate(
      req.params.id,
      { name, imageUrl, level, description },
      { new: true, runValidators: true }
    );
    if (!updatedExperience) {
      return res.status(404).json({ message: "Experience not found" });
    }
    res.status(200).json({ message: "Experience updated successfully", data: updatedExperience });
  } catch (err) {
    res.status(400).json({ message: "Failed to update experience", error: err.message });
  }
};

exports.deleteExperience = async (req, res) => {
  try {
    const deletedExperience = await Experience.findByIdAndDelete(req.params.id);
    if (!deletedExperience) {
      return res.status(404).json({ message: "Experience not found" });
    }
    res.status(200).json({ message: "Experience deleted successfully", data: deletedExperience });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete experience", error: err.message });
  }
};
