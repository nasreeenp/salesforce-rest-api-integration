const dns = require("dns");

dns.setServers([
  "8.8.8.8",
  "8.8.4.4"
]);

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

// Routes
const testRoutes = require("./routes/testRoutes");
const accountRoutes = require("./routes/accountRoutes");
const syncRoutes = require("./routes/syncRoutes");


const app = express();


app.use(express.json());


// Routes
app.use("/api", testRoutes);

app.use("/api/accounts", accountRoutes);

app.use("/api/sync", syncRoutes);


// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error.message);
  });


// Default Route
app.get("/", (req, res) => {
  res.send("Backend API is running");
});


// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});