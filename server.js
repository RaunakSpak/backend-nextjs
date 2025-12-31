const express = require("express");

const app = express();
const PORT = 5000;

// Middleware to read JSON body
app.use(express.json());

// GET route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// GET with params
app.get("/users/:name", (req, res) => {
  const username = req.params.name;

  res.json({
    message: `Hello ${username}`,
  });
});

// POST route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password required",
    });
  }

  res.json({
    message: "Login successful",
    user: email,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
