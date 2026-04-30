const Services = require("../models/services");

exports.createService = async (req, res) => {
  try {
    const { serviceName, serviceDesc, serviceLink, isActive } = req.body;
    const myService = await Services.create({ serviceName, serviceDesc, serviceLink, isActive });
    res.status(201).json({ message: "Service created successfully", data: myService });
  } catch (err) {
    res.status(400).json({ message: "Failed to create service", error: err.message });
  }
};
