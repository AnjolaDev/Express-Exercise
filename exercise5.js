// Exercise 5: Route Order and Catch-All
 
// Write a server with the following routes in this specific order:
// /admin: A GET route that responds with "Welcome, Admin!".
// /:username: A GET route that responds with "Welcome, [username]!".
// An app.use() route that acts as a catch-all for 404 "Page not found" errors.
// Question: What happens when you visit http://localhost:3000/admin?
// Question: What happens when you visit http://localhost:3000/john?
// Why does the order matter? Explain why the /admin route needs to be defined before /:username. This exercise is designed to test your understanding of how Express processes requests sequentially through its routes.

const express = require("express");
const port = 3000;
//To create our server app, we say;
const app = express();

//Route 1 - specific route for "/admin"
//When someone goes to http://localhost:3000/admin
//"Welcome, Admin!" will show
app.get("/admin", (req, res) => {
    res.send("Welcome, Admin!");
});

//Route 2 - dynamic route for "/:username"
app.get("/:username", (req, res) => {
    const username = req.params.username; //this will read the username from the URL
    res.send(`Welcome, ${username}!`);
});

//Catch-all for anything not matched above
//This will run if no other route matched
app.use((req, res) => {
    res.status(404).send("Page not found");
});

//Start the server on port 3000
app.listen(port, () => {
    console.log("Server is running at http://localhost:3000");
});

