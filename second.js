const express = require("express");
const app = express();
const port = 3000;

const posts = [
  { id: 1, title: "First Post", content: "This is the first blog post." },
  { id: 2, title: "Second Post", content: "This is the second blog post." },
  { id: 3, title: "Third Post", content: "This is the third blog post." }
];

// Get all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Get single post by ID
app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);
  if (post) {
    res.json(post);
  } else {
    res.status(404).send("Post not found");
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
