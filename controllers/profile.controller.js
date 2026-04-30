const Profile = require("../models/profile");

exports.getProfile = async (req, res) => {
  try {
    const myProfile = await Profile.findOne().sort({ updatedAt: -1 });
    if (!myProfile) {
      return res.status(200).json({ message: "Profile not set yet", data: null });
    }
    res.status(200).json({ message: "Profile fetched successfully", data: myProfile });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile", error: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, headline, introLine, aboutText, heroImage, email, socials, footerText } = req.body;
    let myProfile = await Profile.findOne().sort({ updatedAt: -1 });
    
    if (!myProfile) {
      myProfile = await Profile.create({ fullName, headline, introLine, aboutText, heroImage, email, socials, footerText });
      return res.status(201).json({ message: "Profile created successfully", data: myProfile });
    }
    
    myProfile.set({ fullName, headline, introLine, aboutText, heroImage, email, socials, footerText });
    const updatedProfile = await myProfile.save();
    res.status(200).json({ message: "Profile updated successfully", data: updatedProfile });
  } catch (err) {
    res.status(400).json({ message: "Failed to save profile", error: err.message });
  }
};
