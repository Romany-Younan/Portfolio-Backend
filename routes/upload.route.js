const express = require("express");
const { uploadImage } = require("../controllers/upload.controller");
const { upload } = require("../middlewares/upload.middleware");

const router = express.Router();

router.post("/", (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
    next();
  });
}, uploadImage);

module.exports = router;
