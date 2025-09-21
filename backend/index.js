const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// routes
const WomenClothing = require("./routes/Women");
const MenClothing = require("./routes/Men");
const ProductbyId = require("./routes/ProductId");
const { router: authRoutes } = require("./routes/auth");
app.use("/api/auth", authRoutes);
app.use("/women",WomenClothing)
app.use("/men",MenClothing)
app.use("/product-details",ProductbyId)


mongoose.connect(process.env.MONGODBURI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.error(err));
