const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bfhlRoutes = require("./routes/bfhlRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// routes
app.use("/", bfhlRoutes);

// error middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
