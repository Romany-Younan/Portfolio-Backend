const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "",
    },
    summary: {
      type: String,
      default: "",
    },
    projectUrl: {
      type: String,
      default: "",
    },
    repoUrl: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Project", projectSchema);
