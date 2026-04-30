const Contact = require("../models/contact");

exports.createContact = async (req, res) => {
  try {
    console.log("good");
    const { name, email, message } = req.body;
    const myContact = await Contact.create({ name, email, message });
    res.status(201).json({ message: "Contact message sent successfully", data: myContact });
  } catch (err) {
    res.status(400).json({ message: "Failed to send contact message", error: err.message });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ data: contacts });
  } catch (err) {
    res.status(400).json({ message: "Failed to fetch contacts", error: err.message });
  }
};
