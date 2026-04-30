const mongoose = require("mongoose");
const service = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      required: true,
    },
    serviceDesc: String,
    serviceLink: String,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Service", service);
