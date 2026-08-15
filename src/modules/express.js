const express = require("express");

const app = express();
const port = 8000;

app.get("/home", (req, res) => {
  res.send("<h1>Home Page</h1>").status(200);
});

app.get("/users", (req, res) => {
  res.send("<h1>Users Page</h1>").status(200);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
