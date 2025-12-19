const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const consultationRoutes = require("./routes/consultationRoutes");
const contactRoutes = require("./routes/contactRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/consultation", consultationRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/newsletter", newsletterRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () =>
      console.log("Server running on http://localhost:5000")
    );
  })
  .catch((err) => console.log(err));
