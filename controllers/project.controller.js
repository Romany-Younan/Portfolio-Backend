const Project = require("../models/project");

exports.getProjects = async (req, res) => {
  try {
    const myProjects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json({ message: "Projects fetched successfully", data: myProjects });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch projects", error: err.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    const { title, summary, projectUrl, repoUrl, image, featured } = req.body;
    const myProject = await Project.create({ title, summary, projectUrl, repoUrl, image, featured });
    res.status(201).json({ message: "Project created successfully", data: myProject });
  } catch (err) {
    res.status(400).json({ message: "Failed to create project", error: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { title, summary, projectUrl, repoUrl, image, featured } = req.body;
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      { title, summary, projectUrl, repoUrl, image, featured },
      { new: true, runValidators: true }
    );
    if (!updatedProject) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json({ message: "Project updated successfully", data: updatedProject });
  } catch (err) {
    res.status(400).json({ message: "Failed to update project", error: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const deletedProject = await Project.findByIdAndDelete(req.params.id);
    if (!deletedProject) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json({ message: "Project deleted successfully", data: deletedProject });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete project", error: err.message });
  }
};
