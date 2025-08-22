const express = require("express");
const path = require("path");
const app = express();

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "about.html"));
});

app.get("/other", (req, res) => {
  res.sendFile(path.join(__dirname, "other.html"));
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});