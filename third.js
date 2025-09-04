const express = require("express");
const app = express();
const port = 3000;

app.get("/calculate", (req, res) => {
  const { num1, num2, op } = req.query;

  if (!num1 || !num2 || !op) {
    return res.status(400).send("Please provide num1, num2, and op parameters.");
  }

  const a = parseFloat(num1);
  const b = parseFloat(num2);
  let result;
switch (op) {
    case "add":
      result = a + b;
      res.send(`The result of ${a} + ${b} is ${result}`);
      break;
    case "subtract":
      result = a - b;
      res.send(`The result of ${a} - ${b} is ${result}`);
      break;
    case "multiply":
      result = a * b;
      res.send(`The result of ${a} * ${b} is ${result}`);
      break;
    case "divide":
      if (b === 0) {
        res.status(400).send("Division by zero is not allowed.");
      } else {
        result = a / b;
        res.send(`The result of ${a} / ${b} is ${result}`);
      }
      break;
    default:
      res.status(400).send("Unsupported operation. Use add, subtract, multiply, or divide.");
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
