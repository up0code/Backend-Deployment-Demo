const express = require("express");

const userRoutes = require("./routes/user.routes");

const app = express();

// Middleware
app.use(express.json());

// Serve static files (including index.html)
app.use(express.static('.'));

// Routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + '/../index.html');
});

app.use("/api/users", userRoutes);

module.exports = app;