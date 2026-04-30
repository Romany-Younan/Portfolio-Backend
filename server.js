require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const port = process.env.PORT || 3000;

const app = express();

// connecting to the database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Portfolio API Server" });
});

// Route imports
const projectRoute = require("./routes/project.route");
const contactRoute = require("./routes/contact.route");
const profileRoute = require("./routes/profile.route");
const experiencesRoute = require("./routes/experiences.route");
const uploadRoute = require("./routes/upload.route");
const serviceRoute = require("./routes/service.route");
const skillRoute = require("./routes/skill.route");

app.use("/project", projectRoute);
app.use("/contact", contactRoute);
app.use("/profile", profileRoute);
app.use("/experiences", experiencesRoute);
app.use("/skills-experiences", experiencesRoute);
app.use("/upload", uploadRoute);
app.use("/service", serviceRoute);
app.use("/skill", skillRoute);

app.listen(port, () => console.log(`server started at port ${port}`));
