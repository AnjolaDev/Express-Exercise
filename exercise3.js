// Exercise 3: Calculator API
 
// Create a single GET route: /calculate.
// This route should accept two numbers and an operation as query string parameters.
// Example URL: http://localhost:3000/calculate?num1=10&num2=5&op=add.
// The server should perform the specified operation (add, subtract, multiply, divide) on the two numbers.
// The response should be a string showing the result (e.g., "The result of 10 + 5 is 15").
// Handle cases where the operation is not supported or if the numbers are not provided.


const express = require("express");
const port = 3000;
const app = express();

app.get("/calculate", (req, res) => {
 //To get query values that would come in as string
 const num1 = Number(req.query.num1);
 const num2 = Number(req.query.num2);
 const opt = req.query.opt;
 
 let symbol;
 let result;
    if (opt === "add") {
        result = num1 + num2;
        symbol = "+"
    } 
    else if (opt === "subtract") {
        result = num1 - num2;
        symbol = "-"
    }
    else if (opt === "multiply") {
        result = num1 * num2;
        symbol = "*"
    }
    else if (opt === "divide") {
        result = num1 / num2;
        symbol = "/"
    } else {
        return res.send("Incorrect operation. Use add, subtract, multiply, divide.")
    }

    res.send(`The result of ${num1} ${symbol} ${num2} is ${result}`);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});