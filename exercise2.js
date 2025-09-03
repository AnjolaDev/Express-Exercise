// Exercise 2: Simple Blog API
 
// Design a simple API with two GET routes:
// /posts: This route should respond with a JSON array of all posts.
// /posts/:id: This route should respond with a single post object whose id matches the URL parameter. If no post is found, send a 404 status code with a "Post not found" message.
// Hint: Start with a hard-coded array of blog posts to simulate a database.


const express = require("express");
const port = 3000;
const app = express();
const posts = [
    {id: 1, info: "Welcome to My Page!"},
    {id: 2, info: "Tell us What You Want!"},
    {id: 3, info: "We are Here for You!"},
]
app.get("/posts", (req, res) => {
    res.json(posts)
});

//For us to integrate our string into number which will be added to the URL, then we need to use "ParseInt (Javascript inbuilt)" to convert our string into number
app.get("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find((p) => p.id === id);
    if (post) {
        res.json(post)
    } else(res.status(404).json({message: "Post not found."}))
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});