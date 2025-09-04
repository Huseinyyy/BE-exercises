const express = require("express");
const app = express();
const port = 3000;


// Important: Define /admin before /:username
app.get("/admin", (req, res) => {
  res.send("Welcome, Admin!");
});

// Dynamic username route
app.get("/:username", (req, res) => {
  res.send(`Welcome, ${req.params.username}!`);
});

// Catch-all for 404
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// ------------------ Start the server ------------------
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});