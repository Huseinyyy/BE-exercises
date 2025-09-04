const express = require("express");
const app = express();
const port = 3000;


app.get("/greet/:name", (req, res) => {
  const { name } = req.params;
  const { salutation } = req.query;

  if (salutation) {
    res.send(`Hello, ${salutation} ${name}!`);
  } else {
    res.send(`Hello, ${name}!`);
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});