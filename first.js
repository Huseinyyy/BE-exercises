const express = require("express");
const app = express();
const port = 3000;

app.get("/profile/:username", (req, res) => {
  const username = req.params.username;
  res.send(`Viewing the profile of ${username}.`);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});



// app.get("/profile/:username", (req, res) => {
//   const username = "Alice"
//   res.send("Viewing the profile of" + username);
// });

// app.listen(port, () => {
//     console.log("server running at http//:localhost:" + port + username)
// })
