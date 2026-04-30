const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    headline: {
      type: String,
      default: "",
    },
    introLine: {
      type: String,
      default: "",
    },
    aboutText: {
      type: String,
      default: "",
    },
    heroImage: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/],
      trim: true,
    },
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" },
    },
    footerText: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Profile", profileSchema);
